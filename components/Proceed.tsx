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
  paymentData?: any;
  walletBalance?: any;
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

export default function ProceedPopup({
  setActiveModal,
  breadCrumHistory,
  setBreadCrumHistory,
  paymentData,
  walletBalance,
}: Props) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(COINS[0]);
  const [availableCoins, setAvailableCoins] = useState(COINS);
  const ref = useRef<HTMLDivElement>(null);

  // Initialize from payment data and wallet balance
  useEffect(() => {
    let balances: WalletBalances = {};
    let paymentCoin = paymentData?.crypto_currency;

    // Get wallet balances
    if (walletBalance && typeof walletBalance === 'object') {
      balances = walletBalance;
    } else {
      const storedBalance = localStorage.getItem("wallet_balances");
      if (storedBalance) {
        try {
          balances = JSON.parse(storedBalance);
        } catch (e) {
          console.error("Error parsing wallet balances:", e);
        }
      }
    }

    // Filter available coins based on wallet balance
    const filteredCoins = COINS.filter(coin => {
      const balanceItem = balances[coin.symbol];
      return balanceItem !== undefined;
    });

    // If we have filtered coins, use them, otherwise use all coins
    setAvailableCoins(filteredCoins.length > 0 ? filteredCoins : COINS);

    // Set selected coin
    if (paymentCoin) {
      const coin = COINS.find(c =>
        c.symbol.toLowerCase() === paymentCoin.toLowerCase()
      );
      if (coin) {
        setSelected(coin);
      } else {
        // If payment coin not in COINS, check if it exists in wallet balances
        const paymentBalanceItem = balances[paymentCoin.toUpperCase()];
        if (paymentBalanceItem) {
          // Add dynamic coin to available coins
          const dynamicCoin = {
            name: paymentCoin.toUpperCase(),
            symbol: paymentCoin.toUpperCase(),
            price: "₹0.00", // You might want to fetch this dynamically
            color: "#888888" // Default gray color
          };
          setAvailableCoins(prev => [...prev, dynamicCoin]);
          setSelected(dynamicCoin);
        }
      }
    }
  }, [paymentData, walletBalance]);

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
    setActiveModal(ModalType.KYC_VERIFICATION);
    setBreadCrumHistory([...breadCrumHistory, ModalType.PROCEED_POPUP]);
  };

  const handleBackBreadCrum = () => {
    const lastModalPopup = breadCrumHistory.pop()!;
    setActiveModal(lastModalPopup);
  };

  // Get required amount from payment data
  const getRequiredAmount = () => {
    if (!paymentData) return "57.94 USDT";

    const requiredCoin = paymentData.crypto_currency || selected.symbol;
    let amount = paymentData.quantity_to_receive || "57.94";

    // Format based on coin type
    const isCrypto = ['BTC', 'ETH', 'USDT', 'USDC', 'XRP', 'SOL', 'BNB'].includes(requiredCoin.toUpperCase());
    const formattedAmount = isCrypto
      ? parseFloat(amount).toFixed(8).replace(/\.?0+$/, '')
      : parseFloat(amount).toFixed(2);

    return `${formattedAmount} ${requiredCoin.toUpperCase()}`;
  };

  // Get required amount in INR
  const getRequiredAmountINR = () => {
    if (!paymentData) return "₹5,050";

    if (paymentData.calculated_inr) {
      return `₹${parseFloat(paymentData.calculated_inr).toLocaleString('en-IN')}`;
    }

    return "₹5,050";
  };

  // Get wallet balance for selected coin
  const getCurrentBalance = () => {
    let balances: WalletBalances = {};

    if (walletBalance && typeof walletBalance === 'object') {
      balances = walletBalance;
    } else {
      const storedBalance = localStorage.getItem("wallet_balances");
      if (storedBalance) {
        try {
          balances = JSON.parse(storedBalance);
        } catch (e) {
          return "0.00 " + selected.symbol;
        }
      }
    }

    const balanceItem = balances[selected.symbol];

    if (balanceItem) {
      const balance = balanceItem.current_balance;

      // Format based on coin type
      const isCrypto = ['BTC', 'ETH', 'USDT', 'USDC', 'XRP', 'SOL', 'BNB'].includes(selected.symbol);
      const formattedBalance = isCrypto
        ? balance.toFixed(8).replace(/\.?0+$/, '')
        : balance.toFixed(2);

      return `${formattedBalance} ${selected.symbol}`;
    }

    return "0.00 " + selected.symbol;
  };

  // Check if user has insufficient balance
  const hasInsufficientBalance = () => {
    if (!paymentData) return false;

    let balances: WalletBalances = {};

    if (walletBalance && typeof walletBalance === 'object') {
      balances = walletBalance;
    } else {
      const storedBalance = localStorage.getItem("wallet_balances");
      if (storedBalance) {
        try {
          balances = JSON.parse(storedBalance);
        } catch (e) {
          return true;
        }
      }
    }

    const balanceItem = balances[selected.symbol];
    if (!balanceItem) return true;

    const requiredAmount = parseFloat(paymentData.quantity_to_receive || "0");
    const availableBalance = balanceItem.current_balance_without_frozen;

    return availableBalance < requiredAmount;
  };

  // Get coin color dynamically
  const getCoinColor = (symbol: string) => {
    const predefinedCoin = COINS.find(c => c.symbol === symbol);
    if (predefinedCoin) return predefinedCoin.color;

    // Generate consistent color based on symbol
    const colors = [
      "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7",
      "#DDA0DD", "#98D8C8", "#F7DC6F", "#BB8FCE", "#85C1E9"
    ];
    const hash = symbol.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hash % colors.length];
  };

  return (
    <div className="w-full max-w-[450px] rounded-[10px] bg-[#0D1011] text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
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

      {/* Content */}
      <div className="flex justify-center flex-col items-center gap-4">
        <Image src="/proceed.gif" alt="Error Icon" width={135} height={134} />
        <div className="pt-5 text-center">
          <span className="text-[16px] text-white font-semibold block">
            Insufficient Balance
          </span>
          <p className="text-[24px] text-[#DBDBDB] font-normal">
            {/* {getRequiredAmount()} */}
          </p>
          <p className="text-[14px] text-[#838383] mt-1">
            ({getRequiredAmountINR()})
          </p>
        </div>
      </div>

      <div className="mt-[70px]">
        <div className="px-6 flex justify-between items-center">
          <span className="text-[16px] text-[#838383] font-normal">
            Wallet Balance ({selected.symbol})
          </span>
          <span className="text-[16px] text-[#DBDBDB] font-medium">
            {getCurrentBalance()}
          </span>
        </div>
        <div className="pt-4 px-6 pb-[25px]">
          <button
            onClick={handleSubmit}
            className=" w-full rounded-[5px]  bg-[#fec66d] py-3 text-[16px] font-semibold text-[#0D1011]"
          >
            Proceed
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