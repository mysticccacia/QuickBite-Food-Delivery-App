import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ImSpoonKnife, ImCross } from "react-icons/im";
import useItems from "../hooks/useItems";

const AddItem = () => {
  const navigate = useNavigate();
  const { shopId } = useParams();
  const { addItem, loading } = useItems();

  const categories = ['Snacks', 'main course', 'dessert', 'beverages','Salads','Appetizers','Soups','Sides','Breakfast','Lunch','Dinner','Vegan','Vegetarian','Gluten-Free','Seafood','Pasta','Pizza','Burgers','Sandwiches' ]

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    foodType: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  /* ------------------ Cleanup preview ------------------ */
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  /* ------------------ Handlers ------------------ */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Image is required");
      return;
    }

    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("description", formData.description);
    payload.append("price", formData.price);
    payload.append("category", formData.category);
    payload.append("foodType", formData.foodType);
    payload.append("image", image);

    try {
      console.log("Submitting form with data:");
      
      await addItem({
  shopId,
  payload,
});
      alert("Item added successfully");
      navigate(-1);
    } catch (err) {
      console.error(err);
      console.log("Error adding item:", err);
      alert(err || "Failed to add item");
    }
  };

  return (
    <div className="w-full px-4 sm:px-0 sm:w-[80vw] md:w-[50vw] lg:w-[40vw] mx-auto mt-6 sm:mt-10">
      {/* HEADER */}
      <button className="absolute" onClick={() => navigate(-1)}>
        <ImCross />
      </button>

      <div className="flex flex-col items-center justify-center w-full mb-4">
        <div className="p-4 sm:p-5 bg-amber-100 rounded-full">
          <ImSpoonKnife size={36} className="text-amber-600 sm:hidden" />
          <ImSpoonKnife size={50} className="text-amber-600 hidden sm:block" />
        </div>
        <h1 className="text-xl sm:text-2xl text-zinc-700 font-bold mt-2">
          Add Item
        </h1>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="flex shadow-2xl p-4 sm:p-5 flex-col gap-4 rounded-md"
      >
        {/* NAME */}
        <input
          name="name"
          placeholder="Item Name"
          onChange={handleChange}
          required
          className="border border-zinc-300 rounded-sm px-3 py-2"
        />

        {/* DESCRIPTION */}
        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
          className="border border-zinc-300 rounded-sm px-3 py-2"
        />

        {/* PRICE */}
        <input
          type="number"
          name="price"
          placeholder="Price"
          onChange={handleChange}
          required
          className="border border-zinc-300 rounded-sm px-3 py-2"
        />

        {/* CATEGORY */}
        <select
          name="category"
          onChange={handleChange}
          required
          className="border border-zinc-300 rounded-sm px-3 py-2"
        >
          <option value="">Select Category</option>
          {
            categories.map((cat, index) => (
              <option key={index} value={cat}>{cat}</option>
            ))
          }
        </select>

        {/* FOOD TYPE */}
        <select
          name="foodType"
          onChange={handleChange}
          required
          className="border border-zinc-300 rounded-sm px-3 py-2"
        >
          <option value="">Food Type</option>
          <option>Vegetarian</option>
          <option>Non-Vegetarian</option>
          <option>Vegan</option>
        </select>

        {/* IMAGE */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          required
          className="border border-zinc-300 rounded-sm px-3 py-2"
        />

        {/* PREVIEW */}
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
          {loading ? "Adding..." : "Add Item"}
        </button>
      </form>
    </div>
  );
};

export default AddItem;
