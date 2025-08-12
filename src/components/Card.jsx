import React from "react";
import { food_items } from "../food";
import { IoLeafSharp } from "react-icons/io5";
import { GiChickenOven } from "react-icons/gi";

function Card() {
  return (
    <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 px-4 sm:px-8 py-8">
      {food_items.map((item, index) => (
        <div
          key={index}
          className="border-[3px] border-cyan-800 rounded-lg shadow-md hover:shadow-xl transition overflow-hidden bg-white w-full"
        >
          {/* Image */}
          <div className="h-52 w-full overflow-hidden">
            <img
              src={item.food_image}
              alt={item.food_name}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Name */}
          <div className="p-3 text-cyan-900 flex justify-center font-bold text-sm sm:text-base">
            {item.food_name}
          </div>

          {/* Footer row: category & type */}
          <div className="flex justify-between items-center p-3 border-t-[3px] border-cyan-800 bg-gray-50">
            <div className="text-cyan-900 font-semibold capitalize text-xs sm:text-sm">
              {item.food_category}
            </div>
            <div className="text-lg">
              {item.food_type === "veg" ? (
                <IoLeafSharp className="text-green-700" />
              ) : (
                <GiChickenOven className="text-red-700" />
              )}
            </div>
          </div>

          {/* Add to cart */}
          <button className="w-full py-2 border-t-[3px] border-cyan-800 bg-cyan-900 text-white font-bold transition-colors duration-200 hover:bg-cyan-700 hover:text-white">
            Add to cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Card;
