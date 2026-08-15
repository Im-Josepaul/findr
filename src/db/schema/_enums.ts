/**
 * Centralized status & type constants.
 * Using `as const` objects + varchar columns instead of PG enums
 * for painless migration and TypeScript type-safety.
 */

// ─── Labour ─────────────────────────────────────────────
export const LABOUR_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  SUSPENDED: 'suspended',
} as const;

export type LabourStatus = (typeof LABOUR_STATUS)[keyof typeof LABOUR_STATUS];

// ─── Service Request ────────────────────────────────────
export const SERVICE_REQUEST_STATUS = {
  PENDING: 'pending',
  ADMIN_REVIEWING: 'admin_reviewing',
  QUOTED: 'quoted',
  ACCEPTED: 'accepted',
  EXPIRED: 'expired',
  CANCELLED: 'cancelled',
} as const;

export type ServiceRequestStatus =
  (typeof SERVICE_REQUEST_STATUS)[keyof typeof SERVICE_REQUEST_STATUS];

export const TIME_SLOT = {
  MORNING: 'morning',
  AFTERNOON: 'afternoon',
  EVENING: 'evening',
  ANYTIME: 'anytime',
} as const;

export type TimeSlot = (typeof TIME_SLOT)[keyof typeof TIME_SLOT];

// ─── Booking ────────────────────────────────────────────
export const BOOKING_STATUS = {
  AWAITING_PAYMENT: 'awaiting_payment',
  CONFIRMED: 'confirmed',
  WORKER_EN_ROUTE: 'worker_en_route',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export type BookingStatus =
  (typeof BOOKING_STATUS)[keyof typeof BOOKING_STATUS];

export const BOOKING_CHANGED_BY_ROLE = {
  ADMIN: 'admin',
  USER: 'user',
  LABOUR: 'labour',
  SYSTEM: 'system',
} as const;

export type BookingChangedByRole =
  (typeof BOOKING_CHANGED_BY_ROLE)[keyof typeof BOOKING_CHANGED_BY_ROLE];

// ─── Payment ────────────────────────────────────────────
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  SUCCESS: 'success',
  FAILED: 'failed',
  REFUNDED: 'refunded',
} as const;

export type PaymentStatus =
  (typeof PAYMENT_STATUS)[keyof typeof PAYMENT_STATUS];

export const PAYMENT_METHOD = {
  UPI: 'upi',
  CARD: 'card',
  NET_BANKING: 'net_banking',
  CASH: 'cash',
  WALLET: 'wallet',
} as const;

export type PaymentMethod =
  (typeof PAYMENT_METHOD)[keyof typeof PAYMENT_METHOD];

// ─── Payout ─────────────────────────────────────────────
export const PAYOUT_STATUS = {
  PENDING: 'pending',
  PROCESSED: 'processed',
  FAILED: 'failed',
} as const;

export type PayoutStatus = (typeof PAYOUT_STATUS)[keyof typeof PAYOUT_STATUS];

export const PAYOUT_METHOD = {
  UPI: 'upi',
  BANK_TRANSFER: 'bank_transfer',
  CASH: 'cash',
} as const;

export type PayoutMethod = (typeof PAYOUT_METHOD)[keyof typeof PAYOUT_METHOD];

// ─── Notification ───────────────────────────────────────
export const NOTIFICATION_CHANNEL = {
  PUSH: 'push',
  SMS: 'sms',
  IN_APP: 'in_app',
} as const;

export type NotificationChannel =
  (typeof NOTIFICATION_CHANNEL)[keyof typeof NOTIFICATION_CHANNEL];

// ─── Admin ──────────────────────────────────────────────
export const ADMIN_ROLE = {
  SUPER_ADMIN: 'super_admin',
  OPERATOR: 'operator',
} as const;

export type AdminRole = (typeof ADMIN_ROLE)[keyof typeof ADMIN_ROLE];

// ─── Currency ───────────────────────────────────────────
export const CURRENCY = {
  INR: 'INR',
} as const;

export type Currency = (typeof CURRENCY)[keyof typeof CURRENCY];
