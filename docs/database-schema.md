# Database Schema

## Entity Relationship Diagram

```mermaid
erDiagram
    users ||--o{ auth_codes : "has"
    users ||--o{ user_sessions : "has"
    users ||--o{ service_requests : "creates"
    users ||--o{ payments : "makes"
    users ||--o{ reviews : "writes"
    users ||--o{ notifications : "receives"

    categories ||--o{ sub_categories : "contains"
    sub_categories ||--o{ labour_sub_categories : "linked via"
    sub_categories ||--o{ service_requests : "requested for"

    labours ||--o{ labour_sub_categories : "skilled in"
    labours ||--o{ labour_locations : "based at"
    labours ||--o{ bookings : "assigned to"
    labours ||--o{ labour_payouts : "receives"
    labours ||--o{ reviews : "rated in"

    service_requests ||--o{ service_request_images : "has"
    service_requests ||--|| bookings : "becomes"

    bookings ||--o{ booking_status_log : "tracks"
    bookings ||--o{ payments : "paid via"
    bookings ||--o{ labour_payouts : "settled via"
    bookings ||--|| reviews : "reviewed in"

    admin_users ||--o{ bookings : "assigns"
    admin_users ||--o{ labour_payouts : "processes"

    categories ||--o{ service_requests : "categorized by"
```

---

## Tables by Domain

### Auth Domain

#### `users`
Customer accounts (Flutter user app).

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK, auto-generated | |
| `name` | varchar(160) | NOT NULL | |
| `email` | varchar(255) | unique | Optional |
| `phone` | varchar(20) | NOT NULL, unique | Primary identifier |
| `password_hash` | text | | For future email/password login |
| `created_at` | timestamptz | NOT NULL, default now | |
| `updated_at` | timestamptz | NOT NULL, default now | |

#### `auth_codes`
OTP codes for phone verification.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `user_id` | uuid | FK → users.id (cascade) | Nullable for pre-registration OTPs |
| `phone_number` | varchar(20) | NOT NULL | |
| `purpose` | varchar | NOT NULL | `login`, `verify`, etc. |
| `code_hash` | text | NOT NULL | Hashed OTP, never stored plain |
| `expires_at` | timestamptz | NOT NULL | |
| `verified_at` | timestamptz | | When OTP was verified |
| `consumed_at` | timestamptz | | When OTP was used for login |
| `created_at` | timestamptz | NOT NULL | |

**Indexes**: `(phone_number, purpose)`, `user_id`

#### `user_sessions`
Active JWT refresh token sessions.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `user_id` | uuid | FK → users.id (cascade), NOT NULL | |
| `auth_code_id` | uuid | FK → auth_codes.id (set null) | Which OTP created this session |
| `refresh_token_hash` | text | NOT NULL | |
| `expires_at` | timestamptz | NOT NULL | |
| `revoked_at` | timestamptz | | Null = active session |
| `created_at` | timestamptz | NOT NULL | |
| `last_used_at` | timestamptz | | |

**Indexes**: `user_id`, `auth_code_id`

---

### Catalog Domain (Pre-set)

#### `categories`
Top-level service categories. Seeded by admin, rarely changes.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | integer | PK, auto-identity | |
| `name` | varchar(120) | NOT NULL | "Electrician", "Plumber", etc. |
| `slug` | varchar(140) | NOT NULL, unique | "ELEC", "PLU", etc. |
| `created_at` | timestamptz | NOT NULL | |
| `updated_at` | timestamptz | NOT NULL | |

#### `sub_categories`
Specific services within a category.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `category_id` | integer | FK → categories.id (set null) | |
| `title` | varchar(180) | NOT NULL | "Fan Repair", "Wiring Repair" |
| `description` | text | | |
| `status` | varchar(40) | NOT NULL, default `draft` | `draft`, `active`, `archived` |
| `created_at` | timestamptz | NOT NULL | |
| `updated_at` | timestamptz | NOT NULL | |

**Indexes**: `category_id`, `status`

---

### Labours Domain

#### `labours`
Service providers (electricians, plumbers, etc.).

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `name` | varchar(160) | NOT NULL | |
| `email` | varchar(255) | unique | Optional |
| `phone` | varchar(20) | NOT NULL, unique | Primary contact |
| `bio` | text | | Short description of skills |
| `profile_image_key` | text | | Cloud storage key |
| `is_available` | boolean | NOT NULL, default true | Toggle for job matching |
| `status` | varchar(40) | NOT NULL, default `active` | `active`, `inactive`, `suspended` |
| `avg_rating` | numeric(3,2) | | Denormalized from reviews |
| `created_at` | timestamptz | NOT NULL | |
| `updated_at` | timestamptz | NOT NULL | |

**Indexes**: `phone` (unique), `email` (unique), `status`, `is_available`

