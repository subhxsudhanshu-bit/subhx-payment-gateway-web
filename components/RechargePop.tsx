"use client";

import { ModalType } from "@/app/page";
import Image from "next/image";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";

const COINS = [
  { name: "Tether", symbol: "USDT", price: "₹83.45", color: "#26a17b" },
  { name: "Bitcoin", symbol: "BTC", price: "₹38,00,000", color: "#f7931a" },
  { name: "Ethereum", symbol: "ETH", price: "₹2,10,000", color: "#627eea" },
];

type Props = {
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  breadCrumHistory: ModalType[];
  setBreadCrumHistory: Dispatch<SetStateAction<ModalType[]>>;
};

export default function RechargePopup({
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
}: Props) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(COINS[0]);
  const ref = useRef<HTMLDivElement>(null);

  // click outside close
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSubmit = () => {
    setActiveModal(ModalType.RECHARGE_WALLET);
    setBreadCrumHistory([...breadCrumHistory, ModalType.RECORDING_POPUP]);
  };

  const handleBackBreadCrum = () => {
    const lastModalPopup = breadCrumHistory.pop()!;
    setActiveModal(lastModalPopup);
  };

  return (
    <div className="w-full max-w-[450px] rounded-[10px] bg-[#0D1011]  text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
      {/* Header */}
      <div className="py-12 px-6">
        {/* Top row: back + logo */}
        <div className="relative flex items-center">
          {/* Back arrow (left) */}
          <button
            onClick={handleBackBreadCrum}
            className="absolute left-0 flex items-center justify-center"
          >
            <Image
              src="/BackArrow.svg"
              alt="Back Arrow"
              width={10}
              height={15}
            />
          </button>

          {/* Logo (center) */}
          <div className="mx-auto">
            <Image
              src="/coinspeLogo.svg"
              alt="Coinspe Logo"
              width={140.38}
              height={25.29}
            />
          </div>
        </div>
      </div>
      <div className="flex justify-center flex-col items-center gap-4">
        <Image src="/proceed.gif" alt="Error Icon" width={135} height={134} />
        <div className="pt-5">
          <span className="text-[16px] text-white font-semibold">
            Insufficient Balance
          </span>
          <p className="text-[24px] text-center text-[#DBDBDB]">57.94 USDT</p>
        </div>
      </div>

      <div className="mt-[70px]">
        <div className="px-6 flex justify-between items-center">
          <span className="text-[16px] font-normal text-[#838383]">
            Wallet Balance
          </span>
          <span className="text-[16px] font-medium text-[#DBDBDB]">
            57.94 USDT
          </span>
        </div>
        <div className="pt-4 px-5 pb-[25px] flex flex-col justify-center">
          <button
            onClick={handleSubmit}
            className=" w-full max-w-[418px] rounded-[5px] bg-[#fec66d] py-3.5 text-[16px] font-semibold text-[#0D1011]"
          >
            Recharge 2.00 USDT
          </button>

          <div className="flex gap-2 pt-2.5">
            <span className="text-[10px] text-[#838383] font-normal">
              Powered by{" "}
            </span>
            <Image
              src="/coinspeLogo.svg"
              alt="Coinspe Logo"
              width={46.38}
              height={8.38}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
