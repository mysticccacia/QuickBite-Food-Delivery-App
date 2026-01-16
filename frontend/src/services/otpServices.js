import API from "../utils/axiosInstance";

// 📩 Step 1: Send OTP
export const sendOTP = async (email) => {
  try {
    const response = await API.post("/auth/send-otp", { email });
    if (response?.data?.sucesss) {
      return { success: true, message: response.data.message };
    }
    return { success: false, error: response?.data?.message || "Failed to send OTP" };
  } catch (err) {
    return { success: false, error: err?.response?.data?.message || "Something went wrong" };
  }
};

// ✅ Step 2: Verify OTP
export const verifyOTP = async (email, otp) => {
  try {
    const response = await API.post("/auth/verify-otp", { email, otp });
    if (response?.data?.sucesss) {
      return { success: true, message: response.data.message };
    }
    return { success: false, error: response?.data?.message || "Invalid or expired OTP" };
  } catch (err) {
    return { success: false, error: err?.response?.data?.message || "Verification failed" };
  }
};

// 🔒 Step 3: Reset Password
export const resetPassword = async (email, newPassword) => {
  try {
    const response = await API.post("/auth/reset-password", { email, newPassword });
    if (response?.data?.sucesss) {
      return { success: true, message: response.data.message };
    }
    return { success: false, error: response?.data?.message || "Reset failed" };
  } catch (err) {
    return { success: false, error: err?.response?.data?.message || "Something went wrong" };
  }
};
