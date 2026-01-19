import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import useItems from "../hooks/useItems";
import useShop from "../hooks/useShop";

const OwnerFoodCard = ({ item, shop }) => {

    const { deleteItem,getItemsByShop, loading } = useItems();
    const {refetchShop} = useShop();

  console.log("Shop ID in OwnerFoodCard:", shop);
  const navigate = useNavigate();

  
  /* ------------------ Delete Item ------------------ */

  const handleDelete = async (itemId) => {
     const confirmDelete = window.confirm(
    "Are you sure you want to delete this item?"
  );

  if (!confirmDelete) return;

  try {
    await deleteItem({
      shopId: shop,
      itemId,
    });

    await refetchShop();
    await getItemsByShop(shop);

    alert("Item deleted successfully");
  } catch (err) {
    console.error(err);
    alert(err || "Failed to delete item");
  }
  }

  return (
    <div className="w-full   mb-2 rounded-2xl shadow-xl p-4 sm:p-5 transition hover:scale-[1.01] hover:shadow-lg">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* IMAGE */}
        <img
          src={item.image}
          alt={item.name}
          className="w-full sm:w-40 h-44 sm:h-28 object-cover rounded-xl"
        />

        {/* CONTENT */}
        <div className="flex flex-col justify-between w-full">
          {/* TOP */}
          <div>
            <div className="flex items-start justify-between">
              <h2 className="text-lg leading-5 text-left sm:text-xl font-semibold text-zinc-800">
                {item.name}
              </h2>
              <span className="text-orange-600 font-bold text-base sm:text-lg">
                ₹{item.price}
              </span>
            </div>

            <p className="text-sm text-left leading-4 text-zinc-500 mt-1 line-clamp-2">
              {item.description}
            </p>
          </div>

          {/* BADGES */}
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="px-3 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded-full">
              {item.category}
            </span>

            <span
              className={`px-3 py-1 text-xs font-medium rounded-full ${
                item.foodType === "Vegetarian"
                  ? "bg-green-100 text-green-700"
                  : item.foodType === "Vegan"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700"
              }`}
            >
              {item.foodType}
            </span>
          </div>

          <div>
            {/* ACTIONS */}
            <div className="flex items-center gap-4 mt-4">
              <button
                onClick={() => navigate(`/edit-food-item/${shop}/${item._id}`)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded-xl font-medium transition"
              >
                <FaEdit /> Edit
              </button>


              {/* Delete button */}
              <button
                onClick={() =>
                 handleDelete(item._id) }
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded-xl font-medium transition"
              >
                <MdDelete /> Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerFoodCard;
