import Navbar from "../components/Navbar";
import useShop from "../hooks/useShop";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { useNavigate } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import useItems from "../hooks/useItems";
import { useEffect } from "react";
import OwnerFoodCard from "../components/OwnerFoodCard";

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const { shop, loading } = useShop();
  

  const shopId = shop?._id;
  const { items,  getItemsByShop } = useItems();

  // Fetch items when shopId changes
   useEffect(() => {
    if (shopId) {
      getItemsByShop(shopId);
    }
  }, [shopId]);

  

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg">
        Loading...
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-50">
      <Navbar />

      <div className="w-full px-4 sm:px-0 sm:w-[85%] mx-auto mt-6 flex justify-center">
        {/* ------------------ NO SHOP ------------------ */}
        {!shop && (
          <div className="flex w-full sm:w-[500px] p-6 rounded-2xl shadow-2xl bg-white items-center flex-col justify-center gap-3 text-center">
            <GiForkKnifeSpoon className="text-6xl sm:text-8xl text-orange-600" />

            <h1 className="text-2xl sm:text-3xl font-bold">
              Add Your Restaurant
            </h1>

            <p className="text-zinc-500 text-sm sm:text-base">
              Join our food delivery platform and reach thousands of hungry
              customers every day.
            </p>

            <button
              onClick={() => navigate("/create-shop")}
              className="bg-orange-600 py-2.5 px-6 rounded-xl text-white font-semibold hover:shadow-xl transition"
            >
              Get Started
            </button>
          </div>
        )}

        {/* ------------------ SHOP EXISTS ------------------ */}
        {shop && (
          <div className="w-full text-center">
            <h1 className="text-2xl sm:text-4xl font-bold">
              Welcome to{" "}
              <span className="text-blue-500 font-extrabold">{shop.name}</span>
            </h1>

            <div className="w-full sm:w-[90%] shadow-2xl hover:shadow-xl mx-auto mt-5 bg-white rounded-2xl  overflow-hidden">
              {/* IMAGE */}
              <img
                className="w-full h-48 sm:h-[380px] object-cover"
                src={shop.image}
                alt={shop.name}
              />

              {/* DETAILS */}
              <div className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-0">
                <div className="text-left flex-1">
                  <p className="font-bold text-xl sm:text-2xl">{shop.name}</p>

                  <p className="text-zinc-700">
                    <span className="font-semibold">{shop.city}</span>,{" "}
                    <span className="font-semibold">{shop.state}</span>
                  </p>

                  <p className="text-zinc-600 text-sm sm:text-base">
                    {shop.address}
                  </p>
                </div>

                {/* EDIT BUTTON */}
                <div className="flex sm:justify-end items-center">
                  <button
                    onClick={() => navigate("/edit-shop")}
                    className="bg-orange-600 py-2.5 px-5 flex items-center gap-2 rounded-xl text-white font-semibold hover:shadow-xl transition w-full sm:w-auto justify-center"
                  >
                    <FaEdit /> Edit Shop
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* ADD FOOD ITEMS PROMPT */}
      <div className="w-full  px-4 sm:px-0 sm:w-[85%] mx-auto mt-10 flex justify-center">

        {/* when no food item */}
       {
        shop?.item.length === 0 && (
         <div className="flex w-full sm:w-[500px] p-6 rounded-2xl shadow-2xl bg-white items-center flex-col justify-center gap-3 text-center">
          <GiForkKnifeSpoon className="text-6xl sm:text-8xl text-orange-600" />

          <h1 className="text-2xl sm:text-3xl font-bold">
            Add Food Items to Your Shop
          </h1>

          <p className="text-zinc-500 text-sm sm:text-base">
            Attract more customers by adding delicious food items to your
            restaurant's menu on our platform.
          </p>

          <button
            onClick={() => navigate(`/add-food-items/${shop._id}`)}
            className="bg-orange-600 py-2.5 px-6 rounded-xl text-white font-semibold hover:shadow-xl transition"
          >
            Add Food Items
          </button>
        </div>
        )
       }

       {/* when food items exist */}
        {
        shop?.item.length > 0 && (
         <div className="flex w-full sm:w-[500px] p-2 rounded-2xl mx-auto shadow-2xl  items-center  justify-center gap-3 text-center">
          <div className="w-full mt-4">
            {items.map((item, index) => (
             <OwnerFoodCard key={index} shop = {shop._id} item={item} />
            ))}
          </div>
         </div>
        )

        }
        
      </div>
    </div>
  );
};

export default OwnerDashboard;
