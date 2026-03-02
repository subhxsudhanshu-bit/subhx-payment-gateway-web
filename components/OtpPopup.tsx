"use client";

import { ModalType } from "@/app/page";
import Image from "next/image";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { postAPI } from "@/lib/api";
import { API_END_POINTS } from "@/lib/config";

type Props = {
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  breadCrumHistory: ModalType[];
  setBreadCrumHistory: Dispatch<SetStateAction<ModalType[]>>;
};

export default function OtpPopup({
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
}: Props) {
  const OTP_LENGTH = 6;

  const [phoneOtp, setPhoneOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [emailOtp, setEmailOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [timer, setTimer] = useState(120);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  const phoneOtpInputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const emailOtpInputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Get stored data
  const tempToken = localStorage.getItem("temp_token");
  const email = localStorage.getItem("login_email") || localStorage.getItem("register_email");
  const phone = localStorage.getItem("register_phone");

  /* ---------- SAFE REF SETTERS (BUILD FIX) ---------- */
  const setPhoneOtpRef = (index: number) => (el: HTMLInputElement | null) => {
    phoneOtpInputsRef.current[index] = el;
  };

  const setEmailOtpRef = (index: number) => (el: HTMLInputElement | null) => {
    emailOtpInputsRef.current[index] = el;
  };

  /* ---------------- TIMER ---------------- */
  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => {
      setTimer((t) => t - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const formatTime = (t: number) => `00:${t.toString().padStart(2, "0")}`;

  /* ---------------- OTP VERIFICATION ---------------- */
  useEffect(() => {
    if (
      phoneOtp.length === emailOtp.length &&
      !phoneOtp.includes("") &&
      !emailOtp.includes("")
    ) {
      handleVerifyOtp();
    }
  }, [phoneOtp, emailOtp]);

  const handleVerifyOtp = async () => {
    const phoneOtpString = phoneOtp.join("");
    const emailOtpString = emailOtp.join("");

    if (phoneOtpString.length !== OTP_LENGTH || emailOtpString.length !== OTP_LENGTH) {
      return;
    }

    if (!tempToken) {
      toast.error("Session expired. Please login again.");
      setActiveModal(ModalType.LOGIN_POPUP);
      return;
    }

    setLoading(true);

    try {
      const payload = {
        email_otp: emailOtpString,
        phone_otp: phoneOtpString,
        temp_token: tempToken,
      };

      // Add device headers
      const headers = {
        "Latitude": "0.0",
        "Longitude": "0.0",
        "IP-Address": "0.0.0.0",
        "BrowserName": navigator.userAgent,
        "BrowserVersion": "1.0",
        "OsName": navigator.platform,
        "OsVersion": "1.0",
        "Device": "web",
        "City": "",
        "RegionName": "",
        "Country": "",
        "CountryCode": "",
      };

      const response: any = await postAPI(
        API_END_POINTS.LOGIN_OTP_VERIFICATION,
        payload
      );

      if (response?.success || response?.status) {
        // Store access token
        if (response.data?.access_token || response.access_token) {
          const accessToken = response.data?.access_token || response.access_token;
          localStorage.setItem("token", accessToken);
          localStorage.setItem("access_token", accessToken);

          // Clear temp data
          localStorage.removeItem("temp_token");
          localStorage.removeItem("login_email");
          localStorage.removeItem("register_email");
          localStorage.removeItem("register_phone");
        }

        toast.success(response.message || "Login successful!");

        // Navigate to PAY_POPUP
        setActiveModal(ModalType.PAY_POPUP);
      } else {
        toast.error(response?.message || "Invalid OTP. Please try again.");
        // Clear OTPs on error
        setPhoneOtp(Array(OTP_LENGTH).fill(""));
        setEmailOtp(Array(OTP_LENGTH).fill(""));
        phoneOtpInputsRef.current[0]?.focus();
      }
    } catch (error: any) {
      console.error("OTP verification error:", error);
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "OTP verification failed. Please try again.";
      toast.error(errorMessage);

      // Clear OTPs on error
      setPhoneOtp(Array(OTP_LENGTH).fill(""));
      setEmailOtp(Array(OTP_LENGTH).fill(""));
      phoneOtpInputsRef.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- RESEND OTP ---------------- */
  const handleResendOtp = async () => {
    if (!tempToken) {
      toast.error("Session expired. Please login again.");
      setActiveModal(ModalType.LOGIN_POPUP);
      return;
    }

    if (timer > 0) {
      toast.error(`Please wait ${formatTime(timer)} before resending`);
      return;
    }

    setResendLoading(true);

    try {
      const payload = {
        temp_token: tempToken,
      };

      const response: any = await postAPI(API_END_POINTS.RESEND_OTP, payload);

      if (response?.success || response?.status) {
        toast.success(response.message || "OTP sent successfully!");
        setTimer(120);
        setPhoneOtp(Array(OTP_LENGTH).fill(""));
        setEmailOtp(Array(OTP_LENGTH).fill(""));
        phoneOtpInputsRef.current[0]?.focus();
      } else {
        toast.error(response?.message || "Failed to resend OTP");
      }
    } catch (error: any) {
      console.error("Resend OTP error:", error);
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to resend OTP. Please try again.";
      toast.error(errorMessage);
    } finally {
      setResendLoading(false);
    }
  };

  /* ---------------- OTP LOGIC ---------------- */
  const handleChange = (value: string, index: number, type: "phone" | "email") => {
    if (!/^[0-9]?$/.test(value)) return;

    const setter = type === "phone" ? setPhoneOtp : setEmailOtp;
    const current = type === "phone" ? phoneOtp : emailOtp;
    const ref = type === "phone" ? phoneOtpInputsRef : emailOtpInputsRef;

    const updated = [...current];
    updated[index] = value;
    setter(updated);

    if (value && index < OTP_LENGTH - 1) {
      ref.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
    type: "phone" | "email"
  ) => {
    if (e.key !== "Backspace") return;

    const currentArray = type === "phone" ? phoneOtp : emailOtp;
    const currentRef = type === "phone" ? phoneOtpInputsRef : emailOtpInputsRef;

    if (!currentArray[index] && index > 0) {
      currentRef.current[index - 1]?.focus();
    }
  };

  const isPhoneOtpComplete = phoneOtp.every((d) => d !== "");
  const isEmailOtpComplete = emailOtp.every((d) => d !== "");

  const handleBackBreadCrum = () => {
    const lastModalPopup = breadCrumHistory.pop()!;
    setActiveModal(lastModalPopup);
  };

  // Format phone number for display
  const formatPhoneNumber = (phone: string | null) => {
    if (!phone) return "your phone";
    if (phone.length >= 10) {
      return `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;
    }
    return phone;
  };

  // Format email for display
  const formatEmail = (email: string | null) => {
    if (!email) return "your email";
    return email;
  };

  return (
    <div className="w-full max-w-[450px] rounded-[12px] bg-[#0D1011] px-6 pt-5 text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
      {/* Header */}
      <div className="mb-5">
        <div className="relative flex items-center mb-5">
          <button className="absolute left-0" onClick={handleBackBreadCrum} disabled={loading}>
            <Image src="/BackArrow.svg" alt="Back" width={10} height={15} />
          </button>

          <div className="mx-auto">
            <Image
              src="/coinspeLogo.svg"
              alt="Coinspe Logo"
              width={85}
              height={15}
            />
          </div>
        </div>
      </div>

      {/* Title */}
      <h2 className="text-[22px] font-medium leading-[28px] pt-3">
        We just texted you, what's the <br /> code?
      </h2>

      <p className="mt-2 text-[14px] text-[#838383] font-normal relative top-[10px]">
        6-digit code sent to <span className="text-white">Your Phone</span>
      </p>

      {/* PHONE OTP */}
      <div className="mt-5 flex justify-center gap-[8px]">
        {phoneOtp.map((digit, index) => (
          <input
            key={index}
            ref={setPhoneOtpRef(index)}
            value={digit}
            onChange={(e) => handleChange(e.target.value, index, "phone")}
            onKeyDown={(e) => handleBackspace(e, index, "phone")}
            maxLength={1}
            disabled={loading}
            className={`h-[54px] w-[65px] rounded-[8px] border bg-transparent text-center text-[20px] font-semibold outline-none transition
              ${digit
                ? "border-[#27C499] text-[#27C499]"
                : "border-[#333536] text-white"
              }
              ${loading ? "opacity-50 cursor-not-allowed" : ""}
            `}
          />
        ))}
      </div>

      {isPhoneOtpComplete && !loading && (
        <div className="mt-2 flex items-center gap-2 text-[12px] text-[#27C499] justify-center">
          <span className="h-2 w-2 rounded-full bg-[#27C499]" />
          Correct OTP
        </div>
      )}

      <div className="mt-3 flex justify-between text-[12px] text-[#838383]">
        <span>Resend code in {formatTime(timer)}</span>
        <button
          onClick={handleResendOtp}
          disabled={timer !== 0 || resendLoading || loading}
          className={`font-semibold ${timer === 0 && !resendLoading && !loading ? "text-white" : "text-[#747474]"
            }`}
        >
          {resendLoading ? "Sending..." : "Resend Code"}
        </button>
      </div>

      {/* EMAIL OTP */}
      <div className="mt-8 pb-[200px]">
        <p className="mb-2 text-[14px] font-normal text-[#838383]">
          6-digit code sent to{" "}
          <span className="text-white"> Your Email </span>
        </p>

        <div className="mt-5 flex justify-center gap-[8px]">
          {emailOtp.map((digit, index) => (
            <input
              key={index}
              ref={setEmailOtpRef(index)}
              value={digit}
              onChange={(e) => handleChange(e.target.value, index, "email")}
              onKeyDown={(e) => handleBackspace(e, index, "email")}
              maxLength={1}
              disabled={loading}
              className={`h-[54px] w-[65px] rounded-[8px] border bg-transparent text-center text-[20px] font-semibold outline-none transition
                ${digit
                  ? "border-[#27C499] text-[#27C499]"
                  : "border-[#333536] text-white"
                }
                ${loading ? "opacity-50 cursor-not-allowed" : ""}
              `}
            />
          ))}
        </div>

        {isEmailOtpComplete && !loading && (
          <div className="mt-2 flex items-center gap-2 text-[12px] text-[#27C499] justify-center">
            <span className="h-2 w-2 rounded-full bg-[#27C499]" />
            Correct OTP
          </div>
        )}

        <div className="mt-3 flex justify-between text-[12px] text-[#838383]">
          <span>Resend code in {formatTime(timer)}</span>
          <button
            onClick={handleResendOtp}
            disabled={timer !== 0 || resendLoading || loading}
            className={`font-semibold ${timer === 0 && !resendLoading && !loading ? "text-white" : "text-[#747474]"
              }`}
          >
            {resendLoading ? "Sending..." : "Resend Code"}
          </button>
        </div>

        {loading && (
          <div className="mt-4 text-center text-[14px] text-[#838383]">
            Verifying OTP...
          </div>
        )}
      </div>
    </div>
  );
}