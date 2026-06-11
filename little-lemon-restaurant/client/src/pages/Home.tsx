/**
 * Home Page - Main landing page
 * Design: Mediterranean Warmth & Hospitality
 * - Hero section with call-to-action
 * - About section
 * - Menu showcase
 * - Responsive design with accessibility
 */

import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleBookingSuccess = () => {
    setIsBookingOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      {/* Header Navigation */}
      <Header onBookingClick={() => setIsBookingOpen(true)} />

      {/* Main Content */}
      <main role="main">
        {/* Hero Section */}
        <Hero onBookingClick={() => setIsBookingOpen(true)} />

        {/* About Section */}
        <About />

        {/* Menu Section */}
        <Menu />
      </main>

      {/* Footer */}
      <Footer />

      {/* Booking Dialog */}
      <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-serif text-[#2C3E50]">
              Make a Reservation
            </DialogTitle>
          </DialogHeader>
          <BookingForm onSuccess={handleBookingSuccess} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
