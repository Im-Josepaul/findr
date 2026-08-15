# API Endpoints

All endpoints return the standardized response format:
```json
{
  "success": true,
  "data": { ... },
  "message": "Description",
  "statusCode": 200
}
```

**Auth**: Unless marked 🔓 (public), all endpoints require `Authorization: Bearer <access_token>`.

---

## Existing Endpoints (Implemented)

### Health Check
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/health` | 🔓 | Server health check |
| POST | `/health` | 🔓 | Health check with message body |

### Auth — `POST /auth/*`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/auth/send-otp` | 🔓 | Send OTP to phone number |
| POST | `/auth/verify-otp` | 🔓 | Verify OTP code |
| POST | `/auth/login` | 🔓 | Login with verified phone → returns JWT tokens |
| POST | `/auth/refresh` | 🔓 | Refresh access token using refresh token |
| POST | `/auth/logout` | 🔓 | Revoke refresh token |

**Request/Response Schemas:**

```typescript
// POST /auth/send-otp
{ "phoneNumber": "+919876543210", "purpose": "login" }

// POST /auth/verify-otp
{ "phoneNumber": "+919876543210", "code": "123456", "purpose": "login" }

// POST /auth/login
{ "phoneNumber": "+919876543210", "code": "123456" }
// → { "accessToken": "...", "refreshToken": "..." }

// POST /auth/refresh & /auth/logout
{ "refreshToken": "..." }
```

### Users — `POST /users/*`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/users/create-user` | 🔓 | Register a new user account |

### Lookup — `GET /lookup/*`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/lookup/categories` | 🔒 | List all service categories |
| GET | `/lookup/listings` | 🔒 | List sub-categories with filters |

---

## Planned Endpoints (Phase 1)

### Service Requests — `/service-requests`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/service-requests` | 🔒 User | Create a new service request |
| GET | `/service-requests` | 🔒 User | List user's own service requests |
| GET | `/service-requests/:id` | 🔒 User | Get service request details |
| PATCH | `/service-requests/:id/cancel` | 🔒 User | Cancel a pending request |

```typescript
// POST /service-requests
{
  "title": "Fan not working in bedroom",
  "categoryId": 1,
  "subCategoryId": "uuid",
  "description": "Ceiling fan makes grinding noise...",
  "preferredDate": "2026-08-20",
  "preferredTimeSlot": "morning",
  "addressLine": "123 Main Street, Apt 4B",
  "city": "Chennai",
  "state": "Tamil Nadu",
  "postalCode": "600001",
  "latitude": 13.0827,
  "longitude": 80.2707,
  "images": [File, File]  // multipart upload
}
```

### Service Request Images — `/service-requests/:id/images`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/service-requests/:id/images` | 🔒 User | Upload images for a request |
| DELETE | `/service-requests/:id/images/:imageId` | 🔒 User | Remove an image |

---

### Labours — `/labours`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/labours` | 🔒 Admin | Register a new labour (admin manual) |
| POST | `/labours/register` | 🔓 | Labour self-registration (partner app) |
| GET | `/labours` | 🔒 Admin | List all labours |
| GET | `/labours/:id` | 🔒 Admin | Get labour profile |
| PATCH | `/labours/:id` | 🔒 Admin/Labour | Update labour profile |
| PATCH | `/labours/:id/availability` | 🔒 Labour | Toggle availability |
| GET | `/labours/nearby` | 🔒 Admin | Find labours near a location |

```typescript
// POST /labours
{
  "name": "Rajesh Kumar",
  "phone": "+919876543210",
  "email": "rajesh@email.com",
  "bio": "10 years experience in electrical work",
  "subCategoryIds": ["uuid1", "uuid2"],
  "location": {
    "addressLine": "456 Market Road",
    "city": "Chennai",
    "latitude": 13.0500,
    "longitude": 80.2500,
    "serviceRadiusKm": 15
  }
}

// GET /labours/nearby?latitude=13.08&longitude=80.27&subCategoryId=uuid
// → sorted by distance, filtered by availability & sub-category
```

---

### Bookings — `/bookings`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/bookings` | 🔒 Admin | Create booking (after triage) |
| GET | `/bookings` | 🔒 Admin | List all bookings (with filters) |
| GET | `/bookings/my` | 🔒 User | List user's bookings |
| GET | `/bookings/:id` | 🔒 | Get booking details |
| PATCH | `/bookings/:id/status` | 🔒 Admin/Labour | Update booking status |
| POST | `/bookings/:id/generate-otp` | 🔒 System | Generate completion OTP |
| POST | `/bookings/:id/verify-otp` | 🔒 Labour | Verify completion OTP |
| PATCH | `/bookings/:id/cancel` | 🔒 Admin/User | Cancel a booking |
| GET | `/bookings/:id/status-log` | 🔒 Admin | Get booking status audit trail |

```typescript
// POST /bookings
{
  "serviceRequestId": "uuid",
  "labourId": "uuid",
  "quotedPrice": 1500.00,
  "scheduledDate": "2026-08-20",
  "scheduledTimeSlot": "morning",
  "adminNotes": "User needs fan fixed in bedroom, 2nd floor"
}

// PATCH /bookings/:id/status
{
  "status": "worker_en_route",
  "note": "Labour has started traveling"
}
```

---

### Payments — `/payments`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/payments/create-order` | 🔒 User | Create Razorpay order for a booking |
| POST | `/payments/verify` | 🔒 User | Verify Razorpay payment callback |
| POST | `/payments/webhook` | 🔓 | Razorpay webhook (server-to-server) |
| GET | `/payments/booking/:bookingId` | 🔒 | Get payment details for a booking |

```typescript
// POST /payments/create-order
{ "bookingId": "uuid" }
// → { "razorpayOrderId": "order_xxx", "amount": 150000, "currency": "INR" }

// POST /payments/verify
{
  "razorpayOrderId": "order_xxx",
  "razorpayPaymentId": "pay_xxx",
  "razorpaySignature": "..."
}
```

---

### Labour Payouts — `/payouts`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/payouts` | 🔒 Admin | Create a payout for a completed booking |
| GET | `/payouts` | 🔒 Admin | List all payouts (with filters) |
| PATCH | `/payouts/:id/process` | 🔒 Admin | Mark payout as processed |
| GET | `/payouts/labour/:labourId` | 🔒 Admin/Labour | Payout history for a labour |

```typescript
// POST /payouts
{
  "bookingId": "uuid",
  "labourId": "uuid",
  "amount": 1200.00,
  "method": "upi",
  "reference": "UPI-REF-12345"
}
```

---

### Reviews — `/reviews`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/reviews` | 🔒 User | Submit a review for a completed booking |
| GET | `/reviews/labour/:labourId` | 🔒 | Get reviews for a labour |
| GET | `/reviews/booking/:bookingId` | 🔒 | Get review for a specific booking |

```typescript
// POST /reviews
{
  "bookingId": "uuid",
  "rating": 5,
  "comment": "Excellent work, very professional!"
}
```

---

### Notifications — `/notifications`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/notifications` | 🔒 User | List user's notifications |
| PATCH | `/notifications/:id/read` | 🔒 User | Mark notification as read |
| PATCH | `/notifications/read-all` | 🔒 User | Mark all as read |
| GET | `/notifications/unread-count` | 🔒 User | Get unread notification count |

---

### Admin — `/admin`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/admin/login` | 🔓 | Admin email/password login |
| GET | `/admin/dashboard` | 🔒 Admin | Dashboard stats (pending requests, active bookings, etc.) |
| GET | `/admin/service-requests` | 🔒 Admin | List all service requests (with status filters) |
| PATCH | `/admin/service-requests/:id/status` | 🔒 Admin | Update request status |

---

## Error Response Format

```json
{
  "success": false,
  "message": "Validation failed",
  "statusCode": 400,
  "errors": [
    { "field": "phone", "message": "Phone number is required" }
  ]
}
```

Common HTTP status codes:
| Code | Usage |
|------|-------|
| 200 | Success |
| 201 | Created |
| 400 | Validation error |
| 401 | Unauthorized (no/invalid token) |
| 403 | Forbidden (insufficient permissions) |
| 404 | Resource not found |
| 409 | Conflict (duplicate entry) |
| 500 | Internal server error |
