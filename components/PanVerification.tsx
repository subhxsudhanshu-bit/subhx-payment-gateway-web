"use client";

import { ModalType } from "@/app/page";
import Image from "next/image";
import { Dispatch, SetStateAction, useState } from "react";

type Props = {
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  breadCrumHistory: ModalType[];
  setBreadCrumHistory: Dispatch<SetStateAction<ModalType[]>>;
};

function PanVerification({
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
}: Props) {
  const [pan, setPan] = useState("");

  const handlePanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase();
    // PAN format: 5 letters + 4 digits + 1 letter (basic control)
    if (/^[A-Z0-9]*$/.test(value) && value.length <= 10) {
      setPan(value);
    }
  };

  const handleSubmit = () => {
    setActiveModal(ModalType.VIDEO_VERIFICATION);
    setBreadCrumHistory([...breadCrumHistory, ModalType.PAN_VERIFICATION]);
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
        PAN Verification
      </h1>
      <p className="mt-2 max-w-[358px] font-normal text-left text-[14px] leading-[20px] text-[#838383]">
        Ensure it is accurate for compliance and identity confirmation.
      </p>

      {/* PAN Input */}
      <div className="mt-8">
        <label className="mb-3 block text-[16px] font-semibold text-[#f7f7f7]/80">
          Permanent Number (PAN)
        </label>

        <input
          type="text"
          value={pan}
          onChange={handlePanChange}
          placeholder="ABCDE1234F"
          className="w-full rounded-[5px] font-medium bg-[#1f2223] px-4 py-5 text-[16px] uppercase tracking-wider text-white  outline-none"
        />

        <p className="mt-3 text-[12px] font-normal text-[#838383]">
          You will be redirected to our KYC Partner. 100% Secure.
        </p>
      </div>

      {/* Footer */}

      <div className="pt-50 pb-5">
        <div className="flex  pb-7 flex-col font-normal text-left gap-2 text-[12px] text-[#838383]">
          <span>POWERED BY</span>
          <Image
            src="/Digital-Locker.svg"
            alt="DigiLocker"
            width={99}
            height={24}
          />
        </div>
        <button
          onClick={handleSubmit}
          disabled={pan.length !== 10}
          className={`w-full rounded-[5px] py-3 text-[18px] font-semibold ${
            pan.length === 10
              ? "bg-[#fec66d] text-[#0D1011]"
              : "bg-[#fec66d]/40 text-[#0D1011]/60 cursor-not-allowed"
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default PanVerification;
