/**
 * Validation utilities for Little Lemon Restaurant booking form
 */

import { z } from "zod";

/**
 * Zod schema for booking form validation
 * Ensures all required fields are present and valid
 */
export const bookingSchema = z.object({
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  guests: z
    .number()
    .min(1, "At least 1 guest is required")
    .max(10, "Maximum 10 guests allowed"),
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "First name can only contain letters, spaces, hyphens, and apostrophes"),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Last name can only contain letters, spaces, hyphens, and apostrophes"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^[0-9\s\-\+\(\)]+$/, "Phone number can only contain digits, spaces, hyphens, plus, and parentheses"),
  occasion: z.string().optional(),
  specialRequests: z.string().max(500, "Special requests must be less than 500 characters").optional(),
});

export type BookingFormData = z.infer<typeof bookingSchema>;

/**
 * Validate booking form data
 * @param data - Form data to validate
 * @returns Validation result with errors if any
 */
export function validateBookingForm(data: unknown) {
  return bookingSchema.safeParse(data);
}

/**
 * Format phone number for display
 * @param phone - Raw phone number string
 * @returns Formatted phone number
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  if (cleaned.length === 11) {
    return `+${cleaned.slice(0, 1)} (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  }
  return phone;
}

/**
 * Check if a date is in the past
 * @param dateString - Date string in YYYY-MM-DD format
 * @returns true if date is in the past
 */
export function isDateInPast(dateString: string): boolean {
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
}

/**
 * Check if a date is today
 * @param dateString - Date string in YYYY-MM-DD format
 * @returns true if date is today
 */
export function isToday(dateString: string): boolean {
  const date = new Date(dateString);
  const today = new Date();
  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}

/**
 * Get minimum date for booking (today)
 * @returns Date string in YYYY-MM-DD format
 */
export function getMinimumBookingDate(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Get maximum date for booking (90 days from today)
 * @returns Date string in YYYY-MM-DD format
 */
export function getMaximumBookingDate(): string {
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 90);
  const year = maxDate.getFullYear();
  const month = String(maxDate.getMonth() + 1).padStart(2, "0");
  const day = String(maxDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
