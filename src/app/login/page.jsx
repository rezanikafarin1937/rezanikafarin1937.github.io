"use client";

import { useState } from "react";
import Cookie from "js-cookie";
import Container from "@/components/container/Container";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    router.push("/register");

    // اگر به سرور وصل شد از کد زیر استفاده کن
    // e.preventDefault();

    // if (!username.trim() || !password) {
    //   setError("لطفاً نام کاربری و رمز عبور را وارد کنید.");
    //   return;
    // }

    // setLoading(true);
    // setError("");

    // try {
    //   const res = await fetch("/api/login", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({
    //       username: username.trim(),
    //       password,
    //     }),
    //   });

    //   const data = await res.json();

    //   if (res.status === 404) {
    //     router.push(
    //       `/register?username=${encodeURIComponent(username.trim())}`
    //     );
    //     return;
    //   }

    //   if (!res.ok) {
    //     setError(data.message || "نام کاربری یا رمز عبور اشتباه است.");
    //     return;
    //   }

    //   if (!data.token) {
    //     setError("توکن ورود از سرور دریافت نشد.");
    //     return;
    //   }

    //   Cookie.set("token", data.token, {
    //     expires: 1,
    //     sameSite: "lax",
    //     secure: process.env.NODE_ENV === "production",
    //   });

    //   router.replace("/store");

    // } catch (error) {
    //   console.error("Login Error:", error);
    //   setError("این سایت صرفاً یک نمونه‌کار است و به سرور متصل نیست.");
    // } finally {
    //   setLoading(false);
    // }
  };

  return (
    <Container>
      <div
        dir="rtl"
        className="flex min-h-[75vh] items-center justify-center py-10"
      >
        <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#f1e4e3] bg-[var(--background)] shadow-lg">
          {/* سربرگ فرم */}
          <div className="border-b border-[#f1e4e3] bg-[#fff8f7] px-6 py-8 text-center">
            <h1 className="text-3xl font-black tracking-wide text-[var(--foreground)]">
              پوشانا
            </h1>

            <p className="mt-2 text-sm text-[var(--global-text)]">
              استایل خاص خودت را انتخاب کن
            </p>

            <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-[var(--active-text)]" />
          </div>

          {/* فرم ورود */}
          <form onSubmit={handleLogin} className="space-y-5 p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-[var(--color-site)]">
                ورود به حساب کاربری
              </h2>

              <p className="mt-2 text-sm text-[var(--global-text)]">
                برای ادامه خرید وارد حساب خود شوید.
              </p>
            </div>

            {/* نام کاربری */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--color-site)]">
                نام کاربری
              </label>

              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="نام کاربری خود را وارد کنید"
                autoComplete="username"
                required
                className="w-full rounded-lg border border-[#dedede] bg-[var(--bg-input)] px-4 py-3 text-sm text-[var(--color-site)] outline-none transition placeholder:text-[var(--global-text)] focus:border-[var(--color-site-two)] focus:bg-white focus:ring-2 focus:ring-[#489fdf33]"
              />
            </div>

            {/* رمز عبور */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--color-site)]">
                رمز عبور
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="رمز عبور خود را وارد کنید"
                autoComplete="current-password"
                required
                className="w-full rounded-lg border border-[#dedede] bg-[var(--bg-input)] px-4 py-3 text-sm text-[var(--color-site)] outline-none transition placeholder:text-[var(--global-text)] focus:border-[var(--color-site-two)] focus:bg-white focus:ring-2 focus:ring-[#489fdf33]"
              />
            </div>

            {/* پیام خطا */}
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-[#f3c7c5] bg-[#fff1f0] px-4 py-3 text-sm text-[var(--info-product)]"
              >
                {error}
              </div>
            )}

            {/* دکمه ورود */}
            <button
              type="submit"
              disabled={loading}
              // onClick={() => router.push("/register")}
              className="w-full rounded-lg bg-[var(--bg-btn)] py-3 font-bold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "در حال ورود..." : "ورود به حساب کاربری"}
            </button>

            {/* ثبت نام */}
            <div className="border-t border-[#eeeeee] pt-5 text-center">
              <p className="text-sm text-[var(--global-text)]">
                هنوز در پوشانا ثبت‌نام نکرده‌اید؟
              </p>

              <button
                type="button"
                onClick={() => router.push("/register")}
                className="mt-2 font-bold text-[var(--active-text)] transition hover:opacity-75"
              >
                ایجاد حساب کاربری
              </button>
            </div>
          </form>
        </div>
      </div>
    </Container>
  );
}
