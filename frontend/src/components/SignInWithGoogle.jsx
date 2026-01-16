import React from "react";
import { FcGoogle } from "react-icons/fc";

const SignInWithGoogle = ({ onClick, isLoading }) => {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className={`w-full flex items-center justify-center gap-3 py-2 rounded-lg font-semibold border transition-all 
        ${isLoading 
          ? "bg-gray-200 text-gray-500 cursor-not-allowed" 
          : "bg-white hover:bg-gray-100 text-gray-700 border-gray-300"
        }`}
    >
      <FcGoogle size={22} />
      {isLoading ? "Signing in..." : "Sign in with Google"}
    </button>
  );
};

export default SignInWithGoogle;
