import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ImSpoonKnife, ImCross } from "react-icons/im";
import useItems from "../hooks/useItems";

const EditItem = () => {
  const navigate = useNavigate();
  const { shopId, itemId } = useParams();
  const { items, editItem, loading } = useItems();

  const categories = [
    "Snacks","main course","dessert","beverages","Salads","Appetizers",
    "Soups","Sides","Breakfast","Lunch","Dinner","Vegan","Vegetarian",
    "Gluten-Free","Seafood","Pasta","Pizza","Burgers","Sandwiches"
  ];

  const existingItem = items.find(i => i._id === itemId);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    foodType: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  /* ------------------ Prefill data ------------------ */
  useEffect(() => {
    if (existingItem) {
      setFormData({
        name: existingItem.name,
        description: existingItem.description || "",
        price: existingItem.price,
        category: existingItem.category,
        foodType: existingItem.foodType,
      });
      setPreview(existingItem.image); // existing image
    }
  }, [existingItem]);

  /* ------------------ Cleanup preview ------------------ */
  useEffect(() => {
    return () => {
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  /* ------------------ Handlers ------------------ */
  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("description", formData.description);
    payload.append("price", formData.price);
    payload.append("category", formData.category);
    payload.append("foodType", formData.foodType);

    // ✅ Only send image if changed
    if (image) {
      payload.append("image", image);
    }

    try {
      await editItem({
        shopId,
        itemId,
        payload,
      });
      alert("Item updated successfully");
      navigate(-1);
    } catch (err) {
      console.error(err);
      alert(err || "Failed to update item");
    }
  };

  if (!existingItem) {
    return <p className="text-center mt-10">Item not found</p>;
  }

  return (
    <div className="w-full px-4 sm:px-0 sm:w-[80vw] md:w-[50vw] lg:w-[40vw] mx-auto mt-6 sm:mt-10">
      {/* HEADER */}
      <button className="absolute" onClick={() => navigate(-1)}>
        <ImCross />
      </button>

      <div className="flex flex-col items-center mb-4">
        <div className="p-4 bg-amber-100 rounded-full">
          <ImSpoonKnife size={40} className="text-amber-600" />
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-zinc-700 mt-2">
          Edit Item
        </h1>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="flex shadow-2xl p-5 flex-col gap-4 rounded-md"
      >
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Item Name"
          required
          className="border px-3 py-2 rounded-sm"
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          className="border px-3 py-2 rounded-sm"
        />

        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Price"
          required
          className="border px-3 py-2 rounded-sm"
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
          className="border px-3 py-2 rounded-sm"
        >
          <option value="">Select Category</option>
          {categories.map((cat, i) => (
            <option key={i} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          name="foodType"
          value={formData.foodType}
          onChange={handleChange}
          required
          className="border px-3 py-2 rounded-sm"
        >
          <option value="">Food Type</option>
          <option>Vegetarian</option>
          <option>Non-Vegetarian</option>
          <option>Vegan</option>
        </select>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="border px-3 py-2 rounded-sm"
        />

        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="w-full h-40 object-cover rounded-md border"
          />
        )}

        <button
          disabled={loading}
          className="bg-orange-600 text-white py-2.5 rounded font-medium disabled:opacity-50"
        >
          {loading ? "Updating..." : "Update Item"}
        </button>
      </form>
    </div>
  );
};

export default EditItem;
