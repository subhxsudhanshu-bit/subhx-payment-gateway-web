"use client";

import { useEffect, useState } from "react";
import WalletPopup from "@/components/WalletPopup";
import PayPopup from "@/components/PayPopup";
import ProceedPopup from "@/components/Proceed";
import OtpPopup from "@/components/OtpPopup";
import KycVerification from "@/components/KycVerification";
import AdharVerification from "@/components/AdharVerification";
import PanVerification from "@/components/PanVerification";
import VideoVerification from "@/components/VideoVerification";
import RecordingPop from "@/components/RecordingPop";
import DeatailsPop from "@/components/DetailsPop";
import ProgressPop from "@/components/ProgressPop";
import VerificationComplete from "@/components/VerificationComplete";
import RechargePopup from "@/components/RechargePop";
import RechargeWallet from "@/components/RechargeWallet";
import PaymentSucessfulll from "@/components/PaymentSucessfull";
import MethodPop from "@/components/MethodPop";
import LoginForm from "@/components/LoginForm";
import RegisterForm from "@/components/RegisterForm";
import { toast } from "sonner"; // Add toast for error handling
import { getAPI } from "@/lib/api";
import { API_END_POINTS } from "@/lib/config";

export enum ModalType {
  WALLET_POPUP = " WALLET_POPUP",
  LOGIN_POPUP = "LOGIN_POPUP",
  REGISTER_POPUP = " REGISTER_POPUP",
  OTP_POPUP = "OTP_POPUP",
  PAY_POPUP = "PAY_POPUP",
  PROCEED_POPUP = "PROCEED_POPUP",
  KYC_VERIFICATION = "KYC_VERIFICATION",
  ADHAR_VERIFICATION = " ADHAR_VERIFICATION",
  PAN_VERIFICATION = " PAN_VERIFICATION",
  VIDEO_VERIFICATION = "VIDEO_VERIFICATION",
  RECORDING_POPUP = "RECORDING_POPUP",
  DETAILS_POPUP = "  DETAILS_POPUP",
  VERIFICATIONCOMPLETE_POPUP = "  VERIFICATIONCOMPLETE_POPUP",
  PROGRESS_POPUP = "  PROGRESS_POPUP",
  RECHARGE_POPUP = "RECHARGE_POPUP",
  RECHARGE_WALLET = "RECHARGE_WALLET",
  METHOD_POPUP = "METHOD_POPUP",
  PAYMENTSUCESSFULL_POPUP = "PAYMENTSUCESSFULL_POPUP",
}

// Add interface for user data
interface UserData {
  id: number;
  name: string;
  email: string;
  phone: string;
  wallet_balance?: number;
  is_kyc_verified?: boolean;
  // Add other fields as per your API response
}

