import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";

// Create the CityContext
const CityContext = createContext();

export const CityProvider = ({ children }) => {
  const [city, setCity] = useState("Detecting...");
  const [state, setState] = useState("");
  const [address, setAddress] = useState("");
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    
    const fetchCity = async (lat, lon) => {
      try {
        const apiKey = import.meta.env.VITE_GEO_APIKEY;

        const response = await axios.get(
          `https://api.geoapify.com/v1/geocode/reverse`,
          {
            params: {
              lat,
              lon,
              format: "json",
              apiKey,
            },
          }
        );
        const place = response?.data?.results?.[0];
        

        setCity(
          place?.city ||
          place?.state_district ||
          place?.county ||
          "Unknown"
        );

        setState(place?.state || "Unknown");

        setAddress(place?.address_line2 || place?.address_line1 || "Unknown Address");

      } catch (err) {
        setError("Failed to fetch city");
      } finally {
        setLoading(false);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLatitude(pos.coords.latitude);
          setLongitude(pos.coords.longitude);
          fetchCity(pos.coords.latitude, pos.coords.longitude);
        },
        () => {
          setError("Location permission denied");
          setLoading(false);
        }
      );
    }
  }, []);

  return (
    <CityContext.Provider
      value={{ city, address, state, latitude, longitude, loading, error }}
    >
      {children}
    </CityContext.Provider>
  );
};


// Custom Hook
export const useCity = () => useContext(CityContext);
