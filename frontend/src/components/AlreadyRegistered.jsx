import React from "react";
import { Link } from "react-router-dom";
import { FiLogIn } from "react-icons/fi"; // login icon

function AlreadyRegistered() {
  return (
    <div className="text-center mt-4">
      <p className="text-gray-600 flex items-center justify-center gap-2">
        Already have an account?{" "}
        <Link
          to="/login"
          className="text-red-500 font-semibold hover:underline flex items-center gap-1"
        >
          Login <FiLogIn size={18} />
        </Link>
      </p>
    </div>
  );
}

export default AlreadyRegistered;
