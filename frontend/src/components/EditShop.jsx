import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useShop from "../hooks/useShop";
import { useCity } from "../context/CityContext";
import { ImSpoonKnife } from "react-icons/im";
import { ImCross } from "react-icons/im";

const EditShop = () => {
  const navigate = useNavigate();
  const { shop, editShop, loading } = useShop();

  const {
    city,
    state,
    address,
    latitude,
    longitude,
    loading: cityLoading,
    error: cityError,
  } = useCity() || {};

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  /* ------------------ Prefill ------------------ */
  useEffect(() => {
    if (shop) {
      setFormData({
        name: shop.name || "",
        address: shop.address || "",
        city: shop.city || "",
        state: shop.state || "",
      });
      setPreview(shop.image || null);
    }
  }, [shop]);

  /* ------------------ Location Sync ------------------ */
  useEffect(() => {
    if (city || state || address) {
      setFormData((prev) => ({
        ...prev,
        city: city || prev.city,
        state: state || prev.state,
        address: address || prev.address,
      }));
    }
  }, [city, state, address]);

  /* ------------------ Cleanup ------------------ */
  useEffect(() => {
    return () => {
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleChange = (e) => {
    setFormData((prev) => ({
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
    payload.append("address", formData.address);
    payload.append("city", formData.city);
    payload.append("state", formData.state);

    if (latitude && longitude) {
      payload.append("latitude", latitude);
      payload.append("longitude", longitude);
    }

    if (image) payload.append("image", image);

    try {
      await editShop({ shopId: shop._id, data: payload });
      alert("Shop updated successfully");
      navigate("/owner-dashboard");
    } catch (err) {
      alert(err || "Failed to update shop");
    }
  };

  if (cityLoading) return <p>Detecting location...</p>;
  if (cityError) return <p className="text-red-500">{cityError}</p>;
  if (!shop) return <p>Loading shop details...</p>;

  return (
    <div className="w-full px-4 sm:px-0 sm:w-[90%] md:w-[70%] lg:w-[45%] mx-auto mt-6 sm:mt-10">
      {/* HEADER */}
        <button className="absolute" onClick={() => navigate("/owner-dashboard")}><ImCross /></button>
      <div className="flex flex-col items-center mb-6">
        <div className="p-4 sm:p-5 bg-amber-100 rounded-full">
          <ImSpoonKnife size={40} className="text-amber-600 sm:hidden" />
          <ImSpoonKnife size={50} className="text-amber-600 hidden sm:block" />
        </div>
        <h1 className="text-xl sm:text-2xl text-zinc-700 font-bold mt-3">
          Edit Shop
        </h1>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="flex shadow-xl sm:shadow-2xl p-4 sm:p-6 flex-col gap-4 bg-white rounded-lg"
      >
        {/* INPUT GROUP */}
        {[
          { label: "Name", name: "name" },
          { label: "Address", name: "address" },
          { label: "City", name: "city" },
          { label: "State", name: "state" },
        ].map((field) => (
          <div
            key={field.name}
            className="flex flex-col sm:flex-row gap-1 sm:gap-3 sm:items-center"
          >
            <label className="sm:w-28 font-medium text-sm sm:text-base">
              {field.label}:
            </label>
            <input
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              required
              className="border w-full border-zinc-300 rounded-sm px-2 py-2 text-sm sm:text-base"
            />
          </div>
        ))}

        {/* IMAGE */}
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-3 sm:items-center">
          <label className="sm:w-28 font-medium text-sm sm:text-base">
            Image:
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="border w-full border-zinc-300 rounded-sm px-2 py-2 text-sm"
          />
        </div>

        {/* PREVIEW */}
        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="w-full h-40 sm:h-52 object-cover rounded-md border"
          />
        )}

        <button
          disabled={loading || cityLoading}
          className="bg-orange-600 text-white py-2.5 rounded text-sm sm:text-base disabled:opacity-50"
        >
          {loading ? "Updating..." : "Update Shop"}
        </button>
      </form>
    </div>
  );
};

export default EditShop;
