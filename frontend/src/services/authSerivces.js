
import API from "../utils/axiosInstance";

// ✅ login
export const login = async (data) => {
  try {
    const { email, password } = data;

    const response = await API.post("/auth/login", { email, password });
    
    if (response?.data?.success) {
      return { success: true, user: response.data.user };
    } else {
      return { success: false, error: response?.data?.error || "Login failed" };
    }
  } catch (err) {
    return { success: false, error: err?.response?.data?.error || "Invalid Credentials" };
  }
};

// ✅ logout
export const logout = async () => {
  try {
    await API.post("/auth/logout"); // clears cookie in backend
    return { success: true };
  } catch (err) {
    return { success: false, error: "Logout failed" + err };
  }
};

// verify
export const verify = async () => {
  try {
    const response = await API.get("/user/verify");

    if (response?.data?.success) {
      return response.data;
    }
    return { success: false };
  } catch {
    return { success: false };
  }
};


export const register = async (data) => {
    try {
        const { fullName, email, password, mobile, role } = data;
        const response = await API.post("/auth/register", { fullName, email, password, mobile, role });
        if (response?.data?.success) {
            return { success: true,message:response.data.message };
        } else {
            return { success: false, error: response?.data?.error || "Registration failed" };
        }
    } catch (err) {
        return { success: false, error: err?.response?.data?.error || "Something went wrong" };
    }
}