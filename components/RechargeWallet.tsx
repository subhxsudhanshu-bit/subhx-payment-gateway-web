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

export default function RechargeWallet({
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
    setActiveModal(ModalType.METHOD_POPUP);
    setBreadCrumHistory([...breadCrumHistory, ModalType.RECHARGE_WALLET]);
  };

  const handleBackBreadCrum = () => {
    const lastModalPopup = breadCrumHistory.pop()!;
    setActiveModal(lastModalPopup);
  };

  return (
    <div className="w-full max-w-[450px] rounded-[10px] bg-[#0D1011]  text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
      {/* Logo */}
      <div className="p-6">
        {/* Header */}
        <div className="pb-12 pt-4  px-6">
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

            <div className="mx-auto">
              <p className="text-[24px] text-[#ffff] font-semibold">
                Recharge Wallet
              </p>
            </div>
          </div>
        </div>
        {/* Payable Amount */}

        <fieldset className="rounded-[8px] border border-[#1f2223]">
          <legend className="ml-2 px-3 text-[12px] font-semibold uppercase  text-[#838383]">
            BUY USDT
          </legend>
          <div className="flex items-center justify-between  px-4 py-3">
            <span className="text-[28px] font-normal">2</span>

            {/* Dropdown */}
            <div className="relative flex gap-3">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-white"
                style={{ backgroundColor: selected.color }}
              >
                {selected.symbol[0]}
              </div>

              <div className="text-left leading-tight">
                <p className="text-[14px] font-semibold">{selected.name}</p>
                <p className="text-[12px] font-normal text-[#8b8b8b]">
                  1 {selected.symbol} ≈ {selected.price}
                </p>
              </div>
            </div>
          </div>
        </fieldset>

        {/* Breakdown */}
        <div className="mt-3 space-y-2 text-[12px] text-[#838383]">
          <div className="flex justify-between font-normal">
            <span>Sub Total</span>
            <span>+ ₹167.40</span>
          </div>
          <div className="flex justify-between font-normal">
            <span>Platform fees (1%)</span>
            <span>+ ₹167</span>
          </div>
          <div className="flex justify-between text-[12px] font-medium text-[#DBDBDB]">
            <span className="font-medium">Total</span>
            <span className="font-medium"> ₹169.12</span>
          </div>
        </div>
      </div>
      <div
        className="mt-[120px]
      border-t border-t-[1px] border-[#333536]/50"
      >
        <div className="py-4 px-6 flex justify-center">
          <button
            onClick={handleSubmit}
            className=" w-full max-w-[398px] rounded-[5px] bg-[#fec66d] py-3 text-[16px] font-semibold text-[#0D1011]"
          >
            Recharge ₹169.12
          </button>
        </div>
      </div>
    </div>
  );
}
