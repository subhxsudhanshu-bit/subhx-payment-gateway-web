"use client";

import { ModalType } from "@/app/page";
import Image from "next/image";
import { Dispatch, SetStateAction } from "react";

type Props = {
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  breadCrumHistory: ModalType[];
  setBreadCrumHistory: Dispatch<SetStateAction<ModalType[]>>;
};

export default function KycVerification({
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
}: Props) {
  const handleSubmit = () => {
    setActiveModal(ModalType.ADHAR_VERIFICATION);
    setBreadCrumHistory([...breadCrumHistory, ModalType.KYC_VERIFICATION]);
  };

  const handleBackBreadCrum = () => {
    const lastModalPopup = breadCrumHistory.pop()!;
    setActiveModal(lastModalPopup);
  };
  return (
    <div className="w-full max-w-[450px] rounded-[10px] bg-[#0D1011] px-6 pt-5 pb-6 text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
      {/* Header */}
      <div className="relative mb-6 flex items-center justify-center">
        <button onClick={handleBackBreadCrum} className="absolute left-0">
          <Image src="/BackArrow.svg" alt="Back" width={10} height={15} />
        </button>

        <Image
          src="/coinspeLogo.svg"
          alt="Coinspe Logo"
          width={90}
          height={18}
        />
      </div>

      {/* KYC Card Illustration */}

      {/* OUTER GLOW BORDER */}
      <div className="flex justify-center py-[30px]">
        <div className="rounded-[58px] border-1 border-[#ffffff]/10 w-[264px] p-6 flex justify-center">
          {/* INNER SHARP BORDER */}
          <div className="rounded-[34px]  border-1 border-[#ffffff]/20 w-[200px] p-6 flex justify-center">
            {/* ACTUAL IMAGE CONTAINER */}

            <img src="/kyc1.svg" alt="KYC" />
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="">
        <p className="text-center text-[22px] font-semibold text-[#fec66d]">
          Get Basic KYC & transfer upto
        </p>

        <p className="mt-1 text-center text-[22px] font-semibold text-[#fec66d]">
          ₹50,000
        </p>

        {/* Description */}
        <p className="mx-auto mt-3 max-w-[300px] text-center font-normal text-[14px] leading-[20px] text-[#ffffff]/50">
          Complete your KYC verification to unlock all features and keep your
          account secure and compliant. All you need is
        </p>
        {/* Bullet Points */}
        <div className="mt-4 mb-7 flex items-center justify-center gap-6 text-[14px] text-white">
          <div className="flex items-center gap-2">
            <span className="h-[5px] w-[5px] rounded-full font-semibold bg-white" />
            Aadhaar Number
          </div>
          <div className="flex items-center gap-2">
            <span className="h-[5px] w-[5px] rounded-full font-semibold bg-white" />
            PAN Number
          </div>
        </div>
      </div>

      {/* Button */}
      <div className="pt-10 pb-5 flex justify-center">
        <button
          onClick={handleSubmit}
          className="w-full max-w-[358px] rounded-[5px] font-semibold bg-[#fec66d] py-[14px] text-[16px] font-semibold text-[#0D1011]"
        >
          Start KYC Verification
        </button>
      </div>
    </div>
  );
}
