/**
 * Unit tests for validation utilities
 * Tests booking form validation, date utilities, and phone formatting
 */

import { describe, it, expect, beforeEach } from "vitest";
import {
  bookingSchema,
  validateBookingForm,
  formatPhoneNumber,
  isDateInPast,
  isToday,
  getMinimumBookingDate,
  getMaximumBookingDate,
} from "@/lib/validation";

describe("Booking Form Validation", () => {
  describe("bookingSchema", () => {
    it("should validate correct booking data", () => {
      const validData = {
        date: "2026-06-20",
        time: "19:00",
        guests: 4,
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        phone: "5551234567",
      };

      const result = validateBookingForm(validData);
      expect(result.success).toBe(true);
    });

    it("should reject missing required fields", () => {
      const invalidData = {
        date: "",
        time: "",
        guests: 0,
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
      };

      const result = validateBookingForm(invalidData);
      expect(result.success).toBe(false);
    });

    it("should validate guest count between 1 and 10", () => {
      const validData = {
        date: "2026-06-20",
        time: "19:00",
        guests: 5,
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        phone: "5551234567",
      };

      const result = validateBookingForm(validData);
      expect(result.success).toBe(true);

      const tooManyGuests = { ...validData, guests: 11 };
      const result2 = validateBookingForm(tooManyGuests);
      expect(result2.success).toBe(false);
    });

    it("should validate email format", () => {
      const validData = {
        date: "2026-06-20",
        time: "19:00",
        guests: 4,
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        phone: "5551234567",
      };

      const result = validateBookingForm(validData);
      expect(result.success).toBe(true);

      const invalidEmail = { ...validData, email: "invalid-email" };
      const result2 = validateBookingForm(invalidEmail);
      expect(result2.success).toBe(false);
    });

    it("should validate phone number format", () => {
      const validData = {
        date: "2026-06-20",
        time: "19:00",
        guests: 4,
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        phone: "5551234567",
      };

      const result = validateBookingForm(validData);
      expect(result.success).toBe(true);

      const shortPhone = { ...validData, phone: "123" };
      const result2 = validateBookingForm(shortPhone);
      expect(result2.success).toBe(false);
    });

    it("should validate name format (letters, spaces, hyphens, apostrophes)", () => {
      const validData = {
        date: "2026-06-20",
        time: "19:00",
        guests: 4,
        firstName: "Mary-Jane",
        lastName: "O'Brien",
        email: "john@example.com",
        phone: "5551234567",
      };

      const result = validateBookingForm(validData);
      expect(result.success).toBe(true);

      const invalidName = { ...validData, firstName: "John123" };
      const result2 = validateBookingForm(invalidName);
      expect(result2.success).toBe(false);
    });

    it("should allow optional occasion and special requests", () => {
      const validData = {
        date: "2026-06-20",
        time: "19:00",
        guests: 4,
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        phone: "5551234567",
        occasion: "birthday",
        specialRequests: "Window seat preferred",
      };

      const result = validateBookingForm(validData);
      expect(result.success).toBe(true);
    });

    it("should reject special requests over 500 characters", () => {
      const validData = {
        date: "2026-06-20",
        time: "19:00",
        guests: 4,
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        phone: "5551234567",
        specialRequests: "a".repeat(501),
      };

      const result = validateBookingForm(validData);
      expect(result.success).toBe(false);
    });
  });

  describe("formatPhoneNumber", () => {
    it("should format 10-digit phone numbers", () => {
      const formatted = formatPhoneNumber("5551234567");
      expect(formatted).toBe("(555) 123-4567");
    });

    it("should format 11-digit phone numbers with country code", () => {
      const formatted = formatPhoneNumber("15551234567");
      expect(formatted).toBe("+1 (555) 123-4567");
    });

    it("should handle phone numbers with existing formatting", () => {
      const formatted = formatPhoneNumber("(555) 123-4567");
      expect(formatted).toBe("(555) 123-4567");
    });

    it("should return original if format is unclear", () => {
      const formatted = formatPhoneNumber("123");
      expect(formatted).toBe("123");
    });
  });

  describe("Date utilities", () => {
    beforeEach(() => {
      // Mock current date for consistent testing
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2026-06-11"));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("should identify past dates", () => {
      expect(isDateInPast("2026-06-10")).toBe(true);
      expect(isDateInPast("2026-06-11")).toBe(false);
      expect(isDateInPast("2026-06-12")).toBe(false);
    });

    it("should identify today", () => {
      expect(isToday("2026-06-11")).toBe(true);
      expect(isToday("2026-06-10")).toBe(false);
      expect(isToday("2026-06-12")).toBe(false);
    });

    it("should return minimum booking date as today", () => {
      const minDate = getMinimumBookingDate();
      expect(minDate).toBe("2026-06-11");
    });

    it("should return maximum booking date as 90 days from today", () => {
      const maxDate = getMaximumBookingDate();
      expect(maxDate).toBe("2026-09-09");
    });
  });
});

// Import vi for mocking
import { vi, afterEach } from "vitest";
