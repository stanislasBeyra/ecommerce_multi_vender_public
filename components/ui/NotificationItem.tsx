import { Package, Tag, AlertTriangle, Bell as BellIcon } from "lucide-react";
import type { AppNotification, NotificationType } from "@/lib/types";
import { formatRelativeTime, cn } from "@/lib/utils";

const ICONS: Record<NotificationType, typeof Package> = {
  commande: Package,
  promotion: Tag,
  litige: AlertTriangle,
  systeme: BellIcon,
};

export function NotificationItem({
  notification,
  onClick,
}: {
  notification: AppNotification;
  onClick?: () => void;
}) {
  const Icon = ICONS[notification.type];
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-start gap-3 rounded-[4px] border border-line p-3.5 text-left transition-colors hover:bg-hover",
        !notification.lue && "bg-chip",
      )}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-[4px] bg-bg border border-line">
        <Icon className="size-4 text-fg" strokeWidth={1.5} />
      </span>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-fg">{notification.titre}</p>
          {!notification.lue && <span className="size-1.5 rounded-full bg-fg animate-pulse-dot" />}
        </div>
        <p className="text-sm text-muted">{notification.message}</p>
        <p className="mt-1 text-xs text-faint">{formatRelativeTime(notification.date)}</p>
      </div>
    </button>
  );
}
