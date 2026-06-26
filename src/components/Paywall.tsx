import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Smartphone, ShieldCheck, MessageCircle, ArrowRight, CheckCircle2, Moon, Sun } from 'lucide-react';
import { toast } from 'sonner';

interface PaywallProps {
  onVerify: () => void;
}

export const Paywall: React.FC<PaywallProps> = ({ onVerify }) => {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    document.documentElement.classList.toggle('dark');
  };

  const [transactionId, setTransactionId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transactionId.trim()) {
      toast.error('Please enter the Transaction ID sent to your phone');
      return;
    }

    setIsVerifying(true);
    // Simulate verification delay
    setTimeout(() => {
      setIsVerifying(false);
      localStorage.setItem('hasPaid', 'true');
      toast.success('Payment verified! Welcome to the chat.');
      onVerify();
    }, 1500);
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f0f2f5] dark:bg-[#0b141a] p-4 transition-colors duration-300">
      <Card className="w-full max-w-md border-none shadow-xl overflow-hidden dark:bg-[#111b21]">
        <div className="relative h-40 overflow-hidden bg-whatsapp-teal">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/09554675-67c7-486e-9561-2d5b8a16058b/paid-chat-hero-4859607a-1782482705295.webp" 
            alt="Secure Payment" 
            className="h-full w-full object-cover opacity-40 mix-blend-overlay grayscale dark:grayscale-0"
          />
          <div className="absolute inset-0 bg-linear-to-t from-whatsapp-teal to-transparent" />
          <div className="absolute bottom-4 left-6 right-6 text-white dark:text-whatsapp-text-primary flex justify-between items-end">
            <div>
            <h1 className="text-2xl font-bold tracking-tight">Support Chat</h1>
            <p className="text-xs opacity-90">Instant assistance from our premium team</p>
            </div>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full h-8 w-8" onClick={toggleTheme}>
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        <CardHeader className="space-y-1 pb-4 dark:border-b dark:border-[#222d34]">
          <CardTitle className="text-xl text-whatsapp-text-primary">Premium Access Required</CardTitle>
          <CardDescription className="text-whatsapp-text-secondary">
            To start chatting, please make a payment via Mobile Money.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="rounded-lg bg-white dark:bg-[#202c33] p-4 border border-[#e9edef] dark:border-none shadow-sm mt-4">
            <div className="flex items-center gap-3 mb-2">
              <Smartphone className="h-5 w-5 text-whatsapp-teal" />
              <span className="font-semibold text-whatsapp-text-primary">Payment Instructions</span>
            </div>
            <ul className="text-sm space-y-3 text-whatsapp-text-secondary">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 mt-0.5 text-whatsapp-green shrink-0" />
                <span>Dial *165# (MTN) or *185# (Airtel) on your phone</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 mt-0.5 text-whatsapp-green shrink-0" />
                <span>Send payment to:</span>
              </li>
              <li className="flex justify-center py-2">
                <span className="inline-block rounded-full bg-[#e7fce3] dark:bg-[#005c4b] border border-[#25d36633] px-5 py-2 text-xl font-bold tracking-wider text-[#00a884] dark:text-whatsapp-green font-mono shadow-sm">+256 742 841 546</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 mt-0.5 text-whatsapp-green shrink-0" />
                <span>Enter the Transaction ID below to verify</span>
              </li>
            </ul>
          </div>

          <form onSubmit={handleVerify} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="tx-id" className="text-sm font-medium text-whatsapp-text-primary">Transaction ID</label>
              <Input
                id="tx-id"
                placeholder="Enter Transaction ID"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                className="bg-white dark:bg-[#2a3942] border-[#e9edef] dark:border-none focus-visible:ring-whatsapp-green h-12 text-whatsapp-text-primary placeholder:text-whatsapp-text-secondary"
                disabled={isVerifying}
              />
            </div>
            <Button className="w-full group h-12 bg-whatsapp-green hover:bg-[#20bd5c] text-white dark:text-black font-bold rounded-full shadow-md transition-all active:scale-[0.98]" type="submit" disabled={isVerifying}>
              {isVerifying ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Verifying...
                </div>
              ) : (
                <span className="flex items-center gap-2 uppercase tracking-wide text-[13px]">
                  Continue to WhatsApp Chat
                </span>
              )}
            </Button>
          </form>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 pb-8 bg-[#f8f9fa] dark:bg-[#202c33]/50 pt-6 border-t border-[#e9edef] dark:border-[#222d34]">
          <div className="flex items-center gap-2 text-[11px] text-whatsapp-text-secondary">
            <ShieldCheck className="h-3 w-3" />
            Secure payment verification system
          </div>
          <div className="flex items-center gap-2 text-[11px] text-whatsapp-text-secondary">
            <MessageCircle className="h-3 w-3" />
            End-to-end encrypted
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};
