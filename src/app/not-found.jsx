"use client";

import Link from "next/link";
import { SearchX, Home } from "lucide-react";
import BackButton from "@/components/back-button/BackButton";

export default function NotFound() {
  return (
    <main className="min-h-[75vh] flex items-center justify-center px-4 py-12 sm:py-16 bg-[var(--background)]">
      <div className="w-full max-w-xl text-center">

        {/* Illustration */}
        <div className="relative mb-8">
          <span className="block text-[120px] sm:text-[160px] md:text-[180px] leading-none font-black text-[var(--active-text)] opacity-15">
            404
          </span>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[var(--active-text)]/10 flex items-center justify-center text-[var(--active-text)]">
              <SearchX size={44} strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-xl sm:text-2xl font-bold text-[var(--foreground)] mb-4">
          چنین صفحه‌ای یافت نشد!
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base leading-8 text-[var(--global-text)] mb-8 max-w-md mx-auto">
          متأسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد.
          ممکن است آدرس آن تغییر کرده یا صفحه حذف شده باشد.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">

          <Link
            href="/"
            className="w-full sm:w-auto min-h-12 flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[var(--active-text)] text-white hover:opacity-90 transition duration-300"
          >
            <Home size={19} />
            <span>بازگشت به صفحه اصلی</span>
          </Link>

          <BackButton />

        </div>

        {/* Footer */}
        <div className="mt-10 sm:mt-12 pt-5 border-t border-[var(--bg-input)]">
          <span className="text-xs sm:text-sm text-[var(--global-text)]">
            پوشانا | تجربه‌ای متفاوت از خرید آنلاین
          </span>
        </div>

      </div>
    </main>
  );
}
