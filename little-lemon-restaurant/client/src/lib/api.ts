/**
 * Mock API for Little Lemon Restaurant Booking System
 * Provides date/time generation and booking submission
 */

// Helper function to seed a random number generator based on a given seed
function seededRandom({ seed }: { seed: number }) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;

  return () => (s = (s * a) % m) / m;
}

// Helper function to generate an array of consecutive dates starting from a given date
function generateDateRange(startDate: Date, numberOfDays: number): Date[] {
  const dateArray: Date[] = [];
  const currentDate = new Date(startDate);

  for (let i = 0; i < numberOfDays; i++) {
    dateArray.push(new Date(currentDate));
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return dateArray;
}

// Helper function to format a date as "YYYY-MM-DD"
function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Generate an array of available dates for a date picker
 * @param numberOfDays - Number of days to generate starting from today
 * @returns Array of date strings in YYYY-MM-DD format
 */
export function generateDateOptions(numberOfDays: number): string[] {
  const today = new Date();
  const dateOptions = generateDateRange(today, numberOfDays);

  return dateOptions.map((date) => formatDate(date));
}

/**
 * Generate available time slots for a given date
 * Uses seeded randomization to ensure consistent results for the same date
 * @param date - Date string in YYYY-MM-DD format
 * @returns Array of time strings in HH:00 or HH:30 format
 */
export function generateTimeOptions(date: string): string[] {
  const result: string[] = [];
  const dateObj = new Date(date);
  const seed = dateObj.getDate();
  const random = seededRandom({ seed });

  // Generate times from 5 PM (17:00) to 11 PM (23:00)
  for (let i = 17; i <= 23; i++) {
    if (random() < 0.5) result.push(`${i}:00`);
    if (random() < 0.5) result.push(`${i}:30`);
  }

  return result;
}

/**
 * Booking data interface
 */
export interface BookingData {
  date: string;
  time: string;
  guests: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  occasion?: string;
  specialRequests?: string;
}

/**
 * Submit booking data to the API
 * In a real application, this would make an HTTP request to a backend server
 * @param data - Booking data to submit
 * @returns true if submission was successful
 */
export function submitAPI(data: BookingData): boolean {
  console.log("Booking submitted:", data);
  return true;
}

/**
 * Fetch available times for a given date
 * Mock implementation that simulates API call
 * @param date - Date string in YYYY-MM-DD format
 * @returns Promise resolving to array of available times
 */
export async function fetchAvailableTimes(date: string): Promise<string[]> {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateTimeOptions(date));
    }, 300);
  });
}
