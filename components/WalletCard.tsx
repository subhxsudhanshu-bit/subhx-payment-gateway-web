"use client";

interface Props {
  onLogin: () => void;
}

export default function WalletCard({ onLogin }: Props) {
  return (
    <div className="w-full max-w-[420px] rounded-xl bg-[#0b0b0b] p-6 text-center text-white">
      <h2 className="mb-6 text-xl font-semibold">COINSPE</h2>

      <button
        onClick={onLogin}
        className="w-full rounded-md bg-[#f4c26b] py-3 font-semibold text-black"
      >
        Login to wallet
      </button>
    </div>
  );
}
