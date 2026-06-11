/**
 * Footer Component - Contact info, hours, and links
 * Design: Mediterranean Warmth & Hospitality
 * - Deep olive green background
 * - Warm accent colors
 * - Semantic footer structure
 * - Accessibility: proper link labels and ARIA
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-[#556B2F] text-white py-16"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🍋</span>
              <div>
                <h3 className="text-lg font-bold font-serif">Little Lemon</h3>
                <p className="text-sm text-[#E8D7C3]">Mediterranean Restaurant</p>
              </div>
            </div>
            <p className="text-sm text-[#E8D7C3] leading-relaxed">
              Authentic Mediterranean cuisine served with warmth and hospitality
              since 2004.
            </p>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-bold font-serif mb-4 text-[#F4D03F]">
              Hours
            </h4>
            <ul className="space-y-2 text-sm text-[#E8D7C3]">
              <li>
                <span className="font-semibold">Monday - Thursday:</span> 5 PM -
                11 PM
              </li>
              <li>
                <span className="font-semibold">Friday - Saturday:</span> 5 PM -
                12 AM
              </li>
              <li>
                <span className="font-semibold">Sunday:</span> 4 PM - 10 PM
              </li>
              <li className="pt-2 text-[#D2691E]">Closed on major holidays</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold font-serif mb-4 text-[#F4D03F]">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-[#E8D7C3]">
              <li>
                <a
                  href="tel:+15551234567"
                  className="hover:text-[#F4D03F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F4D03F] rounded px-2 py-1"
                  aria-label="Call Little Lemon restaurant"
                >
                  (555) 123-4567
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@littlelemon.com"
                  className="hover:text-[#F4D03F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F4D03F] rounded px-2 py-1"
                  aria-label="Email Little Lemon restaurant"
                >
                  info@littlelemon.com
                </a>
              </li>
              <li>
                <address className="not-italic">
                  123 Mediterranean Lane
                  <br />
                  Culinary District, CA 90210
                </address>
              </li>
            </ul>
          </div>

          {/* Social & Links */}
          <div>
            <h4 className="text-lg font-bold font-serif mb-4 text-[#F4D03F]">
              Follow Us
            </h4>
            <div className="flex gap-3 mb-6">
              <a
                href="#facebook"
                className="w-10 h-10 bg-[#D2691E] rounded-full flex items-center justify-center hover:bg-[#F4D03F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F4D03F]"
                aria-label="Visit our Facebook page"
              >
                f
              </a>
              <a
                href="#instagram"
                className="w-10 h-10 bg-[#D2691E] rounded-full flex items-center justify-center hover:bg-[#F4D03F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F4D03F]"
                aria-label="Visit our Instagram page"
              >
                📷
              </a>
              <a
                href="#twitter"
                className="w-10 h-10 bg-[#D2691E] rounded-full flex items-center justify-center hover:bg-[#F4D03F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F4D03F]"
                aria-label="Visit our Twitter page"
              >
                𝕏
              </a>
            </div>
            <div className="space-y-2">
              <a
                href="#privacy"
                className="block text-sm text-[#E8D7C3] hover:text-[#F4D03F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F4D03F] rounded px-2 py-1"
              >
                Privacy Policy
              </a>
              <a
                href="#terms"
                className="block text-sm text-[#E8D7C3] hover:text-[#F4D03F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F4D03F] rounded px-2 py-1"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#D2691E] pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-[#E8D7C3]">
            <p>
              &copy; {currentYear} Little Lemon Restaurant. All rights reserved.
            </p>
            <p className="mt-4 md:mt-0">
              Crafted with <span className="text-[#F4D03F]">❤️</span> for food
              lovers everywhere
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