#### `labour_sub_categories`
Junction table — which services a labour can provide.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `labour_id` | uuid | FK → labours.id (cascade), NOT NULL | |
| `sub_category_id` | uuid | FK → sub_categories.id (cascade), NOT NULL | |
| `created_at` | timestamptz | NOT NULL | |

**Indexes**: `(labour_id, sub_category_id)` unique composite, `labour_id`, `sub_category_id`

#### `labour_locations`
Where a labour is based and how far they'll travel.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `labour_id` | uuid | FK → labours.id (cascade), NOT NULL | |
| `address_line` | varchar(255) | | |
| `city` | varchar(120) | | |
| `state` | varchar(120) | | |
| `country` | varchar(120) | | |
| `postal_code` | varchar(30) | | |
| `latitude` | numeric(10,7) | | GPS coordinate |
| `longitude` | numeric(10,7) | | GPS coordinate |
| `service_radius_km` | numeric(5,2) | NOT NULL, default 10 | How far they'll travel |
| `created_at` | timestamptz | NOT NULL | |
| `updated_at` | timestamptz | NOT NULL | |

**Indexes**: `labour_id`, `(latitude, longitude)` composite

---

### Admin Domain

#### `admin_users`
Admin panel operators (separate from customer users).

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `name` | varchar(160) | NOT NULL | |
| `email` | varchar(255) | NOT NULL, unique | Login identifier |
| `phone` | varchar(20) | NOT NULL, unique | |
| `password_hash` | text | NOT NULL | bcrypt hash |
| `role` | varchar(40) | NOT NULL, default `operator` | `super_admin`, `operator` |
| `is_active` | boolean | NOT NULL, default true | |
| `created_at` | timestamptz | NOT NULL | |
| `updated_at` | timestamptz | NOT NULL | |

---

### Bookings Domain

#### `service_requests`
User's initial work request before admin triage.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `user_id` | uuid | FK → users.id (cascade), NOT NULL | |
| `category_id` | integer | FK → categories.id (restrict), NOT NULL | |
| `sub_category_id` | uuid | FK → sub_categories.id (restrict), NOT NULL | |
| `title` | varchar(255) | NOT NULL | Short summary |
| `description` | text | | Detailed problem description |
| `preferred_date` | date | | When user wants the work done |
| `preferred_time_slot` | varchar(40) | | `morning`, `afternoon`, `evening`, `anytime` |
| `address_line` | varchar(255) | NOT NULL | Work location |
| `city` | varchar(120) | | |
| `state` | varchar(120) | | |
| `postal_code` | varchar(30) | | |
| `latitude` | numeric(10,7) | NOT NULL | For nearest-labour matching |
| `longitude` | numeric(10,7) | NOT NULL | |
| `status` | varchar(40) | NOT NULL, default `pending` | See [app-flow.md](./app-flow.md) |
| `created_at` | timestamptz | NOT NULL | |
| `updated_at` | timestamptz | NOT NULL | |

**Indexes**: `user_id`, `status`, `(category_id, sub_category_id)`, `(latitude, longitude)`

#### `service_request_images`
Photos uploaded by the user to describe the problem.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `service_request_id` | uuid | FK → service_requests.id (cascade), NOT NULL | |
| `storage_key` | text | NOT NULL | Cloud storage path |
| `file_name` | varchar(255) | | Original filename |
| `mime_type` | varchar(120) | | image/jpeg, etc. |
| `sort_order` | integer | NOT NULL, default 0 | Display ordering |
| `created_at` | timestamptz | NOT NULL | |

**Indexes**: `service_request_id`

#### `bookings`
Created by admin after successful triage. 1:1 with service_request.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `service_request_id` | uuid | FK → service_requests.id (restrict), NOT NULL, unique | |
| `labour_id` | uuid | FK → labours.id (restrict), NOT NULL | |
| `assigned_by` | uuid | FK → admin_users.id (set null) | Nullable for future automation |
| `quoted_price` | numeric(10,2) | NOT NULL | Agreed price |
| `currency` | varchar(10) | NOT NULL, default `INR` | |
| `scheduled_date` | date | NOT NULL | |
| `scheduled_time_slot` | varchar(40) | | |
| `status` | varchar(40) | NOT NULL, default `awaiting_payment` | See [app-flow.md](./app-flow.md) |
| `completion_otp` | varchar(10) | | Generated for job verification |
| `otp_verified_at` | timestamptz | | When labour entered correct OTP |
| `admin_notes` | text | | Internal notes |
| `completed_at` | timestamptz | | |
| `cancelled_at` | timestamptz | | |
| `cancellation_reason` | text | | |
| `created_at` | timestamptz | NOT NULL | |
| `updated_at` | timestamptz | NOT NULL | |

**Indexes**: `service_request_id` (unique), `labour_id`, `assigned_by`, `status`, `scheduled_date`

