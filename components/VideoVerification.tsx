"use client";

import { ModalType } from "@/app/page";
import Image from "next/image";
import { Dispatch, SetStateAction, useState } from "react";

type Props = {
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  breadCrumHistory: ModalType[];
  setBreadCrumHistory: Dispatch<SetStateAction<ModalType[]>>;
};

function VideoVerification({
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
}: Props) {
  const handleSubmit = () => {
    setActiveModal(ModalType.RECORDING_POPUP);
    setBreadCrumHistory([...breadCrumHistory, ModalType.VIDEO_VERIFICATION]);
  };

  const handleBackBreadCrum = () => {
    const lastModalPopup = breadCrumHistory.pop()!;
    setActiveModal(lastModalPopup);
  };

  return (
    <div className="w-full max-w-[450px] rounded-[10px] bg-[#0D1011] px-6 pt-5 pb-6 text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
      {/* Header */}
      <div className="relative mb-8 flex items-center justify-center">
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

      {/* Title */}
      <h1 className="text-left text-[22px] font-semibold text-[#fec66d]">
        Video KYC Verification{" "}
      </h1>
      <p className="mt-2 max-w-[358px] font-normal text-left text-[14px] leading-[20px] text-[#838383]">
        Ensure that your identity is not stolen and used ny someone else
      </p>

      <div className="flex flex-col justify-center items-center">
        <Image
          src="/kyc-animation.gif"
          alt="Video KYC"
          width={257}
          height={257}
        />
        <p className="  text-[16px] font-semibold text-[#fec66d]">
          Please read while recording:
        </p>
        <p className="text-[18px] text-[#f7f7f7]/50 mt-2 font-normal">
          My name is John Cruise. I am registering
        </p>
        <p className="text-[18px] text-[#f7f7f7]/50 font-normal">
          on CoinsPe.com on 12 December, 2024, and
        </p>
        <p className="text-[18px] text-[#f7f7f7]/50" font-normal>
          my code is ABHGD25.
        </p>
      </div>

      {/* Footer */}

      <div className="pt-10 pb-5 flex justify-center">
        <button
          onClick={handleSubmit}
          className="w-full max-w-[386px] text-[#0d1011] rounded-[5px]  py-3 bg-[#fec66d] text-[18px] font-semibold 
          "
        >
          Start Recording
        </button>
      </div>
    </div>
  );
}

export default VideoVerification;
