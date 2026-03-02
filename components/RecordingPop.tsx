"use client";

import { ModalType } from "@/app/page";
import Image from "next/image";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

type Props = {
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  breadCrumHistory: ModalType[];
  setBreadCrumHistory: Dispatch<SetStateAction<ModalType[]>>;
};

function RecordingPop({
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
}: Props) {
  const [seconds, setSeconds] = useState(12);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : prev));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleSubmit = () => {
    setActiveModal(ModalType.DETAILS_POPUP);
    setBreadCrumHistory([...breadCrumHistory, ModalType.RECORDING_POPUP]);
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

      <div className="flex flex-col items-center justify-center">
        <img src="/Recording-img.svg" alt="Recording-img" />

        {/*  TIMER (ADDED) */}
        <div className="mt-3 mb-4  gap-2 flex  items-center">
          <div className="h-[20px] relative flex justify-center w-[20px] items-center rounded-full border border-[#f56465]">
            <span className="h-[12px]  w-[12px] rounded-full bg-[#f56465]" />
          </div>

          <span className="text-[16px] font-semibold text-[#f7f7f7] flex items-center">
            {formatTime(seconds)}
          </span>
        </div>

        <p className="text-[16px] font-semibold text-[#fec66d]">
          Please read while recording:
        </p>
        <p className="text-[18px] mt-2 font-normal text-[#f7f7f7]/50">
          My name is John Cruise. I am registering
        </p>
        <p className="text-[18px] font-normal text-[#f7f7f7]/50">
          on CoinsPe.com on 12 December, 2024, and
        </p>
        <p className="text-[18px] font-normal text-[#f7f7f7]/50">
          my code is ABHGD25.
        </p>
      </div>

      {/* Footer */}
      <div className="pt-10 pb-5 flex justify-center">
        <button
          onClick={handleSubmit}
          className="w-full text-[#0d1011] max-w-[386px] rounded-[5px] py-3 bg-[#fec66d] text-[18px] font-semibold"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default RecordingPop;
