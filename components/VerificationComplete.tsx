"use client";

import { ModalType } from "@/app/page";
import Image from "next/image";
import { Dispatch, SetStateAction, useState } from "react";

type Props = {
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  breadCrumHistory: ModalType[];
  setBreadCrumHistory: Dispatch<SetStateAction<ModalType[]>>;
  setIsKycDone: Dispatch<SetStateAction<boolean>>;
};

function VerificationComplete({
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
  setIsKycDone,
}: Props) {
  const handleSubmit = () => {
    setIsKycDone(true);
    setActiveModal(ModalType.RECHARGE_POPUP);
    setBreadCrumHistory([
      ...breadCrumHistory,
      ModalType.VERIFICATIONCOMPLETE_POPUP,
    ]);
  };
  return (
    <div className="w-full max-w-[450px] rounded-[10px] bg-[#0D1011] px-6 pt-5 pb-6 text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
      {/* Header */}
      <div className="relative mb-8 flex items-center justify-center">
        <Image
          src="/coinspeLogo.svg"
          alt="Coinspe Logo"
          width={85}
          height={18}
        />
      </div>
      <div className="flex flex-col justify-center gap-2 py-16">
        <div className="flex justify-center pt-10">
          <Image
            src="/VerificationComplete.svg"
            alt="VerificationComplete-img"
            width={100}
            height={100}
          />
        </div>
        <div>
          <p className="mt-5 text-center text-[24px] leading-[32px] text-[#f7f7f7]">
            KYC Verification Complete
          </p>
          <p className="text-[14px] pt-4 text-center text-[#f7f7f7]/50">
            Your KYC documents have been successfully <br /> submitted and your
            OTP verification is complete. <br /> Now you can transfer upto
            ₹50,000
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-16 pb-5">
        <button
          onClick={handleSubmit}
          className="w-full rounded-[5px] bg-[#fec66d] py-[16px] text-[18px] font-semibold text-[#0D1011]"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default VerificationComplete;
