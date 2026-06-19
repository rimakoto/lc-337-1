import { useState, useEffect } from "react";
import { Feather } from "lucide-react";
import SubscribeCard from "@/components/SubscribeCard";
import SubscriptionList from "@/components/SubscriptionList";
import { Subscription } from "@/types/subscription";
import { getSubscriptions } from "@/utils/storage";

export default function Home() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const subs = getSubscriptions();
    setSubscriptions(subs);
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const handleSubscribe = () => {
    const subs = getSubscriptions();
    setSubscriptions(subs);
  };

  const handleDelete = () => {
    const subs = getSubscriptions();
    setSubscriptions(subs);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 bg-forest-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold-200/30 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cream-200/40 rounded-full blur-3xl" />

      <div
        className={`relative z-10 w-full max-w-lg transition-all duration-700 ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-forest-900/5 rounded-full mb-5">
            <Feather className="w-4 h-4 text-forest-600" strokeWidth={1.5} />
            <span className="text-forest-700 text-sm font-medium">
              个人博客
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-forest-900 mb-3">
            订阅通讯
          </h1>
          <p className="text-forest-600/70 text-lg">
            每周精选内容，直达你的邮箱
          </p>
        </div>

        <SubscribeCard onSubscribe={handleSubscribe} />
        <SubscriptionList
          subscriptions={subscriptions}
          onDelete={handleDelete}
        />

        <p className="text-center text-forest-500/50 text-xs mt-10">
          我们尊重你的隐私，绝不会分享你的邮箱地址
        </p>
      </div>
    </div>
  );
}
