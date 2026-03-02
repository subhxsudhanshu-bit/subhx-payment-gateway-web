"use client";

import { ModalType } from "@/app/page";
import Image from "next/image";
import { Dispatch, SetStateAction, useRef, useState } from "react";

type Props = {
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  breadCrumHistory: ModalType[];
  setBreadCrumHistory: Dispatch<SetStateAction<ModalType[]>>;
};

function AdharVerification({
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
}: Props) {
  const [aadhaar, setAadhaar] = useState(["", "", ""]);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  /* BUILD-SAFE REF SETTER */
  const setInputRef = (index: number) => (el: HTMLInputElement | null) => {
    inputRefs.current[index] = el;
  };

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const updated = [...aadhaar];
    updated[index] = value.slice(0, 4);
    setAadhaar(updated);

    // auto move to next input
    if (value.length === 4 && index < aadhaar.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleSubmit = () => {
    setActiveModal(ModalType.PAN_VERIFICATION);
    setBreadCrumHistory([...breadCrumHistory, ModalType.ADHAR_VERIFICATION]);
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
        Aadhaar Verification
      </h1>
      <p className="mt-2 text-left font-normal text-[14px] text-[#838383]">
        Ensure your Aadhaar is linked to your mobile.
      </p>

      {/* Aadhaar Number */}
      <div className="mt-10">
        <p className="mb-4 text-[16px] font-semibold text-[#f7f7f7]/80">
          Aadhaar Number
        </p>

        <div className="flex gap-2">
          {aadhaar.map((value, index) => (
            <div
              key={index}
              className="relative flex h-[60px] w-full items-center justify-center rounded-[5px] bg-[#1f2223] text-center"
            >
              <input
                ref={setInputRef(index)}
                type="text"
                value={value}
                onChange={(e) => handleChange(index, e.target.value)}
                className="z-10 w-full bg-transparent text-center text-[18px] font-semibold tracking-widest text-white outline-none"
              />

              {!value && (
                <span className="absolute text-[22px] tracking-widest text-[#8b8b8b]">
                  ----
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Button */}
      <div className="pt-72 pb-5">
        <button
          onClick={handleSubmit}
          className="w-full rounded-[5px] bg-[#fec66d] py-3 text-[18px] font-semibold text-[#0D1011]"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default AdharVerification;
