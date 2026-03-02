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
export default function PaymentSucessfulll({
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

  return (
    <div className="w-full max-w-[450px] rounded-[10px] bg-[#0D1011]  text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
      {/* Logo */}
      <div className="mb-6 mx-auto w-fit pt-10">
        <Image
          src="/coinspeLogo.svg"
          alt="Coinspe Logo"
          width={140.38}
          height={25.29}
        />
      </div>

      {/* ===== CENTER IMAGE (NEW) ===== */}
      <div className="flex justify-center mt-5">
        <Image
          src="/sucess.gif"
          alt="Payment Success"
          width={264}
          height={264}
        />
      </div>

      <div>
        <div className="text-center pb-14">
          <p className="text-[24px] text-white font-normal">
            Payment Successful!
          </p>
        </div>
        <div className="py-4 pb-6 px-6">
          <button
            // onClick={onLoginClick}
            className=" w-full max-w-[398px] rounded-[5px] bg-[#fec66d] py-3 text-[16px] font-semibold text-[#0D1011]"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
