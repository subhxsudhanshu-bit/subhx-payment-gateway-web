"use client";

import { ModalType } from "@/app/page";
import Image from "next/image";
import { Dispatch, SetStateAction, useState } from "react";

type Props = {
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  breadCrumHistory: ModalType[];
  setBreadCrumHistory: Dispatch<SetStateAction<ModalType[]>>;
};

function DeatailsPop({
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
}: Props) {
  const [employment, setEmployment] = useState("Employed");
  const [industry, setIndustry] = useState("");
  const [income, setIncome] = useState("");

  const [openEmployment, setOpenEmployment] = useState(false);
  const [openIndustry, setOpenIndustry] = useState(false);
  const [openIncome, setOpenIncome] = useState(false);

  const employmentOptions = [
    "Employed",
    "Self-employed",
    "Student",
    "Unemployed",
  ];
  const industryOptions = ["IT", "Finance", "Healthcare", "Education", "Other"];
  const incomeOptions = [
    "Below ₹5 Lakhs",
    "₹5 – ₹10 Lakhs",
    "₹10 – ₹25 Lakhs",
    "Above ₹25 Lakhs",
  ];

  const handleSubmit = () => {
    setActiveModal(ModalType.PROGRESS_POPUP);
    setBreadCrumHistory([...breadCrumHistory, ModalType.DETAILS_POPUP]);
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
      <h1 className="mb-5 text-left text-[22px] font-semibold text-[#fec66d]">
        Additional details
      </h1>

      {/* Employment Status */}
      <div className="mb-6 relative">
        <label className="mb-2 block  font-medium text-[12px] text-[#838383]">
          Employment Status
        </label>

        <div
          onClick={() => setOpenEmployment(!openEmployment)}
          className="flex cursor-pointer items-center justify-between rounded-[5px] border border-[#333536] bg-[#151819] px-4 py-4"
        >
          <span className="text-[16px] text-white">{employment}</span>
          <Image src="/ArrowDown.svg" alt="dropdown" width={14} height={14} />
        </div>

        {openEmployment && (
          <div className="absolute z-10 mt-2 w-full rounded-[8px] rounded-[5px] border border-[#333536] bg-[#151819]">
            {employmentOptions.map((item) => (
              <div
                key={item}
                onClick={() => {
                  setEmployment(item);
                  setOpenEmployment(false);
                }}
                className="cursor-pointer px-4 py-3 text-[14px] hover:bg-[#1c1f20]"
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Industry of work */}
      <div className="mb-6 relative">
        <label className="mb-2 block font-medium text-[12px] text-[#838383]">
          Industry of work
        </label>

        <div
          onClick={() => setOpenIndustry(!openIndustry)}
          className="flex cursor-pointer items-center justify-between rounded-[5px] border border-[#333536] bg-[#151819] px-4 py-4"
        >
          <span className="text-[16px] text-[#8b8b8b]">
            {industry || "Select"}
          </span>
          <Image src="/ArrowDown.svg" alt="dropdown" width={14} height={14} />
        </div>

        {openIndustry && (
          <div className="absolute z-10 mt-2 w-full rounded-[8px] border border-[#ffffff]/10 bg-[#151819]">
            {industryOptions.map((item) => (
              <div
                key={item}
                onClick={() => {
                  setIndustry(item);
                  setOpenIndustry(false);
                }}
                className="cursor-pointer px-4 py-3 text-[14px] hover:bg-[#1c1f20]"
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Annual Income */}
      <div className="mb-10 relative">
        <label className="mb-2 font-medium block text-[12px] text-[#838383]">
          Annual Income
        </label>

        <div
          onClick={() => setOpenIncome(!openIncome)}
          className="flex cursor-pointer items-center justify-between rounded-[5px] border border-[#333536] bg-[#131617] px-4 py-4"
        >
          <span className="text-[16px] text-[#8b8b8b]">
            {income || "Select"}
          </span>
          <Image src="/ArrowDown.svg" alt="dropdown" width={14} height={14} />
        </div>

        {openIncome && (
          <div className="absolute z-10 mt-2 w-full rounded-[8px] border border-[#ffffff]/10 bg-[#131617]">
            {incomeOptions.map((item) => (
              <div
                key={item}
                onClick={() => {
                  setIncome(item);
                  setOpenIncome(false);
                }}
                className="cursor-pointer px-4 py-3 text-[14px] hover:bg-[#1c1f20]"
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="pt-24 pb-5 flex justify-center">
        <button
          onClick={handleSubmit}
          className="w-full max-w-[386px] rounded-[5px] bg-[#fec66d] py-3 text-[18px] font-semibold text-[#0D1011]"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default DeatailsPop;
