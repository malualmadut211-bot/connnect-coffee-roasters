import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Coffee, Star } from 'lucide-react';

interface MenuItem {
  name: string;
  price?: string;
  description?: string;
  hotPrice?: string;
  icedPrice?: string;
}

interface MenuCategory {
  title: string;
  type: 'standard' | 'dual-price' | 'columns';
  items: MenuItem[];
  note?: string;
}

const MENU_DATA: MenuCategory[] = [
  {
    title: "Breakfast Menu",
    type: 'standard',
    items: [
      { name: "Classic French Toast", price: "$7", description: "2 slice french toast soaked in eggs, grilled to golden brown served on a bed of sausages, bacon & eggs." },
      { name: "Spinach Omellete", price: "$7", description: "Fresh spinach leaves with eggs garnished with black olive & Mushroom. Served with Maple Syrup" },
      { name: "Fruity Pancake", price: "$7", description: "3 piece pancake topped with granola & seasonal fruits. Served with Maple Syrup" },
      { name: "Fruity Waffle", price: "$7", description: "Warm & fluffy crisp waffle with fresh blueberries & bananas. Served with honey & Maple Syrup" }
    ]
  },
  {
    title: "Croissant Sandwiches",
    type: 'standard',
    items: [
      { name: "Ham & Cheese Sandwich", price: "$6", description: "Ham & Cheddar Cheese" },
      { name: "Onion Rings & Cado", price: "$5", description: "Delicious onion rings and avocado" },
      { name: "Egg Mayo Sandwich", price: "$5", description: "Egg Mayonaise, Celery, Carrots" },
      { name: "Chicken Curry Sandwich", price: "$5", description: "Chicken Curry, Lettuce, Tomatoes" },
      { name: "Club Sandwich", price: "$7", description: "Ham & Cheddar Cheese, Lettuce, Onion and tomatoes" }
    ]
  },
  {
    title: "Coffee",
    type: 'dual-price',
    note: "ROMEO Blend: Strong Flavor (100% Kenya) | JULIET Blend: Mid Flavor (50% Kenya, 50% Ethiopia)",
    items: [
      { name: "Long Black", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Short Latte", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Americana", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Cafe Latte", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Cappucino", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Vanilla Latte", hotPrice: "$4.00", icedPrice: "$5.00" },
      { name: "Halzenut Latte", hotPrice: "$4.00", icedPrice: "$5.00" },
      { name: "Cafe Mocha", hotPrice: "$5.00", icedPrice: "$6.00" },
      { name: "Caramel Macchiato", hotPrice: "$5.00", icedPrice: "$6.00" },
      { name: "Espresso", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Espresso Macchiato", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Hot Chocolate", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Kalita", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Chemex", hotPrice: "$4.00", icedPrice: "$5.00" },
      { name: "French Press", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Espropress", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Café Kilimanjaro", hotPrice: "$5.00", icedPrice: "$4.00" },
    ]
  },
  {
    title: "Tea",
    type: 'dual-price',
    items: [
      { name: "Mixed Tea", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Hot Masala Tea", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Hot Chamomile", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Hot Rooibos", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Hot Paper Mint", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Black Tea", hotPrice: "$3.00", icedPrice: "$3.00" },
      { name: "Hot Green Tea", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Lemon Ginger", hotPrice: "$3.00", icedPrice: "$4.00" },
      { name: "Milk", hotPrice: "$2.00", icedPrice: "$2.00" },
    ]
  },
  {
    title: "Ice Cream",
    type: 'standard',
    items: [
      { name: "Almond Strawberry Affogato", price: "$5.00" },
      { name: "Almond Chocolate Affogato", price: "$5.00" },
      { name: "Almond Vanilla Affogato", price: "$5.00" },
    ]
  },
  {
    title: "Slushes",
    type: 'columns',
    items: [
      { name: "Mixedberry Slush", price: "$3.00" },
      { name: "Blueberry Slush", price: "$3.00" },
      { name: "Raspberry Slush", price: "$3.00" },
      { name: "Lemon Slush", price: "$3.00" },
      { name: "Melon Slush", price: "$3.00" },
      { name: "Mango Slush", price: "$3.00" },
      { name: "Strawberry Slush", price: "$3.00" },
      { name: "Apple Slush", price: "$3.00" },
      { name: "Passion Slush", price: "$3.00" },
    ]
  },
  {
    title: "Salads",
    type: 'standard',
    items: [
      { name: "Thai Beef Salad", price: "", description: "Tender grilled beef Thai spices served on a bed of freshly cut onion and tomatoes, grated carrots." },
      { name: "Orange Chicken Salad", price: "", description: "Orange infused chicken strips served on a bed of freshly cut assorted lettuce, topped with fresh beets, orange slices, roasted cherry tomatoes and CASHEW NUTS. Served with Sweet Mustard dressing." },
      { name: "Green Salad", price: "", description: "A blend of freshly cut lettuce and ripe tomatoes topped with onions, English cucumber, avocado, crumbled ricotta cheese, red apples and candied CASHEW NUTS. Served with Sweet Mustard dressing." },
    ]
  },
  {
    title: "Sandwiches",
    type: 'standard',
    note: "Served with a side of green salad",
    items: [
      { name: "Grilled Chicken Panini", price: "", description: "Grilled chicken, ripe tomatoes, sundried tomatoes, cheddar and mozzarella cheese. Butter spread." },
      { name: "Double Cheese Beef Panini", price: "", description: "Tender grilled beef fillet, caramelised onions, kachumbari, pili pili, cheddar and mozzrella cheese." },
      { name: "Roasted Veg Panini", price: "", description: "Roasted carrots, onions, zucchini, cheddar and mozzarella cheese, Basil pesto spread." },
    ]
  },
  {
    title: "Wraps",
    type: 'standard',
    note: "Served with a side of green salad.",
    items: [
      { name: "Thai Beef Wrap", price: "$5 / $4", description: "Tender grilled beef strips, lettuce, avocado, spicy tomato salsa." },
      { name: "Grilled Chicken Wrap", price: "$5", description: "Grilled chicken strips, lettuce, avocado, and roasted peppers." },
      { name: "Mozzarella and Avocado Wrap", price: "$5", description: "Lettuce topped with Mozzarella cheese, English cucumber, avocado and spicy tomato." },
    ]
  },
  {
    title: "Cold Beverages & Smoothies",
    type: 'columns',
    items: [
      { name: "Espresso Milkshake", price: "$6.00" },
      { name: "Strawberry Milkshake", price: "$6.00" },
      { name: "Chocolate Milkshake", price: "$6.00" },
      { name: "Mango Milkshake", price: "$6.00" },
      { name: "Vanilla Milkshake", price: "$6.00" },
      { name: "Blueberry Milkshake", price: "$6.00" },
      { name: "Mixed fruit smoothie", price: "$5.00" },
      { name: "Blueberry smoothie", price: "$5.00" },
      { name: "Raspberry Smoothie", price: "$5.00" },
      { name: "Straw Berry Smoothie", price: "$5.00" },
      { name: "Mango Smoothie", price: "$5.00" },
      { name: "Mango Passion Smoothie", price: "$5.00" },
    ]
  },
  {
    title: "Juices",
    type: 'standard',
    items: [
      { name: "Apple carrot orange", price: "$6.00" },
      { name: "Orange Grapefruit ade", price: "$5.00" },
      { name: "Grape Vitamin", price: "$4.00" },
      { name: "Grape fruit ade", price: "$5.00" },
    ]
  }
];

const CollapsibleMenu: React.FC = () => {
  const [openSection, setOpenSection] = useState<string | null>("Breakfast Menu");

  const toggleSection = (title: string) => {
    setOpenSection(openSection === title ? null : title);
  };

  return (
    <section className="py-20 bg-[#FDFBF7]" id="menu-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
             <Coffee className="w-8 h-8 text-[#D98E2E]" />
          </div>
          <h2 className="font-serif text-4xl font-bold text-[#2C1A11] mb-4">Full Menu</h2>
          <div className="w-20 h-1 bg-[#D98E2E] mx-auto rounded-full mb-6"></div>
          <p className="text-[#5D4037] italic">Explore our wide selection of freshly prepared items.</p>
        </div>

        <div className="space-y-4">
          {MENU_DATA.map((category) => (
            <div key={category.title} className="border border-[#2C1A11]/10 rounded-2xl overflow-hidden bg-white shadow-sm transition-all duration-300">
              <button
                onClick={() => toggleSection(category.title)}
                className={`w-full flex justify-between items-center p-6 text-left transition-colors duration-300 ${
                  openSection === category.title ? 'bg-[#2C1A11] text-[#FDFBF7]' : 'bg-white text-[#2C1A11] hover:bg-[#FDFBF7]'
                }`}
              >
                <h3 className="font-serif text-xl font-bold uppercase tracking-wide">{category.title}</h3>
                {openSection === category.title ? (
                  <ChevronUp className="w-6 h-6 text-[#D98E2E]" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-[#D98E2E]" />
                )}
              </button>

              <div
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  openSection === category.title ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 md:p-8 border-t border-[#2C1A11]/5 bg-[#FDFBF7]/50">
                  
                  {category.note && (
                    <div className="mb-6 p-4 bg-[#D98E2E]/10 rounded-lg border border-[#D98E2E]/20 text-[#5D4037] text-sm text-center font-medium italic">
                      {category.note}
                    </div>
                  )}

                  {category.type === 'dual-price' ? (
                    <div className="w-full">
                        <div className="grid grid-cols-3 gap-4 mb-4 pb-2 border-b-2 border-[#2C1A11]/10 font-bold text-[#2C1A11] text-sm uppercase tracking-wider">
                            <div className="col-span-1">Item</div>
                            <div className="text-right text-[#D98E2E]">HOT</div>
                            <div className="text-right text-[#5D4037]">ICED</div>
                        </div>
                        {category.items.map((item, idx) => (
                            <div key={idx} className="grid grid-cols-3 gap-4 py-3 border-b border-[#2C1A11]/5 last:border-0 hover:bg-white/50 transition-colors">
                                <div className="font-bold text-[#2C1A11]">{item.name}</div>
                                <div className="text-right font-medium text-[#D98E2E]">{item.hotPrice}</div>
                                <div className="text-right font-medium text-[#5D4037]">{item.icedPrice}</div>
                            </div>
                        ))}
                    </div>
                  ) : category.type === 'columns' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                        {category.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center py-2 border-b border-dashed border-[#2C1A11]/10">
                                <span className="text-[#2C1A11] font-medium">{item.name}</span>
                                <span className="font-bold text-[#D98E2E]">{item.price}</span>
                            </div>
                        ))}
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {category.items.map((item, idx) => (
                        <div key={idx} className="group">
                          <div className="flex justify-between items-baseline mb-1">
                            <h4 className="font-bold text-[#2C1A11] text-lg group-hover:text-[#D98E2E] transition-colors">
                              {item.name}
                            </h4>
                            {item.price && (
                                <div className="flex-shrink-0 ml-4">
                                    <span className="font-bold text-[#2C1A11] bg-[#F5E6D3] px-3 py-1 rounded-full text-sm">
                                    {item.price}
                                    </span>
                                </div>
                            )}
                          </div>
                          {item.description && (
                            <p className="text-[#5D4037]/80 text-sm leading-relaxed max-w-2xl">
                              {item.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollapsibleMenu;