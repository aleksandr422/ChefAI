import { useEffect } from "react";
import { useAppStore } from "@core/store/useAppStore";

export function Toast() {
  const toast = useAppStore((s) => s.toast);
  const clearToast = useAppStore((s) => s.clearToast);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(clearToast, 2500);
    return () => window.clearTimeout(timer);
  }, [toast, clearToast]);

  if (!toast) return null;

  return (
    <div key={toast.id} className="global-toast" role="status" aria-live="polite">
      <span className="global-toast-icon">✓</span>
      {toast.message}
    </div>
  );
}
