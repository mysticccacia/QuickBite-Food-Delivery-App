import React from 'react'
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import registerSchema from '../model/registerSchema';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai"; // from react-icons/ai
import AlreadyRegistered from '../components/AlreadyRegistered';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { GoogleAuthProvider } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { googleAuthHandler } from '../services/googleServices';
import SignUpWithGoogle from '../components/SignUpWithGoogle';


const Register = () => {
  const navigate = useNavigate();
   const { handleRegister, error, authLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };
    const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "user" },
  });

  const onSubmit = async(data) => {
    
    console.log("✅ Registration Data:", data);
    const result = await handleRegister(data);
    if (result.success) {
      alert("🎉 Registration Successful!");
      reset();

      if (result.user?.role === "user") navigate("/user-dashboard");
      else if (result.user?.role === "owner") navigate("/owner-dashboard");
      else if (result.user?.role === "delivery") navigate("/delivery-dashboard");
    } else {
      alert("❌ " + result.error);
    }
  };

  const roles = ["user", "delivery", "owner"]; // roles array
  const [selectedRole, setSelectedRole] = useState("user"); // default = user

  const handleSelect = (role) => {
    setSelectedRole(role);
    setValue("role", role); // update form value
  };


  const [googleLoading, setGoogleLoading] = useState(false);

  // handle google sign up 
 const handleGoogleSignUp = async () => {
     if (!selectedRole) {
      alert("Please select a role before signing up.");
      return;
    }
    setGoogleLoading(true);
    const result = await googleAuthHandler(selectedRole);
    setGoogleLoading(false);

    if (result.success) {
      alert("Registered successfully with Google!");
      
    } else {
      alert(result.error);
    }
  };

  return (
     <div className="flex justify-center items-center min-h-screen bg-linear-to-br from-[#f8b500] to-[#c13584] ">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center text-[#fda860] ">
          QuickBite😋
        </h2>
        <p className='text-md font-semibold text-center mb-4 text-[#2f2f2f]'>Hungry? Let’s fix that. Create your account now!</p>

        {/* Full Name */}
        <div className="mb-4">
          {/* <label className="block mb-1 font-medium">Full Name</label> */}
          <input
            type="text"
            {...register("fullName")}
            placeholder="Enter your full name"
            className="w-full  p-2 rounded-lg"
          />
          {errors.fullName && (
            <p className="text-red-500 text-sm">{errors.fullName.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="mb-4">
          {/* <label className="block mb-1 font-medium">Email</label> */}
          <input
            type="email"
            {...register("email")}
            placeholder="Enter your email"
            className="w-full  p-2 rounded-lg"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        {/* Mobile */}
        <div className="mb-4">
          {/* <label className="block mb-1 font-medium">Mobile No.</label> */}
          <input
            type="text"
            {...register("mobile")}
            placeholder="Enter your mobile number"
            className="w-full p-2 rounded-lg"
          />
          {errors.mobile && (
            <p className="text-red-500 text-sm">{errors.mobile.message}</p>
          )}
        </div>

        {/* Password */}
         <div className="mb-6 relative">
        {/* <label className="block mb-1 font-medium">Password</label> */}
        <input
          type={showPassword ? "text" : "password"}
          {...register("password", { required: "Password is required" })}
          placeholder="Enter your password"
          className="w-full  p-2 rounded-lg pr-10"
        />

        {/* 👁️ Show / Hide Icon */}
        <div
          className="absolute right-3 top-3 cursor-pointer text-gray-500"
          onClick={togglePassword}
        >
          {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
        </div>

        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
        )}
      </div>

        {/* Role */}
          <div className="mb-4">
      {/* <label className="block mb-1 font-medium">Select Role</label> */}
      <div className="flex gap-3">
        {roles.map((role) => (
          <button
            key={role}
            type="button"
            onClick={() => handleSelect(role)}
            className={`flex-1 py-2 rounded-lg  font-medium capitalize transition ${
              selectedRole === role
                ? "bg-[#fd9644] text-white border-[#fd9644]"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {role}
          </button>
        ))}
      </div>

      {/* Hidden input for react-hook-form */}
      <input type="hidden" {...register("role")} value={selectedRole} />

      {errors.role && (
        <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>
      )}
    </div>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}
        {/* Submit Button */}
        <button
          type="submit"
          disabled={authLoading}
          className="w-full cursor-pointer bg-[#fd9644] hover:bg-[#f8933b] text-white font-medium p-2 rounded-lg transition"
        >
          {authLoading ? "Registering..." : "Register"}
        </button>

        {/* google sign up button */}

        <SignUpWithGoogle onClick = {handleGoogleSignUp} isLoading = {googleLoading} />

        {/* Already registered link */}
      <AlreadyRegistered/>
      </form>
    </div>
  )
}

export default Register