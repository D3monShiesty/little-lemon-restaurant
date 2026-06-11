/**
 * Unit tests for API utilities
 * Tests date/time generation and booking submission
 */

import { describe, it, expect, vi } from "vitest";
import {
  generateDateOptions,
  generateTimeOptions,
  submitAPI,
  fetchAvailableTimes,
} from "@/lib/api";

describe("API Utilities", () => {
  describe("generateDateOptions", () => {
    it("should generate correct number of dates", () => {
      const dates = generateDateOptions(7);
      expect(dates).toHaveLength(7);
    });

    it("should generate dates in YYYY-MM-DD format", () => {
      const dates = generateDateOptions(3);
      dates.forEach((date) => {
        expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      });
    });

    it("should generate consecutive dates starting from today", () => {
      const dates = generateDateOptions(3);
      const firstDate = new Date(dates[0]);
      const secondDate = new Date(dates[1]);
      const thirdDate = new Date(dates[2]);

      expect(secondDate.getTime() - firstDate.getTime()).toBe(24 * 60 * 60 * 1000);
      expect(thirdDate.getTime() - secondDate.getTime()).toBe(24 * 60 * 60 * 1000);
    });

    it("should generate dates in ascending order", () => {
      const dates = generateDateOptions(10);
      for (let i = 0; i < dates.length - 1; i++) {
        expect(new Date(dates[i]) < new Date(dates[i + 1])).toBe(true);
      }
    });
  });

  describe("generateTimeOptions", () => {
    it("should generate time slots in HH:00 or HH:30 format", () => {
      const times = generateTimeOptions("2026-06-15");
      times.forEach((time) => {
        expect(time).toMatch(/^\d{2}:(00|30)$/);
      });
    });

    it("should generate times between 17:00 and 23:00", () => {
      const times = generateTimeOptions("2026-06-15");
      times.forEach((time) => {
        const hour = parseInt(time.split(":")[0]);
        expect(hour).toBeGreaterThanOrEqual(17);
        expect(hour).toBeLessThanOrEqual(23);
      });
    });

    it("should generate consistent times for the same date", () => {
      const times1 = generateTimeOptions("2026-06-15");
      const times2 = generateTimeOptions("2026-06-15");
      expect(times1).toEqual(times2);
    });

    it("should generate different times for different dates", () => {
      const times1 = generateTimeOptions("2026-06-15");
      const times2 = generateTimeOptions("2026-06-16");
      expect(times1).not.toEqual(times2);
    });

    it("should return at least some available times", () => {
      const times = generateTimeOptions("2026-06-15");
      expect(times.length).toBeGreaterThan(0);
    });
  });

  describe("submitAPI", () => {
    it("should accept booking data and return true", () => {
      const bookingData = {
        date: "2026-06-20",
        time: "19:00",
        guests: 4,
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        phone: "5551234567",
      };

      const result = submitAPI(bookingData);
      expect(result).toBe(true);
    });

    it("should log booking data to console", () => {
      const consoleSpy = vi.spyOn(console, "log");
      const bookingData = {
        date: "2026-06-20",
        time: "19:00",
        guests: 4,
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        phone: "5551234567",
      };

      submitAPI(bookingData);
      expect(consoleSpy).toHaveBeenCalledWith("Booking submitted:", bookingData);
      consoleSpy.mockRestore();
    });

    it("should accept optional fields", () => {
      const bookingData = {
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

      const result = submitAPI(bookingData);
      expect(result).toBe(true);
    });
  });

  describe("fetchAvailableTimes", () => {
    it("should return available times for a given date", async () => {
      const times = await fetchAvailableTimes("2026-06-15");
      expect(Array.isArray(times)).toBe(true);
      expect(times.length).toBeGreaterThan(0);
    });

    it("should simulate network delay", async () => {
      const start = Date.now();
      await fetchAvailableTimes("2026-06-15");
      const duration = Date.now() - start;
      expect(duration).toBeGreaterThanOrEqual(300);
    });

    it("should return consistent times for the same date", async () => {
      const times1 = await fetchAvailableTimes("2026-06-15");
      const times2 = await fetchAvailableTimes("2026-06-15");
      expect(times1).toEqual(times2);
    });
  });
});
