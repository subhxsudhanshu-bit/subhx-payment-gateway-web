"use client";

import { ModalType } from "@/app/page";
import Image from "next/image";
import { Dispatch, SetStateAction, useState } from "react";
import { toast } from "sonner";
import { postAPI } from "@/lib/api";
import { API_END_POINTS } from "@/lib/config";

type Props = {
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  breadCrumHistory: ModalType[];
  setBreadCrumHistory: Dispatch<SetStateAction<ModalType[]>>;
};

export default function LoginForm({
  setActiveModal,
  setBreadCrumHistory,
  breadCrumHistory,
}: Props) {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ emailOrPhone?: string; password?: string }>({});

  // Validate email format
  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validate phone number format (Indian format: 10 digits starting with 6-9)
  const isValidPhone = (phone: string) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone.replace(/\D/g, '')); // Remove non-digits before checking
  };

  const validateForm = () => {
    const newErrors: { emailOrPhone?: string; password?: string } = {};

    if (!emailOrPhone.trim()) {
      newErrors.emailOrPhone = "Email or phone is required";
    } else {
      // Check if input is email or phone
      const cleanInput = emailOrPhone.trim();

      // If it contains @, validate as email
      if (cleanInput.includes('@')) {
        if (!isValidEmail(cleanInput)) {
          newErrors.emailOrPhone = "Please enter a valid email address";
        }
      } else {
        // Validate as phone number
        const phoneNumber = cleanInput.replace(/\D/g, ''); // Remove non-digits
        if (!isValidPhone(phoneNumber)) {
          newErrors.emailOrPhone = "Please enter a valid 10-digit phone number or email address";
        }
      }
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Determine if input is email or phone
      const cleanInput = emailOrPhone.trim();
      let payload;

      if (cleanInput.includes('@')) {
        // It's an email
        payload = {
          email: cleanInput,
          password: password,
        };
      } else {
        // It's a phone number - remove any non-digits
        const phoneNumber = cleanInput.replace(/\D/g, '');
        payload = {
          phone: phoneNumber,
          password: password,
        };
      }

      const response: any = await postAPI(API_END_POINTS.LOGIN, payload);

      if (response?.success || response?.status) {
        // Store temp_token in localStorage for OTP verification
        if (response.data?.temp_token) {
          localStorage.setItem("temp_token", response.data.temp_token);

          // Store based on what was used for login
          if (cleanInput.includes('@')) {
            localStorage.setItem("login_email", cleanInput);
            localStorage.removeItem("register_phone"); // Clean up if exists
          } else {
            const phoneNumber = cleanInput.replace(/\D/g, '');
            localStorage.setItem("register_phone", phoneNumber);
            localStorage.removeItem("login_email"); // Clean up if exists
          }
        }

        toast.success(response.message || "OTP sent successfully!");

        setActiveModal(ModalType.OTP_POPUP);
        setBreadCrumHistory([...breadCrumHistory, ModalType.LOGIN_POPUP]);
      } else {
        toast.error(response?.message || "Login failed. Please try again.");
      }
    } catch (error: any) {
      console.error("Login error:", error);
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Login failed. Please try again.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleBackBreadCrum = () => {
    const lastModalPopup = breadCrumHistory.pop()!;
    setActiveModal(lastModalPopup);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="w-full max-w-[450px] rounded-[10px] bg-[#0D1011] p-6 text-white">
        {/* Header */}
        <div className="mb-5">
          {/* Top row: back + logo */}
          <div className="relative flex items-center">
            {/* Back arrow (left) */}
            <button
              onClick={handleBackBreadCrum}
              className="absolute left-0 flex items-center justify-center"
              disabled={loading}
            >
              <Image
                src="/BackArrow.svg"
                alt="Back Arrow"
                width={10}
                height={15}
              />
            </button>

            {/* Logo (center) */}
            <div className="mx-auto">
              <Image
                src="/coinspeLogo.svg"
                alt="Coinspe Logo"
                width={85}
                height={15.31}
              />
            </div>
          </div>

          {/* Title */}
          <h2 className="mt-8 text-left text-[24px] font-semibold">Login</h2>
        </div>

        {/* Inputs */}
        <div className="mb-4">
          <label className="mb-2 block text-[14px] text-[#838383] font-medium">
            Email / Phone number
          </label>

          <input
            autoComplete="email"
            value={emailOrPhone}
            onChange={(e) => {
              setEmailOrPhone(e.target.value);
              if (errors.emailOrPhone) setErrors({ ...errors, emailOrPhone: undefined });
            }}
            className={`w-full rounded-[5px] border ${errors.emailOrPhone ? "border-red-500" : "border-[#333536]"
              } bg-transparent text-white p-5 outline-none
              focus:border-[#333536] focus:ring-0
              autofill:bg-transparent autofill:text-white`}
            placeholder="Enter email or phone number"
            disabled={loading}
          />
          {errors.emailOrPhone && (
            <p className="mt-1 text-[12px] text-red-500">{errors.emailOrPhone}</p>
          )}
        </div>

        <div className="mb-4">
          <label className="mb-2 block text-[14px] text-[#838383] font-medium">
            Password
          </label>

          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors({ ...errors, password: undefined });
            }}
            className={`w-full rounded-[5px] border ${errors.password ? "border-red-500" : "border-[#333536]"
              } bg-transparent text-white p-5 outline-none
              focus:border-[#333536] focus:ring-0
              autofill:bg-transparent autofill:text-white`}
            placeholder=""
            disabled={loading}
          />
          {errors.password && (
            <p className="mt-1 text-[12px] text-red-500">{errors.password}</p>
          )}
        </div>

        {/* <p className="mb-4 text-[12px] text-[#f7f7f7]/50 cursor-pointer font-medium">
          Forgot Password?
        </p> */}

        {/* Button */}
        <div className="pt-[150px]">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`w-full rounded-[5px] py-4 text-[16px] font-semibold text-[#0D1011] ${loading
              ? "bg-[#fec66d]/50 cursor-not-allowed"
              : "bg-[#fec66d] cursor-pointer"
              }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-[#0D1011] border-t-transparent rounded-full animate-spin"></div>
                Logging in...
              </span>
            ) : (
              "Login"
            )}
          </button>

          {/* Footer text */}
          <p className="mt-4 pb-[10px] text-left text-[12px] font-medium">
            Don't have an account?{" "}
            <span
              onClick={() => !loading && setActiveModal(ModalType.REGISTER_POPUP)}
              className={`${loading ? "cursor-not-allowed opacity-50" : "cursor-pointer"} text-[#fec66d]`}
            >
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}