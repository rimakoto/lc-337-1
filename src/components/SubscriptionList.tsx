import { useState } from "react";
import { ChevronDown, ChevronUp, Trash2, Users, Inbox } from "lucide-react";
import { Subscription } from "@/types/subscription";
import { deleteSubscription } from "@/utils/storage";

interface SubscriptionListProps {
  subscriptions: Subscription[];
  onDelete: (id: string) => void;
}

export default function SubscriptionList({
  subscriptions,
  onDelete,
}: SubscriptionListProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const count = subscriptions.length;

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeletingId(id);
    setTimeout(() => {
      deleteSubscription(id);
      onDelete(id);
      setDeletingId(null);
    }, 200);
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("zh-CN", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="w-full max-w-md mx-auto mt-8">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-5 bg-cream-50/80 backdrop-blur-sm rounded-2xl border border-forest-100/60 hover:bg-cream-50 transition-all duration-300 group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-forest-100 rounded-lg flex items-center justify-center group-hover:bg-forest-200/70 transition-colors">
            <Users className="w-5 h-5 text-forest-700" strokeWidth={1.5} />
          </div>
          <div className="text-left">
            <p className="font-semibold text-forest-900">订阅列表</p>
            <p className="text-sm text-forest-600/70">
              共 {count} 位订阅者
            </p>
          </div>
        </div>
        <div
          className={`w-9 h-9 rounded-lg bg-forest-900/5 flex items-center justify-center transition-all duration-300 ${
            isExpanded ? "bg-forest-900 text-gold-400" : "text-forest-500"
          }`}
        >
          {isExpanded ? (
            <ChevronUp className="w-5 h-5" strokeWidth={2} />
          ) : (
            <ChevronDown className="w-5 h-5" strokeWidth={2} />
          )}
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-500 ease-out ${
          isExpanded ? "max-h-[500px] opacity-100 mt-3" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-cream-50/60 backdrop-blur-sm rounded-2xl border border-forest-100/60 overflow-hidden">
          {subscriptions.length === 0 ? (
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-forest-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Inbox className="w-8 h-8 text-forest-300" strokeWidth={1.5} />
              </div>
              <p className="text-forest-600/60 text-sm">
                暂无订阅记录
              </p>
            </div>
          ) : (
            <div className="max-h-[400px] overflow-y-auto">
              {subscriptions.map((sub, index) => (
                <div
                  key={sub.id}
                  style={{ animationDelay: `${index * 0.05}s` }}
                  className={`flex items-center justify-between px-5 py-4 border-b border-forest-50 last:border-b-0 transition-all duration-200 ${
                    deletingId === sub.id
                      ? "opacity-0 translate-x-4"
                      : "opacity-100 translate-x-0"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 bg-forest-100/80 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-forest-700 font-medium text-sm">
                        {sub.email.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-forest-900 font-medium text-sm truncate">
                        {sub.email}
                      </p>
                      <p className="text-forest-500/60 text-xs">
                        {formatDate(sub.createdAt)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={(e) => handleDelete(sub.id, e)}
                    className="p-2 text-forest-300 hover:text-coral-500 hover:bg-coral-50 rounded-lg transition-all duration-200 flex-shrink-0"
                    title="删除"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
