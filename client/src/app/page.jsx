
"use client";
import Pay from "@/components/Pay";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const Page = () => {
  const cartItems = [
    {
      id: 1,
      name: "Sky bag",
      price: 2000, 
      moq: 5,
      discountQty: 10, 
      discountRate: 0.1, 
      image: "/bag.webp",
      description: "Premium bag available for wholesale orders.",
    },
    {
      id: 2,
      name: "Artifical flowers",
      price: 300,
      moq: 10,
      discountQty: 15, 
      discountRate: 0.15, 
      image: "/flower.webp",
      description: "Wholesale flowers, ideal for decoration and gift.",
    },
    {
      id: 3,
      name: "BlackStitchs Shirt",
      price: 1000,
      moq: 20,
      discountQty: 25, 
      discountRate: 0.2, 
      image: "/shirt.webp",
      description: "Bulk T-shirts for businesses and distributors.",
    },
  ];

  const [quantities, setQuantities] = useState(
    cartItems.reduce((acc, item) => {
      acc[item.id] = item.moq;
      return acc;
    }, {})
  );

  const updateQuantity = (id, change, moq) => {
    setQuantities((prev) => {
      const newQty = Math.max(moq, prev[id] + change);
      return { ...prev, [id]: newQty };
    });
  };


  const cart = cartItems.map((item) => {
    let unitPrice = item.price;
    if (quantities[item.id] >= item.discountQty) { // discount part
      unitPrice = item.price * (1 - item.discountRate);
    }
    return {
      ...item,
      quantity: quantities[item.id],
      unitPrice,
      totalPrice: unitPrice * quantities[item.id],
    };
  });

  return (
    <div className="mb-16">
      <h1 className="text-2xl font-bold">Products</h1>
      <div className="flex flex-col lg:flex-row justify-between gap-16 mt-16">
        <div className="flex flex-col gap-16 w-full lg:w-2/3">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-4">
              <Image
                src={item.image}
                alt={item.name}
                width={300}
                height={200}
                className="rounded-lg"
                quality={100}
              />
              <div className="flex flex-col gap-2 w-full">
                <h3 className="text-lg font-bold">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.description}</p>
                <p className="text-xs text-gray-600">MOQ: {item.moq} units</p>
                <p className="text-xs text-green-600 font-semibold">{item.discountQty}% Discount on &gt;= {item.discountQty} Items</p>
                
                {item.quantity >= item.discountQty && (  // applying discount
                  <p className="text-xs text-green-600 font-semibold">
                    Bulk Discount Applied: {item.discountRate * 100}% OFF
                  </p>
                )}

                <div className="flex items-center justify-between mt-2">
                  <h2 className="text-lg font-bold text-gray-800">
                    ₹{item.totalPrice.toFixed(2)}{" "}
                    <span className="text-xs text-gray-500">
                      (₹{item.unitPrice.toFixed(2)}/unit)
                    </span>
                  </h2>

                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, -1, item.moq)
                      }
                      className="bg-red-100 p-2 rounded-md"
                    >
                      <Minus className="w-3 h-3 text-red-500" />
                    </button>
                    <span className="text-sm font-medium w-6 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1, item.moq)}
                      className="bg-green-100 p-2 rounded-md"
                    >
                      <Plus className="w-3 h-3 text-green-500" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full lg:w-1/3">
          <Pay cart={cart} />
        </div>
      </div>
    </div>
  );
};

export default Page;
