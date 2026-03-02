"use client";

import { ModalType } from "@/app/page";
import Image from "next/image";
import {
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import { toast } from "sonner";
import { getAPI } from "@/lib/api";
import { API_END_POINTS } from "@/lib/config";

const COINS = [
  { name: "Tether", symbol: "USDT", price: "₹83.45", color: "#26a17b" },
  { name: "Bitcoin", symbol: "BTC", price: "₹38,00,000", color: "#f7931a" },
  { name: "Ethereum", symbol: "ETH", price: "₹2,10,000", color: "#627eea" },
];

type Props = {
  paymentData: any;
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  breadCrumHistory: ModalType[];
  setBreadCrumHistory: Dispatch<SetStateAction<ModalType[]>>;
  isKycDone: boolean;
  setWalletBalanceGlobal?: any; // Optional: to pass balance to parent
  setPaymentDataGlobal?: any; // Optional: to pass payment data to parent
};

interface WalletBalanceItem {
  coin: string;
  current_balance_without_frozen: number;
  current_balance_with_frozen: number;
  current_balance: number;
  frozen_amount: number;
}

interface WalletBalances {
  [key: string]: WalletBalanceItem;
}

export default function PayPopup({
  paymentData,
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
  isKycDone,
  setWalletBalanceGlobal,
  setPaymentDataGlobal,
}: Props) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(() => {
    // Set initial selected coin based on paymentData
    if (paymentData?.crypto_currency) {
      const coin = COINS.find(c =>
        c.symbol.toLowerCase() === paymentData.crypto_currency.toLowerCase()
      );
      return coin || COINS[0];
    }
    return COINS[0];
  });
  const ref = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [walletBalances, setWalletBalances] = useState<WalletBalances>({});
  const [balanceLoading, setBalanceLoading] = useState(true);

  // Fetch wallet balance on component mount
  useEffect(() => {
    fetchWalletBalance();
  }, []);

  const fetchWalletBalance = async () => {
    try {
      setBalanceLoading(true);
      const token = localStorage.getItem("access_token") || localStorage.getItem("token");

      if (!token) {
        toast.error("Please login to view wallet balance");
        setActiveModal(ModalType.LOGIN_POPUP);
        return;
      }

      const response: any = await getAPI(API_END_POINTS.USER_BALANCE, null);
      if (response?.status && Array.isArray(response?.data)) {
        // Convert array to object with coin as key
        const balances: WalletBalances = {};

        response.data.forEach((item: WalletBalanceItem) => {
          // Store with uppercase coin symbol for consistency
          const coinKey = item.coin.toUpperCase();
          balances[coinKey] = item;
        });

        setWalletBalances(balances);

        // Optionally store in localStorage
        localStorage.setItem("wallet_balances", JSON.stringify(balances));

        // Pass to parent if callback exists
        if (setWalletBalanceGlobal) {
          setWalletBalanceGlobal(balances);
        }

        console.log("Wallet balances loaded:", balances);
      } else {
        console.error("Invalid API response format:", response);
      }
    } catch (error: any) {
      console.error("Error fetching wallet balance:", error);
      // Don't show error toast as it might be optional
    } finally {
      setBalanceLoading(false);
    }
  };

  // Get balance for selected coin with proper formatting
  const getSelectedCoinBalance = () => {
    if (balanceLoading) {
      return (
        <span className="flex items-center gap-2">
          <div className="w-3 h-3 border-2 border-[#DBDBDB] border-t-transparent rounded-full animate-spin"></div>
          Loading...
        </span>
      );
    }

    const balanceItem = walletBalances[selected.symbol];

    if (balanceItem) {
      // Use current_balance (which includes frozen amount)
      const balance = balanceItem.current_balance;

      // Format with 8 decimal places for crypto, 2 for fiat
      const isCrypto = ['BTC', 'ETH', 'USDT'].includes(selected.symbol);
      const formattedBalance = isCrypto
        ? balance.toFixed(8).replace(/\.?0+$/, '')
        : balance.toFixed(2);

      return `${formattedBalance} ${selected.symbol}`;
    }

    // If coin not found in balances, show 0
    return `0.00 ${selected.symbol}`;
  };

  // Calculate total from payment data
  const calculateTotal = () => {
    if (!paymentData) return "59.94";

    // Try to get calculated_inr first, fallback to quantity
    const totalAmount = paymentData.calculated_inr || paymentData.quantity_to_receive || "59.94";
    return parseFloat(totalAmount).toFixed(2);
  };

  // Check if user has sufficient balance for the selected coin
  const hasSufficientBalance = () => {
    if (balanceLoading || !paymentData) return true; // Allow proceed while loading

    const requiredAmount = parseFloat(paymentData.quantity_to_receive || "0");
    const balanceItem = walletBalances[selected.symbol];

    if (!balanceItem) return false;

    // Use current_balance_without_frozen for available balance check
    const availableBalance = balanceItem.current_balance_without_frozen;

    return availableBalance >= requiredAmount;
  };

  // Get formatted quantity to receive
  const getQuantityToReceive = () => {
    if (!paymentData) return "57.00";

    const quantity = parseFloat(paymentData.quantity_to_receive || "57.00");
    return quantity.toFixed(8).replace(/\.?0+$/, '');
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
    // Check if user has sufficient balance
    if (!hasSufficientBalance()) {
      // Store current payment data and wallet balances in localStorage
      localStorage.setItem("current_payment_data", JSON.stringify(paymentData));
      localStorage.setItem("wallet_balances", JSON.stringify(walletBalances));

      // Insufficient balance - go to PROCEED_POPUP
      setActiveModal(ModalType.PROCEED_POPUP);
      setBreadCrumHistory([ModalType.PAY_POPUP]);
      return;
    }

    if (isKycDone) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setActiveModal(ModalType.PAYMENTSUCESSFULL_POPUP);
      }, 3000);
    } else {
      // Store data for ProceedPopup
      localStorage.setItem("current_payment_data", JSON.stringify(paymentData));
      localStorage.setItem("wallet_balances", JSON.stringify(walletBalances));

      setActiveModal(ModalType.PROCEED_POPUP);
      setBreadCrumHistory([ModalType.PAY_POPUP]);
    }
  };

  return (
    <div className="relative w-full max-w-[450px] rounded-[10px] bg-[#0D1011] text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
      {/* ===== LOADING OVERLAY ===== */}
      {isLoading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center rounded-[10px] bg-black/60">
          <Image
            src="/loader.gif"
            alt="Loading"
            width={232}
            height={232}
            className="animate-pulse"
          />
        </div>
      )}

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

        {/* Payable Amount */}
        <fieldset className="rounded-[8px] border border-[#1f2223]">
          <legend className="ml-2 px-2.5 text-[12px] font-semibold uppercase text-[#838383]">
            Payable Amount
          </legend>
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-[28px] font-normal">{calculateTotal()}</span>

            {/* Dropdown */}
            <div ref={ref} className="relative">
              <button
                onClick={() => setOpen(!open)}
                disabled={balanceLoading}
                className="flex items-center gap-3 relative left-[10px] px-3 py-2 disabled:opacity-50"
              >
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-white"
                  style={{ backgroundColor: selected.color }}
                >
                  {selected.symbol[0]}
                </div>

                <div className="text-left leading-tight">
                  <p className="text-[14px] font-semibold">{selected.name}</p>
                  <p className="text-[12px] text-[#8b8b8b] font-normal">
                    1 {selected.symbol} ≈ {selected.price}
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
                <div className="absolute right-0 top-[110%] z-20 w-full rounded-xl border border-[#1f1f1f] bg-[#0b0b0b] shadow-xl max-h-60 overflow-y-auto">
                  {COINS.map((coin) => {
                    const balanceItem = walletBalances[coin.symbol];
                    const balance = balanceItem?.current_balance || 0;

                    return (
                      <button
                        key={coin.symbol}
                        onClick={() => {
                          setSelected(coin);
                          setOpen(false);
                        }}
                        className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-[#111]"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold"
                            style={{ backgroundColor: coin.color }}
                          >
                            {coin.symbol[0]}
                          </div>

                          <div>
                            <p className="text-[14px] font-semibold">{coin.name}</p>
                            <p className="text-[12px] text-[#8b8b8b] font-normal">
                              1 {coin.symbol} ≈ {coin.price}
                            </p>
                          </div>
                        </div>

                        {/* Show balance in dropdown */}
                        <div className="text-right">
                          <p className="text-[12px] font-medium text-[#DBDBDB]">
                            {balance.toFixed(8).replace(/\.?0+$/, '')}
                          </p>
                          <p className="text-[11px] text-[#8b8b8b]">Balance</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </fieldset>

        {/* Breakdown */}
        <div className="mt-3 space-y-2 text-[12px] text-[#838383]">
          <div className="flex justify-between font-normal">
            <span>Sub Total</span>
            <span>{getQuantityToReceive()} {selected.symbol}</span>
          </div>
          <div className="flex justify-between font-normal">
            <span>Platform fees ({paymentData?.fees_paid_by_user ? "separate" : "included"})</span>
            <span>{paymentData?.fees_paid_by_user ? `+ ${paymentData.fees}` : "included"}</span>
          </div>
          <div className="flex justify-between text-[12px] font-medium text-[#DBDBDB]">
            <span>Total</span>
            <span>₹{paymentData?.calculated_inr ? parseFloat(paymentData.calculated_inr).toLocaleString('en-IN') : "5,050"}</span>
          </div>
        </div>
      </div>

      <div className="mt-[120px]">
        <div className="px-6 flex justify-between items-center">
          <span className="text-[16px] text-[#838383] font-normal">
            Wallet Balance
          </span>
          <span className="text-[16px] text-[#DBDBDB] font-medium">
            {getSelectedCoinBalance()}
          </span>
        </div>

        {/* Balance Warning */}
        {!balanceLoading && !hasSufficientBalance() && (
          <div className="px-6 mt-2">
            <div className="flex items-center gap-2 p-2 bg-red-500/10 border border-red-500/20 rounded">
              <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.698-.833-2.464 0L4.232 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <span className="text-[12px] text-red-400">
                Insufficient balance. You'll need to recharge.
              </span>
            </div>
          </div>
        )}

        <div className="py-4 px-6 pb-[25px]">
          <button
            onClick={handleSubmit}
            disabled={isLoading || balanceLoading}
            className={`w-full rounded-[5px] py-3 text-[16px] font-semibold text-[#0D1011]
              ${isLoading || balanceLoading
                ? "bg-[#fec66d]/50 cursor-not-allowed"
                : "bg-[#fec66d] cursor-pointer"
              }
            `}
          >
            {isLoading ? "Processing..." : balanceLoading ? "Loading Balance..." : "Pay"}
          </button>
        </div>
      </div>
    </div>
  );
}