export default function Page() {
  const [activeModal, setActiveModal] = useState<ModalType>(ModalType.WALLET_POPUP);
  const [breadCrumHistory, setBreadCrumHistory] = useState<ModalType[]>([]);
  const [isKycDone, setIsKycDone] = useState(false);
  const [paymentData, setPaymentData] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [walletBalanceGlobal, setWalletBalanceGlobal] = useState<any>({});
  const [paymentDataGlobal, setPaymentDataGlobal] = useState<any>(null);

  // Function to extract token from URL
  const getTokenFromURL = () => {
    if (typeof window === 'undefined') return null;

    const urlParams = new URLSearchParams(window.location.search);
    const tokenFromURL = urlParams.get('token');
    return tokenFromURL;
  };

  // Function to fetch user data using token
  const fetchUserDataWithToken = async (token: string) => {
    try {
      setLoading(true);
      const res = await getAPI(`${API_END_POINTS.GET_LINK_DATA_BY_TOKEN}/${token}`, { token });
      if (res?.status == true && res?.data) {
        setPaymentData(res.data);
      } else {
        toast.error(res?.data?.message || res?.message || "Failed to verify token");
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
      toast.error("Failed to verify token");
    } finally {
      setLoading(false);
    }
  };

  // Function to check existing token in localStorage
  const checkExistingToken = () => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setActiveModal(ModalType.PAY_POPUP);
      return true;
    }
    return false;
  };

  useEffect(() => {
    const initializeApp = async () => {
      const hasExistingToken = checkExistingToken();
      if (hasExistingToken) {
        setLoading(false);
        return;
      }
      const tokenFromURL = getTokenFromURL();
      if (tokenFromURL) {
        setToken(tokenFromURL);
        await fetchUserDataWithToken(tokenFromURL);
      } else {
        toast.error("No token found in URL");
        setLoading(false);
        setError(true)
      }
    };

    initializeApp();
  }, []);

  // Show loading state
  if (loading) {
    return (
      <main
        className="relative flex min-h-screen items-center justify-center bg-cover bg-center px-4"
        style={{ backgroundImage: "url('/BackgroundImg.svg')" }}
      >
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-white text-lg">Loading your account...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main
        className="relative flex min-h-screen items-center justify-center bg-cover bg-center px-4"
        style={{ backgroundImage: "url('/BackgroundImg.svg')" }}
      >
        <div className="flex flex-col items-center justify-center gap-4">
          <p className="text-red-500 text-lg">We don't get any token in URL Please check again</p>
        </div>
      </main>
    );
  }

  return (
    <main
      className="relative flex min-h-screen items-center justify-center bg-cover bg-center px-4"
      style={{ backgroundImage: "url('/BackgroundImg.svg')" }}
    >
      {/* Pay  */}

      {activeModal === ModalType.WALLET_POPUP && (
        <WalletPopup
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
          paymentData={paymentData}
        />
      )}

      {activeModal === ModalType.LOGIN_POPUP && (
        <LoginForm
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
        />
      )}

      {activeModal === ModalType.REGISTER_POPUP && (
        <RegisterForm
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
        />
      )}

      {activeModal === ModalType.OTP_POPUP && (
        <OtpPopup
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
        />
      )}

      {activeModal === ModalType.PAY_POPUP && (
        <PayPopup
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
          isKycDone={isKycDone}
          paymentData={paymentData}
          setWalletBalanceGlobal={setWalletBalanceGlobal}
          setPaymentDataGlobal={setPaymentDataGlobal}
        />
      )}

      {activeModal === ModalType.PROCEED_POPUP && (
        <ProceedPopup
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
          paymentData={paymentData}
          walletBalance={walletBalanceGlobal}
        />
      )}

      {activeModal === ModalType.KYC_VERIFICATION && (
        <KycVerification
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
        />
      )}

      {activeModal === ModalType.ADHAR_VERIFICATION && (
        <AdharVerification
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
        />
      )}
      {activeModal === ModalType.PAN_VERIFICATION && (
        <PanVerification
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
        />
      )}
      {activeModal === ModalType.VIDEO_VERIFICATION && (
        <VideoVerification
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
        />
      )}
      {activeModal === ModalType.RECORDING_POPUP && (
        <RecordingPop
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
        />
      )}
      {activeModal === ModalType.DETAILS_POPUP && (
        <DeatailsPop
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
        />
      )}

      {activeModal === ModalType.VERIFICATIONCOMPLETE_POPUP && (
        <VerificationComplete
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
          setIsKycDone={setIsKycDone}
        />
      )}

      {activeModal === ModalType.PROGRESS_POPUP && (
        <ProgressPop
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
        />
      )}

      {activeModal === ModalType.RECHARGE_POPUP && (
        <RechargePopup
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
        />
      )}

      {activeModal === ModalType.RECHARGE_WALLET && (
        <RechargeWallet
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
        />
      )}

      {activeModal === ModalType.METHOD_POPUP && (
        <MethodPop
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
        />
      )}

      {activeModal === ModalType.PAYMENTSUCESSFULL_POPUP && (
        <PaymentSucessfulll
          setActiveModal={setActiveModal}
          breadCrumHistory={breadCrumHistory}
          setBreadCrumHistory={setBreadCrumHistory}
        />
      )}
    </main>
  );
}
