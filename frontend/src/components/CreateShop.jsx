import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useShop from "../hooks/useShop";
import { useCity } from "../context/CityContext";
import { ImSpoonKnife } from "react-icons/im";
import { ImCross } from "react-icons/im";


const CreateShop = () => {
  const navigate = useNavigate();
  const { createShop, loading } = useShop({ autoFetch: false });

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

  /* ------------------ Sync detected location → form ------------------ */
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

    if (!latitude || !longitude) {
      alert("Location not detected yet");
      return;
    }

    if (!image) {
      alert("Image is required");
      return;
    }

    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("address", formData.address);
    payload.append("city", formData.city);
    payload.append("state", formData.state);
    payload.append("latitude", latitude);
    payload.append("longitude", longitude);
    payload.append("image", image);

    try {
      await createShop(payload);
      alert("Shop created successfully");
      navigate("/owner-dashboard");
    } catch (err) {
      console.error("Shop creation failed:", err);
      alert(err || "Failed to create shop");
    }
  };

  if (cityLoading) return <p>Detecting location...</p>;
  if (cityError) return <p className="text-red-500">{cityError}</p>;

  return (
    <div className="w-full px-4 sm:px-0 sm:w-[80vw] md:w-[50vw] lg:w-[40vw] mx-auto mt-6 sm:mt-10">
      {/* HEADER */}
       <button className="absolute" onClick={() => navigate("/owner-dashboard")}><ImCross /></button>
      <div className="flex flex-col items-center justify-center w-full mb-4">
        <div className="p-4 sm:p-5 bg-amber-100 rounded-full">
          <ImSpoonKnife size={36} className="text-amber-600 sm:hidden" />
          <ImSpoonKnife size={50} className="text-amber-600 hidden sm:block" />
        </div>
        <h1 className="text-xl sm:text-2xl text-zinc-700 font-bold mt-2">
          Create Shop
        </h1>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="flex shadow-2xl p-4 sm:p-5 flex-col gap-4 rounded-md"
      >
        {/* NAME */}
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-2 sm:items-center">
          <label className="sm:w-28 font-medium">Name</label>
          <input
            name="name"
            placeholder="Enter your Shop Name"
            onChange={handleChange}
            required
            className="border w-full border-zinc-300 rounded-sm px-3 py-2"
          />
        </div>

        {/* ADDRESS */}
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-2 sm:items-center">
          <label className="sm:w-28 font-medium">Address</label>
          <input
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Full Address"
            required
            className="border w-full border-zinc-300 rounded-sm px-3 py-2"
          />
        </div>

        {/* IMAGE */}
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-2 sm:items-center">
          <label className="sm:w-28 font-medium">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required
            className="border w-full border-zinc-300 rounded-sm px-3 py-2"
          />
        </div>

        {/* IMAGE PREVIEW */}
        {preview && (
          <div>
            <p className="text-sm text-zinc-500 mb-1">Preview</p>
            <img
              src={preview}
              alt="Shop Preview"
              className="w-full h-40 sm:h-48 object-cover rounded-md border"
            />
          </div>
        )}

        {/* CITY */}
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-2 sm:items-center">
          <label className="sm:w-28 font-medium">City</label>
          <input
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            className="border w-full border-zinc-300 rounded-sm px-3 py-2"
          />
        </div>

        {/* STATE */}
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-2 sm:items-center">
          <label className="sm:w-28 font-medium">State</label>
          <input
            name="state"
            value={formData.state}
            onChange={handleChange}
            required
            className="border w-full border-zinc-300 rounded-sm px-3 py-2"
          />
        </div>

        <button
          disabled={loading || cityLoading}
          className="bg-orange-600 text-white py-2.5 rounded font-medium disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Shop"}
        </button>
      </form>
    </div>
  );
};

export default CreateShop;
