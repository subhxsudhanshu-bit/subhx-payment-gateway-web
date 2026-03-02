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
  paymentData: {
    id: number;
    link_token: string;
    customer_name: string;
    customer_phone: string;
    customer_email: string;
    crypto_currency: string;
    quantity_to_receive: string;
    fees_paid_by_user: boolean;
    fees: string;
    calculated_inr: string;
    status: string;
    issue_date: string;
    expires_at: string;
    redirect_url: string;
    transaction_id: string | null;
    created_at: string;
    updated_at: string;
  } | null;
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  breadCrumHistory: ModalType[];
  setBreadCrumHistory: Dispatch<SetStateAction<ModalType[]>>;
};

export default function WalletPopup({
  paymentData,
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
}: Props) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(() => {
    // Find matching coin from paymentData if available
    if (paymentData?.crypto_currency) {
      const coin = COINS.find(c => c.symbol === paymentData?.crypto_currency);
      return coin || COINS[0];
    }
    return COINS[0];
  });
  const ref = useRef<HTMLDivElement>(null);

  // Calculate the total amount based on paymentData
  const calculateTotal = () => {
    if (!paymentData) return "59.94"; // Default fallback

    // Since calculated_inr already includes fees if fees_paid_by_user is true
    // We just show the calculated_inr as total
    return parseFloat(paymentData?.calculated_inr).toFixed(2);
  };

  // Calculate quantity to receive
  const getQuantityToReceive = () => {
    if (!paymentData) return "57.00 USDT";
    return `${paymentData?.quantity_to_receive} ${paymentData?.crypto_currency}`;
  };

  // Calculate platform fees display
  const getPlatformFees = () => {
    if (!paymentData) return "+ 2.94 USDT";

    if (paymentData?.fees_paid_by_user) {
      return `+ ${paymentData?.fees}`;
    } else {
      return "Included in total";
    }
  };

  // Calculate total in INR (same as calculated_inr)
  const getTotalInINR = () => {
    if (!paymentData) return "₹5,050";
    return `₹${parseFloat(paymentData?.calculated_inr).toLocaleString('en-IN')}`;
  };

  // Calculate sub total in INR (calculated_inr - fees if fees_paid_by_user is true)
  const getSubTotalInINR = () => {
    if (!paymentData) return "₹57.00";

    const calculatedInr = parseFloat(paymentData?.calculated_inr);
    const fees = parseFloat(paymentData?.fees);

    if (paymentData?.fees_paid_by_user) {
      // If user pays fees separately
      return `₹${(calculatedInr - fees).toLocaleString('en-IN')}`;
    } else {
      // If fees are included in calculated_inr
      return `₹${calculatedInr.toLocaleString('en-IN')}`;
    }
  };

  // Get current price for selected coin
  const getCoinPrice = () => {
    // Use payment data or fallback to default
    if (paymentData?.crypto_currency === selected.symbol) {
      // Calculate approximate price based on quantity and calculated INR
      const quantity = parseFloat(paymentData?.quantity_to_receive);
      const inrAmount = parseFloat(paymentData?.calculated_inr);

      if (quantity > 0) {
        const pricePerUnit = inrAmount / quantity;
        return `₹${pricePerUnit.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
      }
    }
    return selected.price;
  };

  // Calculate time remaining until expiry
  const getTimeRemaining = () => {
    if (!paymentData?.expires_at) return null;

    const now = new Date();
    const expiryDate = new Date(paymentData?.expires_at);
    const diffMs = expiryDate.getTime() - now.getTime();

    if (diffMs <= 0) {
      return "Expired";
    }

    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const remainingMins = diffMins % 60;

    if (diffHours > 0) {
      return `Expires in ${diffHours}h ${remainingMins}m`;
    } else {
      return `Expires in ${remainingMins}m`;
    }
  };

  // Format expiry time for display
  const formatExpiryTime = () => {
    if (!paymentData?.expires_at) return "";

    const expiryDate = new Date(paymentData?.expires_at);
    return expiryDate.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  // Format expiry date for display
  const formatExpiryDate = () => {
    if (!paymentData?.expires_at) return "";

    const expiryDate = new Date(paymentData?.expires_at);
    return expiryDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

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
    setActiveModal(ModalType.LOGIN_POPUP);
    setBreadCrumHistory([...breadCrumHistory, ModalType.WALLET_POPUP]);
  };

  // If no payment data, show loading or default
  if (!paymentData) {
    return (
      <div className="w-full max-w-[450px] rounded-[10px] bg-[#0D1011] text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
        <div className="p-6">
          <div className="mb-6 mx-auto w-fit pt-4">
            <Image
              src="/coinspeLogo.svg"
              alt="Coinspe Logo"
              width={140.38}
              height={25.29}
            />
          </div>
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto"></div>
            <p className="mt-4 text-gray-400">Loading payment details...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[450px] rounded-[10px] bg-[#0D1011] text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
      {/* Logo */}
      <div className="p-6">
        <div className="mb-6 mx-auto w-fit pt-4">
          <Image
            src="/coinspeLogo.svg"
            alt="Coinspe Logo"
            width={140.38}
            height={25.29}
          />
        </div>

        {/* Payment Info Summary (hidden by default but data is used below) */}
        <div className="sr-only">
          <p>Customer: {paymentData?.customer_name}</p>
          <p>Payment ID: {paymentData?.id}</p>
          <p>Status: {paymentData?.status}</p>
        </div>

        {/* Payable Amount */}

        <fieldset className="rounded-[8px] border border-[#1f2223]">
          <legend className="ml-3 px-3 text-[12px] font-semibold uppercase text-[#838383]">
            Payable Amount
          </legend>
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-[28px] font-normal">{calculateTotal()}</span>

            {/* Dropdown */}
            <div ref={ref} className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-3 relative left-[10px] px-3 py-2"
              >
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-white"
                  style={{ backgroundColor: selected.color }}
                >
                  {selected.symbol[0]}
                </div>

                <div className="text-left leading-tight">
                  <p className="text-[14px] font-semibold ">{selected.name}</p>
                  <p className="text-[12px] text-[#8b8b8b] font-normal">
                    1 {selected.symbol} ≈ {getCoinPrice()}
                  </p>
                </div>

                <svg
                  width="11"
                  height="7"
                  viewBox="0 0 11 7"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`transition ${open ? "rotate-180" : ""}`}
                >
                  <path
                    d="M0.707031 0.707031L5.45703 5.45703L10.207 0.707031"
                    stroke="#F7F7F7"
                    strokeOpacity="0.8"
                    strokeWidth="2"
                  />
                </svg>
              </button>

              {/* Dropdown menu */}
              {open && (
                <div className="absolute right-0 top-[110%] z-20 w-full rounded-xl border border-[#1f1f1f] bg-[#0b0b0b] shadow-xl">
                  {COINS.map((coin) => (
                    <button
                      key={coin.symbol}
                      onClick={() => {
                        setSelected(coin);
                        setOpen(false);
                      }}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-[#111]"
                    >
                      <div
                        className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold"
                        style={{ backgroundColor: coin.color }}
                      >
                        {coin.symbol[0]}
                      </div>

                      <div>
                        <p className="text-[13px] font-medium">{coin.name}</p>
                        <p className="text-[11px] text-[#8b8b8b]">
                          1 {coin.symbol} ≈ {coin.price}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </fieldset>

        {/* Breakdown */}
        <div className="mt-3 space-y-2 text-[12px] text-[#838383]">
          <div className="flex justify-between font-normal">
            <span>Sub Total</span>
            <span>{getSubTotalInINR()}</span>
          </div>
          <div className="flex justify-between font-normal">
            <span>Platform fees {paymentData?.fees_paid_by_user ? `(₹${paymentData?.fees})` : "(included)"}</span>
            <span>{getPlatformFees()}</span>
          </div>
          <div className="flex justify-between text-[12px] font-medium text-[#DBDBDB]">
            <span>Total</span>
            <span>{getTotalInINR()}</span>
          </div>

          {/* Additional info in subtle way */}
          <div className="pt-2 mt-2 border-t border-[#333536]/30 text-[11px]">
            <div className="flex justify-between">
              <span className="text-[#666]">Payment ID:</span>
              <span className="text-[#999]">#{paymentData?.id}</span>
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-[#666]">Status:</span>
              <span className={`font-medium ${paymentData?.status === 'pending' ? 'text-yellow-400' :
                  paymentData?.status === 'completed' ? 'text-green-400' :
                    'text-red-400'
                }`}>
                {paymentData?.status ? paymentData?.status?.charAt(0)?.toUpperCase() + paymentData?.status?.slice(1) : "Unknown"}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div
        className="mt-[120px] border-t border-t-[1px] border-[#333536]/50"
      >
        <div className="py-4 px-6">
          <button
            onClick={handleSubmit}
            className="w-full rounded-[5px] bg-[#fec66d] py-3 text-[18px] font-semibold text-[#0D1011]"
          >
            Login to wallet
          </button>

          {/* Expiry info */}
          {paymentData?.expires_at && (
            <div className="mt-3 text-center text-[11px] text-[#838383] space-y-1">
              <p>
                Payment expires: {formatExpiryTime()} ({formatExpiryDate()})
              </p>
              <p className="text-[#fec66d] font-medium">
                {getTimeRemaining()}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}