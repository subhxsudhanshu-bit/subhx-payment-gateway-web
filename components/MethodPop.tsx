"use client";

import { ModalType } from "@/app/page";
import Image from "next/image";
import { Dispatch, SetStateAction, useState } from "react";

type Props = {
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  breadCrumHistory: ModalType[];
  setBreadCrumHistory: Dispatch<SetStateAction<ModalType[]>>;
};

export default function MethodPop({
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
}: Props) {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = () => {
    setActiveModal(ModalType.PAY_POPUP);
    setBreadCrumHistory([...breadCrumHistory, ModalType.METHOD_POPUP]);
  };

  const handleBackBreadCrum = () => {
    const lastModalPopup = breadCrumHistory.pop()!;
    setActiveModal(lastModalPopup);
  };

  return (
    <>
      {/* MAIN PAYMENT SCREEN */}
      <div className="w-full max-w-[450px] rounded-[10px] bg-[#0D1011] pt-5 pb-6 text-white">
        <div className="px-6">
          {/* Header */}
          <div className="relative mb-6 flex items-center justify-center">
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

          {/* Preferred Method */}
          <p className="mb-3 text-[14px] font-semibold text-[#DBDBDB]">
            Prefered Method
          </p>

          <div className="mb-6 rounded-[8px] border border-[#151819]">
            <div className="flex items-center justify-between px-4 py-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/MethodIcon.svg"
                  alt="icici"
                  width={57}
                  height={38}
                />
                <div>
                  <p className="text-[14px] font-normal">
                    ICICI Bank{" "}
                    <span className="text-[#838383]">xxxxxxxx 7389</span>
                  </p>
                  <span className="mt-1 inline-block rounded-[2px] bg-gradient-to-b from-[#fec66d] to-[#e19251] px-2 py-[2px] text-[10px] font-normal text-black">
                    GET CASHBACK UPTO 10%
                  </span>
                </div>
              </div>
              <Image src="/RightArr.svg" alt="arrow" width={10} height={12} />
            </div>

            <div className="px-4">
              <div className="h-[1px] w-full bg-[#1f2223]" />
            </div>

            <div className="flex items-center justify-between px-4 py-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/MethodIcon.svg"
                  alt="icici"
                  width={57}
                  height={38}
                />
                <p className="text-[14px] font-normal">
                  ICICI Bank{" "}
                  <span className="text-[#838383]">xxxxxxxx 7389</span>
                </p>
              </div>
              <Image src="/RightArr.svg" alt="arrow" width={10} height={12} />
            </div>
          </div>

          {/* UPI */}
          <p className="mb-1 text-[14px] font-semibold text-[#dbdbdb]">
            UPI, Cards & Other methods
          </p>

          <div className="mb-[70px] rounded-[8px] border border-[#151819]">
            <div className="flex items-center justify-between px-4 pt-4">
              <div className="flex gap-2">
                <Image src="/upi.svg" alt="upi" width={32} height={32} />
                <div>
                  <p className="text-[14px] font-normal">UPI</p>
                  <p className="text-[10px] text-[#838383]">
                    Pay with one-set UPI, apps or choose other
                  </p>
                </div>
              </div>
              <Image src="/RightArr.svg" alt="arrow" width={10} height={12} />
            </div>

            <div className="flex gap-2 p-4">
              {[
                { name: "PhonePe", img: "/phonepay.svg" },
                { name: "Google Pay", img: "/gpay.svg" },
                { name: "Paytm", img: "/paytm.svg" },
                { name: "Other", img: "/paytm.svg" },
              ].map((item) => {
                const isWideLogo =
                  item.name === "Paytm" || item.name === "Other";

                return (
                  <div
                    key={item.name}
                    className="flex h-[86px] w-[86px] flex-col items-center justify-center gap-2 rounded-[3px] bg-[#1f2223]"
                  >
                    <img
                      src={item.img}
                      alt={item.name}
                      className={`object-contain ${
                        isWideLogo ? "h-[38px] w-[56px]" : "h-[30px] w-[30px]"
                      }`}
                    />
                    <p className="text-[12px] font-normal">{item.name}</p>
                  </div>
                );
              })}
            </div>

            {/* Card */}
            <div className="flex items-center justify-between border-t border-[#1f2223]/60 pt-4">
              <div className="flex gap-3 px-4">
                <Image src="/card.svg" alt="card" width={32} height={32} />
                <div>
                  <p className="text-[14px] font-normal">Pay using card</p>
                  <p className="text-[10px] text-[#838383]">
                    All card supported
                  </p>
                </div>
              </div>
              <div className="px-4">
                <Image src="/RightArr.svg" alt="arrow" width={10} height={12} />
              </div>
            </div>

            {/* Net Banking */}
            <div className="mt-4 flex items-center justify-between border-t border-[#ffffff]/10 px-4 pt-4">
              <div className="flex gap-3">
                <Image
                  src="/NetBanking.svg"
                  alt="netbanking"
                  width={32}
                  height={32}
                />
                <div>
                  <p className="text-[14px] font-normal">Net Banking</p>
                  <p className="text-[10px] text-[#838383]">All Indian banks</p>
                </div>
              </div>
              <Image src="/RightArr.svg" alt="arrow" width={10} height={12} />
            </div>

            {/* Wallet */}
            <div className="mt-4 flex items-center justify-between border-t border-[#ffffff]/10 p-4 pt-4">
              <div className="flex gap-3">
                <Image src="/wallet.svg" alt="wallet" width={32} height={32} />
                <div>
                  <p className="text-[14px] font-normal">Wallet</p>
                  <p className="text-[10px] text-[#838383]">
                    PhonePe, Paytm & more
                  </p>
                </div>
              </div>
              <Image src="/RightArr.svg" alt="arrow" width={10} height={12} />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#333536]/50 px-6 pt-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[16px] font-medium">₹169.12</p>
              <p className="text-[12px] text-[#8b8b8b]">View Details</p>
            </div>

            <button
              onClick={() => setShowSuccess(true)}
              className="flex-1 rounded-[5px] bg-[#fec66d] py-3  text-[16px] font-semibold text-[#0D1011]"
            >
              pay
            </button>
          </div>
        </div>
      </div>

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60">
          <div className="w-full max-w-[450px] rounded-tl-[8px] rounded-tr-[8px] bg-[#26A17B] px-6  pb-3 text-center text-white">
            <div className=" flex justify-center">
              <Image
                src="/sucess.gif"
                alt="Payment Success"
                width={264}
                height={264}
              />
            </div>

            <div className="relative -top-5">
              <h2 className="mb-1 text-[22px] font-medium">
                Payment Successful!
              </h2>
              <p className="mb-8 text-[16px] opacity-90 font-normal">
                2 USDT added to your wallet
              </p>

              <button
                onClick={() => {
                  handleSubmit();
                  setShowSuccess(false);
                }}
                className="mx-auto w-full max-w-[345px] rounded-[5px] bg-white py-3.5 text-[14px] font-medium text-[#151819]"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
