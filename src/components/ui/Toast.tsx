import { useEffect } from "react";

export function Toast({
  type,
  msg,
  onClose,
}: {
  type: "success" | "error";
  msg: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 right-6 z-[60] px-5 py-4 rounded-2xl shadow-2xl border backdrop-blur
        ${type === "success"
          ? "border-green-500/40 bg-zinc-900/90 text-green-400"
          : "border-red-500/40 bg-zinc-900/90 text-red-400"}`}
    >
      {msg}
    </div>
  );
}