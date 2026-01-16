import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";

// Create the CityContext
const CityContext = createContext();

export const CityProvider = ({ children }) => {
  const [city, setCity] = useState("Detecting...");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCity = async (latitude, longitude) => {
      try {
        console.log("Fetching city for coords:", latitude, longitude);
        const apiKey = import.meta.env.VITE_GEO_APIKEY; // 🔑 Replace with your GeoApify API Key
        const response = await axios.get(`https://api.geoapify.com/v1/geocode/reverse?lat=${latitude}&lon=${longitude}&format=json&apiKey=${apiKey}`
        );

        console.log(response)
        const data = await response;
        console.log(data?.data?.results[0]?.state_district);
        console.log(data?.data?.results[0]?.city);
        if (data?.data?.results?.length > 0) {
          const cityName =
            data?.data?.results[0]?.state_district ||
            data?.data?.results[0]?.city ||
            data?.data?.results[0]?.county ||
            data?.data?.results[0]?.state ||
            "Unknown Location";
          setCity(cityName);
        } else {
          setCity("Location not found");
        }
      } catch (err) {
        console.error("Error fetching city:", err);
        setError("Failed to fetch city");
      } finally {
        setLoading(false);
      }
    };

    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchCity(latitude, longitude);
        },
        (err) => {
          console.error("Geolocation error:", err);
          setError("Permission denied or unavailable");
          setCity("Unknown");
          setLoading(false);
        }
      );
    } else {
      setError("Geolocation not supported");
      setCity("Unknown");
      setLoading(false);
    }
  }, []);

  return (
    <CityContext.Provider value={{ city, loading, error }}>
      {children}
    </CityContext.Provider>
  );
};

// Custom Hook
export const useCity = () => useContext(CityContext);
