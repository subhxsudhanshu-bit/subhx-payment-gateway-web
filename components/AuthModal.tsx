// "use client";

// import { useState } from "react";
// import LoginForm from "./LoginForm";
// import RegisterForm from "./RegisterForm";
// import PayPopup from "./PayPopup";

// interface Props {
//   open: boolean;
//   onClose: () => void;
//   setShowPay: (show: boolean) => void;
//   showPay: boolean;
// }

// export default function AuthModal({
//   open,
//   onClose,
//   setShowPay,
//   showPay,
// }: Props) {
//   const [view, setView] = useState<"login" | "register">("login");

//   if (!open) return null;

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center  px-4"
//       onClick={onClose}
//     >
//       <div
//         className="w-full max-w-[450px] rounded-[10px] bg-[#0D1011] p-6 text-white"
//         onClick={(e) => e.stopPropagation()}
//       >
//         {view === "login" && !showPay ? (
//           <LoginForm
//             onSignup={() => setView("register")}
//             onClose={onClose}
//             onLoginSuccess={onClose}
//             setShowPay={setShowPay}
//           />
//         ) : !showPay ? (
//           <RegisterForm onLogin={() => setView("login")} onClose={onClose} />
//         ) : null}

//         {/* Pay Popup */}
//       </div>
//     </div>
//   );
// }
