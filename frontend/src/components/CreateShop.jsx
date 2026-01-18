import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useShop from "../hooks/useShop";
import { useCity } from "../context/CityContext";
import { ImSpoonKnife } from "react-icons/im";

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

  /* ------------------ Image preview cleanup ------------------ */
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
    <div className="w-[40vw] mx-auto mt-10">
      {/* HEADER */}
      <div className="flex flex-col items-center justify-center w-full mb-4">
        <div className="p-5 bg-amber-100 rounded-full">
          <ImSpoonKnife size={50} className="text-amber-600" />
        </div>
        <h1 className="text-2xl text-zinc-700 font-bold mt-2">
          Create Shop
        </h1>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="flex shadow-2xl p-5 flex-col gap-3"
      >
        {/* NAME */}
        <div className="w-full flex gap-2 items-center">
          <label className="w-28 font-medium">Name:</label>
          <input
            name="name"
            placeholder="Enter your Shop Name"
            onChange={handleChange}
            required
            className="border w-full border-zinc-300 rounded-sm px-2 py-1"
          />
        </div>

        {/* ADDRESS */}
        <div className="w-full flex gap-2 items-center">
          <label className="w-28 font-medium">Address:</label>
          <input
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Full Address"
            required
            className="border w-full border-zinc-300 rounded-sm px-2 py-1"
          />
        </div>

        {/* IMAGE */}
        <div className="w-full flex gap-2 items-center">
          <label className="w-28 font-medium">Image:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required
            className="border w-full border-zinc-300 rounded-sm px-2 py-1"
          />
        </div>

        {/* IMAGE PREVIEW */}
        {preview && (
          <div className="mt-3">
            <p className="text-sm text-zinc-500 mb-1">Preview:</p>
            <img
              src={preview}
              alt="Shop Preview"
              className="w-full h-48 object-cover rounded-md border"
            />
          </div>
        )}

        {/* CITY */}
        <div className="w-full flex gap-2 items-center">
          <label className="w-28 font-medium">City:</label>
          <input
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="City"
            required
            className="border w-full border-zinc-300 rounded-sm px-2 py-1"
          />
        </div>

        {/* STATE */}
        <div className="w-full flex gap-2 items-center">
          <label className="w-28 font-medium">State:</label>
          <input
            name="state"
            value={formData.state}
            onChange={handleChange}
            placeholder="State"
            required
            className="border w-full border-zinc-300 rounded-sm px-2 py-1"
          />
        </div>

        <button
          disabled={loading || cityLoading}
          className="bg-orange-600 text-white py-2 rounded disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Shop"}
        </button>
      </form>
    </div>
  );
};

export default CreateShop;
