import { useState, useRef, useEffect } from "react";
import { Mail, ArrowLeft, Sparkles } from "lucide-react";
import { isValidEmail } from "@/types/subscription";
import { addSubscription, emailExists } from "@/utils/storage";

interface SubscribeCardProps {
  onSubscribe: () => void;
}

export default function SubscribeCard({ onSubscribe }: SubscribeCardProps) {
  const [email, setEmail] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [mounted, setMounted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubscribe = () => {
    if (isFlipped || isTransitioning) return;

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setErrorMsg("请输入邮箱地址");
      triggerShake();
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      setErrorMsg("请输入有效的邮箱格式");
      triggerShake();
      return;
    }

    if (emailExists(trimmedEmail)) {
      setErrorMsg("该邮箱已订阅");
      triggerShake();
      return;
    }

    setIsTransitioning(true);
    addSubscription(trimmedEmail);
    setErrorMsg("");
    setIsFlipped(true);
    onSubscribe();
    setTimeout(() => {
      setIsTransitioning(false);
    }, 700);
  };

  const triggerShake = () => {
    setIsShaking(false);
    requestAnimationFrame(() => {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 600);
    });
  };

  const handleFlipBack = () => {
    if (isTransitioning) return;

    setIsTransitioning(true);
    setIsFlipped(false);
    setEmail("");
    setErrorMsg("");
    setTimeout(() => {
      inputRef.current?.focus();
    }, 400);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 700);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isFlipped && !isTransitioning) {
      handleSubscribe();
    }
  };

  return (
    <div
      className={`card-flip w-full max-w-md mx-auto ${
        mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } transition-all duration-700 ease-out`}
      style={{ height: "420px" }}
    >
      <div
        className={`card-flip-inner ${isFlipped ? "is-flipped" : ""} ${
          isShaking ? "animate-shake" : ""
        }`}
      >
        <div className="card-front">
          <div className="card-shadow h-full bg-cream-50 rounded-2xl p-10 flex flex-col justify-between noise-texture overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-forest-900/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gold-400/10 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <div className="w-14 h-14 bg-forest-900 rounded-xl flex items-center justify-center mb-6">
                <Mail className="w-7 h-7 text-gold-400" strokeWidth={1.5} />
              </div>
              <h2 className="font-display text-3xl font-semibold text-forest-900 mb-3">
                订阅更新
              </h2>
              <p className="text-forest-700/70 text-base leading-relaxed">
                留下你的邮箱，第一时间获取最新内容和精选文章。
              </p>
            </div>

            <div className="relative z-10 space-y-4">
              <div className="space-y-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMsg) setErrorMsg("");
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="your@email.com"
                  className={`input-focus w-full px-5 py-4 rounded-xl border text-forest-900 placeholder-forest-400/60 bg-white text-base ${
                    errorMsg
                      ? "border-coral-400 bg-coral-50/50"
                      : "border-forest-200/60"
                  }`}
                />
                {errorMsg && (
                  <p className="text-coral-500 text-sm pl-1 animate-fade-in">
                    {errorMsg}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleSubscribe}
                disabled={isTransitioning}
                className="btn-primary w-full py-4 bg-forest-900 text-gold-400 rounded-xl font-semibold text-lg shadow-button hover:shadow-button-hover flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <span>订阅</span>
                <Sparkles className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        <div className="card-back">
          <div className="card-shadow h-full bg-forest-900 rounded-2xl p-10 flex flex-col justify-between items-center text-center noise-texture overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gold-400/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-forest-700/50 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="flex-1" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="success-checkmark w-20 h-20 bg-gold-400/20 rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-10 h-10 text-gold-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="font-display text-3xl font-semibold text-cream-50 mb-4">
                订阅成功
              </h2>
              <p className="text-forest-200/80 text-base leading-relaxed max-w-xs">
                感谢你的订阅！我们会将最新内容直接送到你的邮箱。
              </p>
            </div>

            <div className="flex-1" />

            <button
              type="button"
              onClick={handleFlipBack}
              disabled={isTransitioning}
              className="relative z-10 btn-primary w-full py-3.5 bg-forest-800 text-forest-100 rounded-xl font-medium border border-forest-700 hover:bg-forest-700 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
              <span>再订阅一个</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
