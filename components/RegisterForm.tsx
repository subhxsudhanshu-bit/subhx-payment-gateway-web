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

export default function RegisterForm({
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
}: Props) {
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    password: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // For the first field (could be email or phone)
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else {
      // Check if it's email or phone
      const isEmail = /\S+@\S+\.\S+/.test(formData.email.trim());
      if (!isEmail) {
        newErrors.email = "Please enter a valid email";
      }
    }

    // For mobile number field
    if (!formData.phone.trim()) {
      newErrors.phone = "Mobile number is required";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Invalid phone number (10 digits required)";
    }

    // For password field
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const handleBackBreadCrum = () => {
    const lastModalPopup = breadCrumHistory.pop()!;
    setActiveModal(lastModalPopup);
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Determine if first field is email or phone
      const isEmail = /\S+@\S+\.\S+/.test(formData.email.trim());

      const payload = {
        name: "User", // Empty name as per requirement
        email: isEmail ? formData.email.trim() : "",
        phone: formData.phone.replace(/\s/g, ""),
        password: formData.password,
        confirm_password: formData.password, // Same as password
        register_type: "individual",
        company_name: "",
        company_address: "",
        referral_code: "",
      };

      // If first field is phone number, use it as phone
      if (!isEmail) {
        payload.phone = formData.email.trim().replace(/\s/g, "");
      }

      const response: any = await postAPI(API_END_POINTS.REGISTER, payload);

      if (response?.success || response?.status) {
        // Store temp_token for OTP verification
        if (response.data?.temp_token) {
          localStorage.setItem("temp_token", response.data.temp_token);
          if (isEmail) {
            localStorage.setItem("register_email", formData.email.trim());
          }
          localStorage.setItem("register_phone", payload.phone);
        }

        toast.success(response.message || "Registration successful! Please verify OTP.");

        setActiveModal(ModalType.OTP_POPUP);
        setBreadCrumHistory([...breadCrumHistory, ModalType.REGISTER_POPUP]);
      } else {
        toast.error(response?.message || "Registration failed. Please try again.");
      }
    } catch (error: any) {
      console.error("Registration error:", error);
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Registration failed. Please try again.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Header */}
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        <div className="w-full max-w-[450px] rounded-[10px] bg-[#0D1011] p-6 text-white">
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
            <h2 className="mt-8 text-left text-[24px] font-semibold">
              Register
            </h2>
          </div>

          {/* Inputs */}
          {/* First Field: Email or Phone */}
          <div className="mb-4">
            <label className="mb-2 block text-[14px] text-[#838383] font-medium">
              Email
            </label>
            <input
              className={`w-full rounded-[5px] border ${errors.email ? "border-red-500" : "border-[#333536]"
                } bg-transparent text-white p-5 outline-none
                focus:border-[#333536] focus:ring-0
                autofill:bg-transparent autofill:text-white`}
              placeholder="Enter email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              disabled={loading}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">{errors.email}</p>
            )}
          </div>

          {/* Second Field: Mobile number */}
          <div className="mb-4">
            <label className="mb-2 block text-[14px] text-[#838383] font-medium">
              Mobile number
            </label>
            <input
              className={`w-full rounded-[5px] border ${errors.phone ? "border-red-500" : "border-[#333536]"
                } bg-transparent text-white p-5 outline-none
                focus:border-[#333536] focus:ring-0
                autofill:bg-transparent autofill:text-white`}
              placeholder="Enter mobile number"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              disabled={loading}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
            )}
          </div>

          {/* Third Field: Password */}
          <div className="mb-4">
            <label className="mb-2 block text-[14px] text-[#838383] font-medium">
              Password
            </label>
            <input
              type="password"
              className={`w-full rounded-[5px] border ${errors.password ? "border-red-500" : "border-[#333536]"
                } bg-transparent text-white p-5 outline-none
                focus:border-[#333536] focus:ring-0
                autofill:bg-transparent autofill:text-white`}
              placeholder="Enter password"
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              disabled={loading}
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">{errors.password}</p>
            )}
          </div>

          {/* Button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`mt-[100px] w-full rounded-[5px] py-4 text-[16px] font-semibold text-[#0D1011]
              ${loading ? "bg-[#fec66d]/50 cursor-not-allowed" : "bg-[#fec66d] cursor-pointer"}`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-[#0D1011] border-t-transparent rounded-full animate-spin"></div>
                Registering...
              </span>
            ) : (
              "Register"
            )}
          </button>

          {/* Footer text */}
          <p className="mt-4 pb-[10px] text-left text-[12px] font-medium">
            Already have an account?{" "}
            <span
              onClick={() => !loading && setActiveModal(ModalType.LOGIN_POPUP)}
              className={`cursor-pointer ${loading ? "text-[#fec66d]/50" : "text-[#fec66d]"}`}
            >
              Log In
            </span>
          </p>
        </div>
      </div>
    </>
  );
}