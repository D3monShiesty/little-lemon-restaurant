/**
 * BookingForm Component - Table reservation form
 * Design: Mediterranean Warmth & Hospitality
 * - Full form validation with Zod
 * - Accessible form fields with ARIA labels
 * - Real-time validation feedback
 * - Mock API integration
 */

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { bookingSchema, BookingFormData } from "@/lib/validation";
import { generateDateOptions, generateTimeOptions, submitAPI } from "@/lib/api";

interface BookingFormProps {
  onSuccess?: () => void;
}

export default function BookingForm({ onSuccess }: BookingFormProps) {
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);
  const [isLoadingTimes, setIsLoadingTimes] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    mode: "onBlur",
  });

  const selectedDate = watch("date");
  const dateOptions = generateDateOptions(90);

  // Load available times when date changes
  useEffect(() => {
    if (selectedDate) {
      setIsLoadingTimes(true);
      const times = generateTimeOptions(selectedDate);
      setAvailableTimes(times);
      setIsLoadingTimes(false);
      // Reset time selection when date changes
      setValue("time", "");
    }
  }, [selectedDate, setValue]);

  const onSubmit = async (data: BookingFormData) => {
    try {
      const success = submitAPI(data);
      if (success) {
        toast.success("Reservation confirmed! We look forward to seeing you.", {
          description: `${data.firstName}, your table for ${data.guests} on ${data.date} at ${data.time} is confirmed.`,
        });
        onSuccess?.();
      } else {
        toast.error("Failed to submit reservation. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again later.");
      console.error("Booking error:", error);
    }
  };

  return (
    <div className="bg-white rounded-xl p-8 shadow-lg max-w-2xl mx-auto">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-[#2C3E50] font-serif mb-2">
          Reserve Your Table
        </h2>
        <p className="text-[#556B2F]">
          Experience authentic Mediterranean cuisine at Little Lemon
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        {/* Date and Time Row */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date" className="text-[#2C3E50] font-semibold">
              Preferred Date <span className="text-red-500">*</span>
            </Label>
            <select
              id="date"
              {...register("date")}
              className="w-full px-4 py-2 border-2 border-[#E8D7C3] rounded-lg focus:outline-none focus:border-[#F4D03F] focus:ring-2 focus:ring-[#F4D03F] focus:ring-opacity-50 bg-white text-[#2C3E50]"
              aria-label="Select reservation date"
              aria-invalid={errors.date ? "true" : "false"}
              aria-describedby={errors.date ? "date-error" : undefined}
            >
              <option value="">Select a date</option>
              {dateOptions.map((date) => (
                <option key={date} value={date}>
                  {new Date(date).toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                </option>
              ))}
            </select>
            {errors.date && (
              <p id="date-error" className="text-red-500 text-sm font-medium">
                {errors.date.message}
              </p>
            )}
          </div>

          {/* Time */}
          <div className="space-y-2">
            <Label htmlFor="time" className="text-[#2C3E50] font-semibold">
              Preferred Time <span className="text-red-500">*</span>
            </Label>
            <select
              id="time"
              {...register("time")}
              disabled={!selectedDate || isLoadingTimes}
              className="w-full px-4 py-2 border-2 border-[#E8D7C3] rounded-lg focus:outline-none focus:border-[#F4D03F] focus:ring-2 focus:ring-[#F4D03F] focus:ring-opacity-50 bg-white text-[#2C3E50] disabled:bg-gray-100 disabled:text-gray-500"
              aria-label="Select reservation time"
              aria-invalid={errors.time ? "true" : "false"}
              aria-describedby={errors.time ? "time-error" : undefined}
            >
              <option value="">
                {isLoadingTimes ? "Loading times..." : "Select a time"}
              </option>
              {availableTimes.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
            {errors.time && (
              <p id="time-error" className="text-red-500 text-sm font-medium">
                {errors.time.message}
              </p>
            )}
          </div>
        </div>

        {/* Number of Guests */}
        <div className="space-y-2">
          <Label htmlFor="guests" className="text-[#2C3E50] font-semibold">
            Number of Guests <span className="text-red-500">*</span>
          </Label>
          <select
            id="guests"
            {...register("guests", { valueAsNumber: true })}
            className="w-full px-4 py-2 border-2 border-[#E8D7C3] rounded-lg focus:outline-none focus:border-[#F4D03F] focus:ring-2 focus:ring-[#F4D03F] focus:ring-opacity-50 bg-white text-[#2C3E50]"
            aria-label="Number of guests"
            aria-invalid={errors.guests ? "true" : "false"}
            aria-describedby={errors.guests ? "guests-error" : undefined}
          >
            <option value="">Select number of guests</option>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
          {errors.guests && (
            <p id="guests-error" className="text-red-500 text-sm font-medium">
              {errors.guests.message}
            </p>
          )}
        </div>

        {/* Name Row */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* First Name */}
          <div className="space-y-2">
            <Label htmlFor="firstName" className="text-[#2C3E50] font-semibold">
              First Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="firstName"
              {...register("firstName")}
              placeholder="John"
              className="border-2 border-[#E8D7C3] focus:border-[#F4D03F] focus:ring-2 focus:ring-[#F4D03F] focus:ring-opacity-50"
              aria-label="First name"
              aria-invalid={errors.firstName ? "true" : "false"}
              aria-describedby={errors.firstName ? "firstName-error" : undefined}
            />
            {errors.firstName && (
              <p id="firstName-error" className="text-red-500 text-sm font-medium">
                {errors.firstName.message}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div className="space-y-2">
            <Label htmlFor="lastName" className="text-[#2C3E50] font-semibold">
              Last Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="lastName"
              {...register("lastName")}
              placeholder="Doe"
              className="border-2 border-[#E8D7C3] focus:border-[#F4D03F] focus:ring-2 focus:ring-[#F4D03F] focus:ring-opacity-50"
              aria-label="Last name"
              aria-invalid={errors.lastName ? "true" : "false"}
              aria-describedby={errors.lastName ? "lastName-error" : undefined}
            />
            {errors.lastName && (
              <p id="lastName-error" className="text-red-500 text-sm font-medium">
                {errors.lastName.message}
              </p>
            )}
          </div>
        </div>

        {/* Email and Phone Row */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-[#2C3E50] font-semibold">
              Email <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              placeholder="john@example.com"
              className="border-2 border-[#E8D7C3] focus:border-[#F4D03F] focus:ring-2 focus:ring-[#F4D03F] focus:ring-opacity-50"
              aria-label="Email address"
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p id="email-error" className="text-red-500 text-sm font-medium">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-[#2C3E50] font-semibold">
              Phone Number <span className="text-red-500">*</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              {...register("phone")}
              placeholder="(555) 123-4567"
              className="border-2 border-[#E8D7C3] focus:border-[#F4D03F] focus:ring-2 focus:ring-[#F4D03F] focus:ring-opacity-50"
              aria-label="Phone number"
              aria-invalid={errors.phone ? "true" : "false"}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
            {errors.phone && (
              <p id="phone-error" className="text-red-500 text-sm font-medium">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        {/* Occasion */}
        <div className="space-y-2">
          <Label htmlFor="occasion" className="text-[#2C3E50] font-semibold">
            Occasion (Optional)
          </Label>
          <select
            id="occasion"
            {...register("occasion")}
            className="w-full px-4 py-2 border-2 border-[#E8D7C3] rounded-lg focus:outline-none focus:border-[#F4D03F] focus:ring-2 focus:ring-[#F4D03F] focus:ring-opacity-50 bg-white text-[#2C3E50]"
            aria-label="Occasion for reservation"
          >
            <option value="">Select an occasion</option>
            <option value="birthday">Birthday</option>
            <option value="anniversary">Anniversary</option>
            <option value="business">Business Dinner</option>
            <option value="casual">Casual Dining</option>
            <option value="celebration">Celebration</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Special Requests */}
        <div className="space-y-2">
          <Label htmlFor="specialRequests" className="text-[#2C3E50] font-semibold">
            Special Requests (Optional)
          </Label>
          <Textarea
            id="specialRequests"
            {...register("specialRequests")}
            placeholder="Let us know about any dietary restrictions, seating preferences, or special requests..."
            className="border-2 border-[#E8D7C3] focus:border-[#F4D03F] focus:ring-2 focus:ring-[#F4D03F] focus:ring-opacity-50 resize-none"
            rows={4}
            aria-label="Special requests"
            aria-describedby={errors.specialRequests ? "specialRequests-error" : undefined}
          />
          {errors.specialRequests && (
            <p id="specialRequests-error" className="text-red-500 text-sm font-medium">
              {errors.specialRequests.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex gap-4 pt-6">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-[#F4D03F] text-[#2C3E50] hover:bg-[#D2691E] hover:text-white font-bold py-3 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-busy={isSubmitting}
          >
            {isSubmitting ? "Reserving..." : "Reserve Now"}
          </Button>
          <Button
            type="reset"
            variant="outline"
            className="flex-1 border-2 border-[#E8D7C3] text-[#2C3E50] hover:bg-[#FFF8E7]"
          >
            Clear
          </Button>
        </div>

        {/* Info message */}
        <p className="text-sm text-[#556B2F] text-center">
          We will confirm your reservation via email and phone within 24 hours.
        </p>
      </form>
    </div>
  );
}
