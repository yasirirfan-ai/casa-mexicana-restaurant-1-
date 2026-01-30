import React from 'react';

interface MenuItemProps {
  name: string;
  description: string;
  price: string;
  image: string;
  popular?: boolean;
}

const MenuItem: React.FC<MenuItemProps> = ({ name, description, price, image, popular }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group border border-stone-100">
    <div className="h-48 overflow-hidden relative">
      <img src={image} alt={name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
      {popular && (
        <span className="absolute top-2 right-2 bg-mexican-green text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Popular
        </span>
      )}
    </div>
    <div className="p-6">
      <div className="flex justify-between items-baseline mb-2">
        <h3 className="text-xl font-bold text-gray-900 font-display">{name}</h3>
        <span className="text-lg font-bold text-mexican-red">{price}</span>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed mb-4">{description}</p>
      <button className="text-mexican-green font-semibold text-sm uppercase tracking-wide hover:underline cursor-pointer">
        Add to Order
      </button>
    </div>
  </div>
);

const Menu: React.FC = () => {
  const tacos = [
    { name: "Carne Asada Tacos", price: "$14", description: "Grilled steak, onions, cilantro, salsa verde, served on handmade corn tortillas.", image: "./images/tacos.png", popular: true },
    { name: "Al Pastor", price: "$13", description: "Marinated pork, pineapple, onion, cilantro, grilled to perfection.", image: "./images/tacos.png" },
    { name: "Baja Fish Tacos", price: "$16", description: "Beer-battered cod, cabbage slaw, chipotle crema, pico de gallo.", image: "./images/tacos.png" },
  ];

  const drinks = [
    { name: "Classic Margarita", price: "$12", description: "Tequila blanco, fresh lime juice, agave nectar, salt rim.", image: "./images/drinks.png", popular: true },
    { name: "Cantarito", price: "$14", description: "Tequila, grapefruit soda, orange, lime, served in a clay pot.", image: "./images/drinks.png" },
    { name: "Horchata", price: "$5", description: "Traditional rice milk beverage with cinnamon and vanilla.", image: "./images/drinks.png" },
  ];

  return (
    <section id="menu" className="py-20 bg-warm-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-mexican-red font-bold uppercase tracking-widest text-sm">Taste of Mexico</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 font-display">Our Menu</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Prepared fresh daily using traditional recipes passed down through generations.</p>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 border-l-4 border-mexican-green pl-4 font-display">Tacos</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tacos.map((item, index) => (
              <MenuItem key={index} {...item} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-gray-800 mb-8 border-l-4 border-mexican-gold pl-4 font-display">Drinks & Cocktails</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {drinks.map((item, index) => (
              <MenuItem key={index} {...item} />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 border-2 border-mexican-red text-mexican-red hover:bg-mexican-red hover:text-white font-bold rounded-full transition-colors uppercase tracking-widest text-sm">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