#### `booking_status_log`
Immutable audit trail for every status change.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `booking_id` | uuid | FK → bookings.id (cascade), NOT NULL | |
| `from_status` | varchar(40) | | Null for first entry |
| `to_status` | varchar(40) | NOT NULL | |
| `changed_by` | uuid | | User/admin/labour/system UUID |
| `changed_by_role` | varchar(20) | | `admin`, `user`, `labour`, `system` |
| `note` | text | | Reason or context |
| `created_at` | timestamptz | NOT NULL | |

**Indexes**: `booking_id`, `created_at`

---

### Payments Domain

#### `payments`
User payments for bookings (Razorpay integration).

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `booking_id` | uuid | FK → bookings.id (restrict), NOT NULL | |
| `user_id` | uuid | FK → users.id (restrict), NOT NULL | |
| `amount` | numeric(10,2) | NOT NULL | |
| `currency` | varchar(10) | NOT NULL, default `INR` | |
| `method` | varchar(40) | | `upi`, `card`, `net_banking`, `cash`, `wallet` |
| `razorpay_order_id` | varchar(255) | | Razorpay order ID |
| `razorpay_payment_id` | varchar(255) | unique | Razorpay payment ID |
| `razorpay_signature` | varchar(512) | | For webhook verification |
| `status` | varchar(40) | NOT NULL, default `pending` | `pending`, `success`, `failed`, `refunded` |
| `paid_at` | timestamptz | | |
| `created_at` | timestamptz | NOT NULL | |
| `updated_at` | timestamptz | NOT NULL | |

**Indexes**: `booking_id`, `user_id`, `status`, `razorpay_payment_id` (unique)

#### `labour_payouts`
Admin-to-labour payments after job completion.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `booking_id` | uuid | FK → bookings.id (restrict), NOT NULL | |
| `labour_id` | uuid | FK → labours.id (restrict), NOT NULL | |
| `amount` | numeric(10,2) | NOT NULL | |
| `currency` | varchar(10) | NOT NULL, default `INR` | |
| `method` | varchar(40) | | `upi`, `bank_transfer`, `cash` |
| `reference` | varchar(255) | | Transaction reference |
| `status` | varchar(40) | NOT NULL, default `pending` | `pending`, `processed`, `failed` |
| `processed_at` | timestamptz | | |
| `processed_by` | uuid | FK → admin_users.id (set null) | Which admin processed |
| `created_at` | timestamptz | NOT NULL | |

**Indexes**: `booking_id`, `labour_id`, `status`

---

### Reviews Domain

#### `reviews`
User ratings for completed bookings.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `booking_id` | uuid | FK → bookings.id (cascade), NOT NULL, unique | One review per booking |
| `user_id` | uuid | FK → users.id (cascade), NOT NULL | |
| `labour_id` | uuid | FK → labours.id (cascade), NOT NULL | Denormalized for aggregation |
| `rating` | integer | NOT NULL, CHECK 1-5 | |
| `comment` | text | | Optional text review |
| `created_at` | timestamptz | NOT NULL | |
| `updated_at` | timestamptz | NOT NULL | |

**Indexes**: `booking_id` (unique), `user_id`, `labour_id`

---

### External Domain

#### `notifications`
Push, SMS, and in-app notifications.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `user_id` | uuid | FK → users.id (cascade), NOT NULL | |
| `type` | varchar(80) | NOT NULL | Event type identifier |
| `title` | varchar(180) | NOT NULL | |
| `body` | text | | |
| `metadata` | jsonb | | Flexible payload |
| `channel` | varchar(20) | NOT NULL, default `in_app` | `push`, `sms`, `in_app` |
| `recipient_phone` | varchar(20) | | For SMS to non-app users |
| `is_read` | boolean | NOT NULL, default false | |
| `sent_at` | timestamptz | | Delivery timestamp |
| `created_at` | timestamptz | NOT NULL | |

**Indexes**: `user_id`, `is_read`

#### `file_attachments`
Polymorphic file storage (general purpose).

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| `id` | uuid | PK | |
| `owner_table` | varchar(120) | NOT NULL | Table name that owns this file |
| `owner_id` | uuid | NOT NULL | Row ID in the owner table |
| `file_name` | varchar(255) | NOT NULL | |
| `mime_type` | varchar(120) | NOT NULL | |
| `size_bytes` | integer | NOT NULL | |
| `storage_key` | text | NOT NULL | Cloud storage path |
| `created_at` | timestamptz | NOT NULL | |

**Indexes**: `(owner_table, owner_id)` composite

---

## Status Constants

All status values are defined as TypeScript const objects in [`src/db/schema/_enums.ts`](../src/db/schema/_enums.ts). Import and use them instead of hardcoding strings:

```typescript
import { BOOKING_STATUS, SERVICE_REQUEST_STATUS } from '@db/schema';

// ✅ Do this
if (booking.status === BOOKING_STATUS.COMPLETED) { ... }

// ❌ Not this
if (booking.status === 'completed') { ... }
```
