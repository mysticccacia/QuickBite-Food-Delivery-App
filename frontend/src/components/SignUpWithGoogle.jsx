// src/components/SignUpWithGoogle.jsx
import React from "react";
import { FcGoogle } from "react-icons/fc";

const SignUpWithGoogle = ({ onClick, isLoading }) => {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className="flex items-center justify-center my-2 w-full border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition"
    >
      {isLoading ? (
        <span className="text-gray-600">Signing up...</span>
      ) : (
        <>
          <FcGoogle className="text-xl mr-2" />
          <span className="font-medium">Sign Up with Google</span>
        </>
      )}
    </button>
  );
};

export default SignUpWithGoogle;
