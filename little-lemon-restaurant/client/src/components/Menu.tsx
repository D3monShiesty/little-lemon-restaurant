/**
 * Menu Component - Featured menu items showcase
 * Design: Mediterranean Warmth & Hospitality
 * - Card-based layout with warm colors
 * - Staggered animation on scroll
 * - Responsive grid layout
 */

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  icon: string;
}

const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Bruschetta al Pomodoro",
    description:
      "Toasted bread with fresh tomatoes, garlic, basil, and extra virgin olive oil",
    price: "$8",
    category: "Appetizers",
    icon: "🍅",
  },
  {
    id: "2",
    name: "Grilled Octopus",
    description:
      "Tender octopus with lemon, olive oil, and Mediterranean herbs",
    price: "$14",
    category: "Appetizers",
    icon: "🐙",
  },
  {
    id: "3",
    name: "Falafel Platter",
    description:
      "Crispy chickpea fritters with tahini sauce and fresh vegetables",
    price: "$12",
    category: "Appetizers",
    icon: "🫘",
  },
  {
    id: "4",
    name: "Moussaka",
    description:
      "Layered eggplant, meat sauce, and creamy béchamel - a Mediterranean classic",
    price: "$18",
    category: "Main Courses",
    icon: "🍆",
  },
  {
    id: "5",
    name: "Branzino al Forno",
    description:
      "Whole roasted Mediterranean sea bass with lemon and fresh herbs",
    price: "$22",
    category: "Main Courses",
    icon: "🐟",
  },
  {
    id: "6",
    name: "Lamb Kofta",
    description:
      "Spiced ground lamb skewers with yogurt sauce and pita bread",
    price: "$20",
    category: "Main Courses",
    icon: "🍖",
  },
  {
    id: "7",
    name: "Baklava",
    description:
      "Phyllo pastry with honey, nuts, and warm spices - pure indulgence",
    price: "$7",
    category: "Desserts",
    icon: "🥜",
  },
  {
    id: "8",
    name: "Panna Cotta",
    description:
      "Silky Italian cream with fresh berry compote and mint garnish",
    price: "$8",
    category: "Desserts",
    icon: "🍮",
  },
  {
    id: "9",
    name: "Greek Salad",
    description:
      "Fresh tomatoes, cucumbers, olives, feta cheese, and oregano",
    price: "$11",
    category: "Salads",
    icon: "🥗",
  },
];

export default function Menu() {
  const categories = Array.from(new Set(menuItems.map((item) => item.category)));

  return (
    <section
      id="menu"
      className="py-20 md:py-32 bg-gradient-to-b from-white to-[#FFF8E7]"
      aria-labelledby="menu-heading"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <p className="text-[#D2691E] font-semibold text-lg uppercase tracking-wider">
            Culinary Delights
          </p>
          <h2
            id="menu-heading"
            className="text-4xl md:text-5xl font-bold text-[#2C3E50] font-serif"
          >
            Our Menu
          </h2>
          <p className="text-lg text-[#556B2F] max-w-2xl mx-auto">
            Discover authentic Mediterranean flavors prepared with passion and
            the finest ingredients
          </p>
        </div>

        {/* Menu by category */}
        {categories.map((category: string) => (
          <div key={category} className="mb-16">
            <h3 className="text-2xl font-bold text-[#556B2F] font-serif mb-8 pb-3 border-b-2 border-[#E8D7C3]">
              {category}
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuItems
                .filter((item) => item.category === category)
                .map((item, index) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-t-4 border-[#F4D03F]"
                    style={{
                      animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                    }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-4xl">{item.icon}</span>
                      <span className="text-xl font-bold text-[#D2691E]">
                        {item.price}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-[#2C3E50] font-serif mb-2">
                      {item.name}
                    </h4>
                    <p className="text-[#556B2F] text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
