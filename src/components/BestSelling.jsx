import React from "react";
import ProductCard from "./ProductCard";

const BestSelling = () => {
  const products = [
    {
      id: 1,
      name: "Rolex Submariner",
      price: 89,
      image: "/watch1.jpg",
      description: "Luxury diving watch with black dial and premium craftsmanship"
    },
    {
      id: 2,
      name: "Rolex",
      price: 54,
      image: "/watch2.jpg",
      description: "Professional diving chronometer with water resistance"
    },
    {
      id: 3,
      name: "Rolex Oyster",
      price: 87,
      image: "/watch3.jpg",
      description: "Sporty chronograph with silver dial and leather strap"
    },
    {
      id: 4,
      name: "Patek Philippe",
      price: 65,
      image: "/watch4.jpg",
      description: "Elegant sports luxury watch with exquisite detailing"
    },
    {
      id: 5,
      name: "Audemars Piguet",
      price: 38,
      image: "/watch5.jpg",
      description: "Iconic octagonal bezel design with automatic movement"
    }
    ,
    {
      id: 6,
      name: "Patek Philippe",
      price: 54,
      image: "/watch6.jpg",
      description: "Professional diving chronometer with water resistance"
    },
    {
      id: 7,
      name: "Rolex",
      price: 87,
      image: "/watch7.jpg",
      description: "Sporty chronograph with silver dial and leather strap"
    },
    {
      id: 8,
      name: "Tag Heuer Carrera",
      price: 65,
      image: "/watch8.jpg",
      description: "Elegant sports luxury watch with exquisite detailing"
    },
    {
      id: 9,
      name: "Casio",
      price: 38,
      image: "/watch4.jpg",
      description: "Iconic octagonal bezel design with automatic movement"
    },
    {
      id: 10,
      name: "Rolex",
      price: 54,
      image: "/watch2.jpg",
      description: "Professional diving chronometer with water resistance"
    },
    {
      id: 11,
      name: "Rolex Oyster",
      price: 87,
      image: "/watch3.jpg",
      description: "Sporty chronograph with silver dial and leather strap"
    },
    {
      id: 12,
      name: "Patek Philippe",
      price: 65,
      image: "/watch4.jpg",
      description: "Elegant sports luxury watch with exquisite detailing"
    },
    {
      id: 13,
      name: "Audemars Piguet",
      price: 38,
      image: "/watch5.jpg",
      description: "Iconic octagonal bezel design with automatic movement"
    }
    ,
    {
      id: 14,
      name: "Tag Heuer Carrera",
      price: 54,
      image: "/watch8.jpg",
      description: "Professional diving chronometer with water resistance"
    },
    {
      id: 15,
      name: "Tag Heuer Carrera",
      price: 87,
      image: "/watch6.jpg",
      description: "Sporty chronograph with silver dial and leather strap"
    },
    {
      id: 16,
      name: "Patek Philippe",
      price: 65,
      image: "/watch7.jpg",
      description: "Elegant sports luxury watch with exquisite detailing"
    }
  ];

  return (
    <section id="best-selling" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Luxury <span className="text-amber-500">Timepieces</span>
          </h2>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our exclusive collection of premium watches. Crafted with precision, 
            designed for those who appreciate timeless elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSelling;
