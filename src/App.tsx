import { useState, useEffect } from "react";
import { Paywall } from "./components/Paywall";
import { ChatRoom } from "./components/ChatRoom";
import { Toaster } from "@/components/ui/sonner";

function App() {
  const [hasPaid, setHasPaid] = useState<boolean | null>(null);

  useEffect(() => {
    const paidStatus = localStorage.getItem('hasPaid') === 'true';
    setHasPaid(paidStatus);
    // Apply dark theme by default as requested
    document.documentElement.classList.add('dark');
  }, []);

  const handleVerificationSuccess = () => {
    setHasPaid(true);
  };

  const handleLogout = () => {
    setHasPaid(false);
  };

  if (hasPaid === null) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-whatsapp-teal border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      {hasPaid ? (
        <ChatRoom onLogout={handleLogout} />
      ) : (
        <Paywall onVerify={handleVerificationSuccess} />
      )}
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;
