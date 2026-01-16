import { FaUserPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function NewUser() {
  const navigate = useNavigate();

  return (
    <div className="text-center mt-4">
      <p className="text-gray-700">
        New user?
        <button
          onClick={() => navigate("/register")}
          className="ml-2 inline-flex items-center text-red-500 hover:text-orange-800 font-medium transition-colors"
        >
          <FaUserPlus className="mr-1" />
          Register
        </button>
      </p>
    </div>
  );
}

export default NewUser;
