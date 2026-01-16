// src/services/googleService.js
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

import API from "../utils/axiosInstance";
import { auth } from "../../firebase";

// 🔹 Common Google Auth function — works for both SignIn and SignUp
export const googleAuthHandler = async (role) => {
  try {
    const provider = new GoogleAuthProvider();

    // 🔹 Trigger Google Sign-In popup
    const result = await signInWithPopup(auth, provider);

    const user = result.user;
    const fullName = user.displayName;
    const email = user.email;
    const mobile = user.phoneNumber || "N/A";
    const profilePic = user.photoURL;

    // 🔹 Send info to backend (handles create/login automatically)
    const response = await API.post("/auth/google", {
      fullName,
      email,
      mobile,
      role,
    });

    if (response.data.success) {
      return { success: true, user: response.data.user };
    } else {
      return { success: false, error: response.data.error || "Google Auth failed" };
    }
  } catch (error) {
    console.error("Google Auth Error:", error);
    return { success: false, error: error.message };
  }
};
