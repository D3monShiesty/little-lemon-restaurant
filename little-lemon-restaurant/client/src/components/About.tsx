/**
 * About Component - Restaurant information and story
 * Design: Mediterranean Warmth & Hospitality
 * - Warm color scheme with olive green accents
 * - Asymmetric layout
 * - Semantic HTML with proper heading hierarchy
 */

export default function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-32 bg-white"
      aria-labelledby="about-heading"
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Story */}
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-[#D2691E] font-semibold text-lg uppercase tracking-wider">
                Our Story
              </p>
              <h2
                id="about-heading"
                className="text-4xl md:text-5xl font-bold text-[#2C3E50] font-serif"
              >
                A Taste of Tradition
              </h2>
            </div>

            <p className="text-lg text-[#2C3E50] leading-relaxed">
              Little Lemon was born from a passion for authentic Mediterranean cuisine and a commitment to creating memorable dining experiences. Our restaurant celebrates the rich culinary heritage of the Mediterranean region, where time-honored recipes meet contemporary hospitality.
            </p>

            <p className="text-lg text-[#2C3E50] leading-relaxed">
              Every dish on our menu tells a story of sun-ripened tomatoes, fragrant olive oil, fresh herbs, and locally sourced ingredients. We believe that great food brings people together, and our warm, welcoming atmosphere reflects this philosophy.
            </p>

            <p className="text-lg text-[#2C3E50] leading-relaxed">
              Whether you're celebrating a special occasion or enjoying a casual meal with loved ones, Little Lemon offers an escape to the Mediterranean—right here in your community.
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="bg-[#FFF8E7] p-4 rounded-lg border-l-4 border-[#F4D03F]">
                <h3 className="font-bold text-[#2C3E50] mb-2">Quality</h3>
                <p className="text-sm text-[#556B2F]">
                  Only the finest ingredients
                </p>
              </div>
              <div className="bg-[#FFF8E7] p-4 rounded-lg border-l-4 border-[#D2691E]">
                <h3 className="font-bold text-[#2C3E50] mb-2">Authenticity</h3>
                <p className="text-sm text-[#556B2F]">
                  Traditional recipes honored
                </p>
              </div>
              <div className="bg-[#FFF8E7] p-4 rounded-lg border-l-4 border-[#556B2F]">
                <h3 className="font-bold text-[#2C3E50] mb-2">Hospitality</h3>
                <p className="text-sm text-[#556B2F]">
                  Warmth in every interaction
                </p>
              </div>
              <div className="bg-[#FFF8E7] p-4 rounded-lg border-l-4 border-[#F4D03F]">
                <h3 className="font-bold text-[#2C3E50] mb-2">Community</h3>
                <p className="text-sm text-[#556B2F]">
                  Gathering place for all
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Highlights */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#556B2F] to-[#2C3E50] rounded-2xl p-8 text-white shadow-lg">
              <h3 className="text-2xl font-bold font-serif mb-4">
                Why Choose Little Lemon?
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-[#F4D03F] text-xl mt-1">✓</span>
                  <span>Authentic Mediterranean recipes crafted by experienced chefs</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#F4D03F] text-xl mt-1">✓</span>
                  <span>Fresh, locally sourced ingredients delivered daily</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#F4D03F] text-xl mt-1">✓</span>
                  <span>Warm, welcoming atmosphere perfect for any occasion</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#F4D03F] text-xl mt-1">✓</span>
                  <span>Extensive wine selection from Mediterranean regions</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#F4D03F] text-xl mt-1">✓</span>
                  <span>Attentive service that makes you feel like family</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#F4D03F] text-xl mt-1">✓</span>
                  <span>Special dietary accommodations available</span>
                </li>
              </ul>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-[#FFF8E7] rounded-lg">
                <p className="text-3xl font-bold text-[#F4D03F] font-serif">
                  500+
                </p>
                <p className="text-sm text-[#2C3E50] mt-1">Happy Guests Weekly</p>
              </div>
              <div className="text-center p-4 bg-[#FFF8E7] rounded-lg">
                <p className="text-3xl font-bold text-[#D2691E] font-serif">
                  50+
                </p>
                <p className="text-sm text-[#2C3E50] mt-1">Menu Items</p>
              </div>
              <div className="text-center p-4 bg-[#FFF8E7] rounded-lg">
                <p className="text-3xl font-bold text-[#556B2F] font-serif">
                  4.9★
                </p>
                <p className="text-sm text-[#2C3E50] mt-1">Average Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
