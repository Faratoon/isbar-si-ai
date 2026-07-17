import { Button } from "@/components/ui/button";
import { X, Bot } from "lucide-react";
import { getLoginUrl } from "@/const";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
}

// Google SVG icon
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
    <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
  </svg>
);

// Facebook SVG icon
const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
  </svg>
);

export default function LoginModal({ open, onClose }: LoginModalProps) {
  if (!open) return null;

  const handleLogin = () => {
    window.location.href = getLoginUrl();
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-sm glass-card rounded-3xl p-8 shadow-2xl border border-primary/30 animate-in fade-in zoom-in-95 duration-200">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-3">
            <Bot className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-2xl font-black gradient-text">Soo gal</h2>
          <p className="text-sm text-muted-foreground mt-1 text-center">
            Isbar-Si AI — Baro AI Chatbots & Automation Af-Soomaali
          </p>
        </div>

        {/* Login buttons */}
        <div className="space-y-3">
          {/* Google */}
          <button
            onClick={handleLogin}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white text-gray-800 font-semibold text-sm hover:bg-gray-50 active:scale-[0.98] transition-all duration-150 shadow-sm"
          >
            <GoogleIcon />
            <span className="flex-1 text-center">Continue with Google</span>
          </button>

          {/* Facebook */}
          <button
            onClick={handleLogin}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1877F2] text-white font-semibold text-sm hover:bg-[#166fe5] active:scale-[0.98] transition-all duration-150 shadow-sm"
          >
            <FacebookIcon />
            <span className="flex-1 text-center">Continue with Facebook</span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-1">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Manus / Email */}
          <Button
            onClick={handleLogin}
            className="w-full bg-primary hover:bg-primary/90 gap-2 font-semibold"
          >
            Continue with Manus
          </Button>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-5 leading-relaxed">
          Markaad soo gasho waxaad ogolaatay Shuruudaha Adeegga iyo Siyaasadda Arrimaha Gaarka ah.
        </p>
      </div>
    </div>
  );
}
