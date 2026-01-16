import React, { useState } from "react";
import { FaLongArrowAltLeft } from "react-icons/fa";
import { FiMail, FiLock, FiEyeOff, FiEye } from "react-icons/fi";
import { RiKey2Line } from "react-icons/ri";
import { resetPassword, sendOTP, verifyOTP } from "../services/otpServices";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // 🔥 unified loader for all steps
  const [errorMsg, setErrorMsg] = useState("");

  // Step 1: Send OTP
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setIsLoading(true);
    const result = await sendOTP(email);
    if (result.success) {
      alert(result.message);
      setStep(2);
    } else {
      setErrorMsg(result.error || "Email not found. Please try again.");
      
    }
    setIsLoading(false);
  };

  // Step 2: Verify OTP
  const handleOtpSubmit = async (e) => {
    e.preventDefault();
      setErrorMsg("");
    setIsLoading(true);
    const result = await verifyOTP(email, otp);
    if (result.success) {
      alert(result.message);
      setStep(3);
    } else {
      setErrorMsg(result.error || "Invalid or expired OTP. Please try again.");
      
    }
    setIsLoading(false);
  };

  // Step 3: Reset Password
  const handlePasswordReset = async (e) => {
      setErrorMsg("");
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    setIsLoading(true);
    const result = await resetPassword(email, newPassword);
    if (result.success) {
      alert(result.message);
      navigate("/login");
    } else {
      setErrorMsg(result.error || "Something went wrong. Please try again.");
      
    }
    setIsLoading(false);
  };

  return (
    <div className="w-full flex justify-center items-center min-h-screen p-4 bg-gradient-to-br from-[#f8b500] to-[#c13584]">
      <div className="bg-white/90 rounded-2xl shadow-lg p-6 w-full max-w-md">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <FaLongArrowAltLeft
            onClick={() => navigate(-1)}
            size={25}
            className="text-orange-500 cursor-pointer"
          />
          <h1 className="text-orange-500 font-bold text-2xl">
            Forgot Password
          </h1>
        </div>

        {/* Step 1: Email */}
        {step === 1 && (
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div>
              <label className="block font-medium mb-1 text-gray-700">
                Enter your registered email
              </label>
              <div className="flex items-center border rounded-lg p-2">
                <FiMail className="text-gray-500 mr-2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@gmail.com"
                  className="w-full outline-none bg-transparent"
                />
              </div>
              {errorMsg && (
                <p className="text-red-500 text-sm mt-1">{errorMsg}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-2 rounded-lg font-semibold transition ${
                isLoading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600 text-white"
              }`}
            >
              {isLoading ? "Sending..." : "Send OTP"}
            </button>
          </form>
        )}

        {/* Step 2: OTP */}
        {step === 2 && (
          <form onSubmit={handleOtpSubmit} className="space-y-4">
            <div>
              <label className="block font-medium mb-1 text-gray-700">
                Enter the OTP sent to your email
              </label>
              <div className="flex items-center border rounded-lg p-2">
                <RiKey2Line className="text-gray-500 mr-2" />
                <input
                  type="text"
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  className="w-full outline-none bg-transparent"
                />
              </div>
              {errorMsg && (
                <p className="text-red-500 text-sm mt-1">{errorMsg}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-2 rounded-lg font-semibold transition ${
                isLoading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600 text-white"
              }`}
            >
              {isLoading ? "Verifying..." : "Verify OTP"}
            </button>
          </form>
        )}

        {/* Step 3: Reset Password */}
        {step === 3 && (
          <form onSubmit={handlePasswordReset} className="space-y-4">
            {/* New Password */}
            <div>
              <label className="block font-medium mb-1 text-gray-700">
                New Password
              </label>
              <div className="flex items-center border rounded-lg p-2">
                <FiLock className="text-gray-500 mr-2" />
                <input
                  type={showNewPassword ? "text" : "password"}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full outline-none bg-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="text-gray-500 hover:text-orange-500"
                >
                  {showNewPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block font-medium mb-1 text-gray-700">
                Confirm Password
              </label>
              <div className="flex items-center border rounded-lg p-2">
                <FiLock className="text-gray-500 mr-2" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className="w-full outline-none bg-transparent"
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="text-gray-500 hover:text-orange-500"
                >
                  {showConfirmPassword ? (
                    <FiEyeOff size={20} />
                  ) : (
                    <FiEye size={20} />
                  )}
                </button>
              </div>
              {errorMsg && (
                <p className="text-red-500 text-sm mt-1">{errorMsg}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-2 rounded-lg font-semibold transition ${
                isLoading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600 text-white"
              }`}
            >
              {isLoading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}

        {/* Step Indicator */}
        <div className="flex justify-center mt-6 gap-2">
          {[1, 2, 3].map((num) => (
            <div
              key={num}
              className={`w-3 h-3 rounded-full ${
                step === num ? "bg-orange-500" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
