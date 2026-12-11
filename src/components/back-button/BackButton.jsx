"use client";

import { ArrowRight } from "lucide-react";

export default function BackButton() {
  return (
    <button
      onClick={() => window.history.back()}
      className="w-full sm:w-auto min-h-12 flex items-center justify-center gap-2 px-7 py-3 rounded-lg border border-[var(--bg-input)] text-[var(--color-site)] hover:border-[var(--active-text)] hover:text-[var(--active-text)] transition duration-300"
    >
      <ArrowRight size={19} />
      <span>بازگشت به صفحه قبل</span>
    </button>
  );
}