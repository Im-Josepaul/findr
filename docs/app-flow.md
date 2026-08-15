# App Flow — Booking Lifecycle

This document describes the complete end-to-end flow from a user requesting a service to job completion and payment.

---

## High-Level Flow

```mermaid
sequenceDiagram
    participant U as User (Flutter App)
    participant API as Findr Backend
    participant A as Admin (Web Panel)
    participant L as Labour (Partner App)

    Note over U: 1. AUTH
    U->>API: Send OTP (phone)
    API-->>U: OTP via SMS
    U->>API: Verify OTP
    U->>API: Login → JWT tokens

    Note over U: 2. CREATE SERVICE REQUEST
    U->>API: Select category
    U->>API: Select sub-category
    U->>API: Submit work details + images + location
    API-->>A: New request notification

    Note over A: 3. ADMIN TRIAGE
    A->>U: ☎️ Call user (understand requirements)
    A->>API: Find nearest labours by location
    API-->>A: Labour list (sorted by distance)
    A->>L: ☎️ Call labour (share details, get price)

    Note over A: 4. QUOTE & CONFIRM
    A->>U: ☎️ Call back user (share price & labour details)
    alt User accepts
        A->>API: Create booking (price, schedule, labour)
        API-->>U: Payment notification (SMS + push)
    else User rejects
        A->>API: Mark request as cancelled
    end

    Note over U: 5. PAYMENT
    U->>API: Initiate payment (Razorpay)
    API-->>U: Razorpay order
    U->>API: Payment callback → verified
    API-->>L: Job confirmed notification

    Note over L: 6. JOB EXECUTION
    L->>API: Accept job / mark en route
    L-->>U: Navigation to user location
    L->>API: Mark in progress
    API-->>U: OTP for completion
    L->>API: Submit OTP → job completed

    Note over A: 7. POST-COMPLETION
    U->>API: Submit review & rating
    A->>API: Process labour payout
```

---

## Status State Machines

### Service Request Status

```mermaid
stateDiagram-v2
    [*] --> pending: User submits request
    pending --> admin_reviewing: Admin picks up request
    admin_reviewing --> quoted: Admin has price from labour
    quoted --> accepted: User agrees to price
    quoted --> cancelled: User rejects
    accepted --> [*]: Booking created
    pending --> expired: No admin action in X hours
    pending --> cancelled: User cancels
    admin_reviewing --> cancelled: No suitable labour found
```

| Status | Triggered By | Description |
|--------|-------------|-------------|
| `pending` | User | Initial state after form submission |
| `admin_reviewing` | Admin | Admin has seen the request and is triaging |
| `quoted` | Admin | Admin has a price from a labour |
| `accepted` | Admin | User confirmed the quote via phone |
| `expired` | System | No action taken within SLA window |
| `cancelled` | User/Admin | Request abandoned |

### Booking Status

```mermaid
stateDiagram-v2
    [*] --> awaiting_payment: Booking created
    awaiting_payment --> confirmed: Payment successful
    awaiting_payment --> cancelled: Payment timeout / user cancels
    confirmed --> worker_en_route: Labour starts traveling
    worker_en_route --> in_progress: Labour arrives, starts work
    in_progress --> completed: OTP verified
    confirmed --> cancelled: Labour/user cancels
    worker_en_route --> cancelled: Labour/user cancels
```

| Status | Triggered By | Description |
|--------|-------------|-------------|
| `awaiting_payment` | Admin | Booking created, waiting for user payment |
| `confirmed` | System | Payment verified via Razorpay webhook |
| `worker_en_route` | Labour | Labour accepted and is traveling |
| `in_progress` | Labour | Labour has arrived and started work |
| `completed` | System | Completion OTP verified |
| `cancelled` | User/Admin/Labour | Booking cancelled at any stage |

### Payment Status

```mermaid
stateDiagram-v2
    [*] --> pending: Razorpay order created
    pending --> success: Payment captured
    pending --> failed: Payment failed
    success --> refunded: Admin issues refund
```

### Labour Payout Status

```mermaid
stateDiagram-v2
    [*] --> pending: Booking completed
    pending --> processed: Admin transfers payment
    pending --> failed: Transfer failed
```

---

## Detailed Flow Breakdown

### Step 1: Authentication
- User opens the Flutter app → enters phone number.
- Backend sends OTP via SMS → user verifies.
- On successful verify, user can login → receives JWT access + refresh tokens.
- All subsequent requests use the access token in `Authorization: Bearer <token>` header.

### Step 2: Service Request Creation
1. User selects a **category** (Electrician, Plumber, etc.) from pre-seeded list.
2. User selects a **sub-category** (Fan Repair, Wiring, etc.).
3. User fills the **work detail form**:
   - Title (short summary)
   - Description (detailed problem)
   - Preferred date & time slot
   - Location (address + GPS coordinates)
   - Images of the problem (uploaded to cloud storage)
4. Backend creates a `service_request` with status `pending`.
5. Admin gets a notification (push + in-app).

### Step 3: Admin Triage
1. Admin opens the request in the web panel.
2. Admin **calls the user** to understand the exact requirements.
3. Admin updates request status to `admin_reviewing`.
4. Admin queries **nearest labours** based on:
   - User's GPS coordinates vs `labour_locations.latitude/longitude`
   - Labour's `service_radius_km`
   - Labour's `is_available` flag
   - Labour's sub-category matching
5. Admin picks a suitable labour.

### Step 4: Quote & Confirmation
1. Admin **calls the labour** → shares work details → gets a price quote.
2. Admin **calls back the user** → shares the price and labour profile.
3. If user agrees:
   - Admin creates a `booking` (links service_request + labour + price).
   - Booking status = `awaiting_payment`.
   - SMS + push notification sent to user with payment link.
4. If user rejects:
   - Admin may try another labour or cancel the request.

### Step 5: Payment
1. Backend creates a Razorpay order (`razorpay_order_id`).
2. User completes payment in the Flutter app (Razorpay SDK).
3. Razorpay sends webhook → backend verifies signature → marks payment `success`.
4. Booking status moves to `confirmed`.
5. Labour receives notification: job confirmed with details.

### Step 6: Job Execution
1. Labour updates status to `worker_en_route` → user can see on map.
2. Labour arrives → updates to `in_progress`.
3. Backend generates a **completion OTP** → sends to user.
4. After work is done, user shares OTP with labour.
5. Labour enters OTP → backend verifies → booking `completed`.

### Step 7: Post-Completion
1. User can submit a **review** (1-5 rating + comment).
2. Labour's `avg_rating` gets recalculated.
3. Admin processes **labour payout** (UPI/bank transfer/cash).
4. Payout status tracked for accounting.

---

## Notification Triggers

| Event | Channel | Recipient | Content |
|-------|---------|-----------|---------|
| New service request | push + in_app | Admin | "New request from {user}" |
| Booking created | sms + push | User | "Your booking is confirmed. Pay ₹{amount}" |
| Payment successful | sms + push | Labour | "New job assigned: {title}" |
| Labour en route | push | User | "{labour} is on the way" |
| Completion OTP | sms | User | "Your verification code: {otp}" |
| Job completed | push | User | "Job completed! Rate your experience" |
| Payout processed | sms | Labour | "₹{amount} transferred to your account" |
