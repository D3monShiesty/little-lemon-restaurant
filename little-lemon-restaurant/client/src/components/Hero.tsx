/**
 * Hero Component - Main landing section
 * Design: Mediterranean Warmth & Hospitality
 * - Large typography with serif headers
 * - Warm golden yellow accent color
 * - Asymmetric layout with diagonal divider
 * - Call-to-action button for reservations
 */

import { Button } from "@/components/ui/button";

interface HeroProps {
  onBookingClick?: () => void;
}

export default function Hero({ onBookingClick }: HeroProps) {
  return (
    <section
      className="relative bg-gradient-to-br from-[#FFF8E7] to-[#F5E6D3] py-20 md:py-32 overflow-hidden"
      aria-label="Welcome to Little Lemon"
    >
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F4D03F] opacity-10 rounded-full blur-3xl -mr-48 -mt-48"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-[#D2691E] font-semibold text-lg uppercase tracking-wider">
                Welcome to
              </p>
              <h1 className="text-5xl md:text-6xl font-bold text-[#2C3E50] font-serif leading-tight">
                Little Lemon
              </h1>
              <p className="text-2xl text-[#556B2F] font-serif italic">
                Mediterranean Flavors, Warm Hospitality
              </p>
            </div>

            <p className="text-lg text-[#2C3E50] leading-relaxed max-w-lg">
              Experience authentic Mediterranean cuisine in an atmosphere of warmth and hospitality. Our carefully crafted dishes celebrate the flavors of the sun-drenched Mediterranean coast, prepared with the finest ingredients and served with genuine care.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button
                onClick={onBookingClick}
                className="bg-[#F4D03F] text-[#2C3E50] hover:bg-[#D2691E] hover:text-white font-bold px-8 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#556B2F] focus:ring-offset-2 text-lg"
                aria-label="Reserve a table at Little Lemon"
              >
                Reserve Your Table
              </Button>
              <Button
                variant="outline"
                className="border-2 border-[#556B2F] text-[#556B2F] hover:bg-[#556B2F] hover:text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F4D03F] focus:ring-offset-2 text-lg"
              >
                View Menu
              </Button>
            </div>

            {/* Quick info */}
            <div className="flex gap-8 pt-8 border-t-2 border-[#E8D7C3]">
              <div>
                <p className="text-[#D2691E] font-bold text-2xl">20+</p>
                <p className="text-[#2C3E50] text-sm">Years of Excellence</p>
              </div>
              <div>
                <p className="text-[#D2691E] font-bold text-2xl">5★</p>
                <p className="text-[#2C3E50] text-sm">Guest Satisfaction</p>
              </div>
              <div>
                <p className="text-[#D2691E] font-bold text-2xl">100%</p>
                <p className="text-[#2C3E50] text-sm">Fresh Ingredients</p>
              </div>
            </div>
          </div>

          {/* Right side - decorative element */}
          <div className="hidden md:block relative">
            <div className="bg-gradient-to-br from-[#F4D03F] to-[#D2691E] rounded-3xl p-12 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="bg-white rounded-2xl p-8 text-center space-y-4">
                <p className="text-5xl">🍋</p>
                <h3 className="text-2xl font-bold text-[#2C3E50] font-serif">
                  Fresh Mediterranean
                </h3>
                <p className="text-[#556B2F] font-medium">
                  Authentic recipes passed down through generations, celebrating the vibrant flavors of the Mediterranean.
                </p>
                <div className="flex justify-center gap-2 pt-4">
                  <span className="text-2xl">🫒</span>
                  <span className="text-2xl">🍅</span>
                  <span className="text-2xl">🧄</span>
                  <span className="text-2xl">🌿</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Diagonal divider */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-white" style={{
        clipPath: "polygon(0 30%, 100% 0, 100% 100%, 0 100%)"
      }}></div>
    </section>
  );
}
