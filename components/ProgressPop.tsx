"use client";

import { ModalType } from "@/app/page";
import Image from "next/image";
import { Dispatch, SetStateAction, useState } from "react";

type Props = {
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  breadCrumHistory: ModalType[];
  setBreadCrumHistory: Dispatch<SetStateAction<ModalType[]>>;
};

function ProgressPop({
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
}: Props) {
  const handleSubmit = () => {
    setActiveModal(ModalType.VERIFICATIONCOMPLETE_POPUP);
    setBreadCrumHistory([...breadCrumHistory, ModalType.PROGRESS_POPUP]);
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
      <div className="flex flex-col justify-center gap-6 py-16">
        <div className="flex justify-center">
          <Image
            src="/ProgessImg.svg"
            alt="Progress-img"
            width={52}
            height={80}
          />
        </div>
        <div>
          <p className="mt-5 text-center font-semibold text-[24px] leading-[32px] text-[#f7f7f7]">
            Basic KYC Review in <br /> Progress
          </p>
          <p className="text-[14px] font-normal pt-4 text-center text-[#f7f7f7]/50">
            You can check your status on profile page.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-24 pb-5 flex justify-center">
        <button
          onClick={handleSubmit}
          className="w-full max-w-[372px] rounded-[5px] bg-[#fec66d] py-4 text-[14px] font-semibold text-[#0D1011]"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default ProgressPop;
