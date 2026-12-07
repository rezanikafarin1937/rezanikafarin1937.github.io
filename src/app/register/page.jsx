
"use client";

import Link from "next/link";
import {
  ShoppingBag,
  ServerOff,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Code2,
} from "lucide-react";

import "./Register.scss";

export default function Register() {
  return (
    <main className="register-page">
      <div className="register-container">

        <div className="register-card">

          <div className="register-decoration decoration-one" />
          <div className="register-decoration decoration-two" />

          <div className="register-icon">
            <ShoppingBag size={36} strokeWidth={1.6} />

            <span>
              <Sparkles size={15} />
            </span>
          </div>

          <div className="register-label">
            <span className="label-dot" />
            اطلاعیه پوشانا
          </div>

          <h1>
            خوش آمدید به
            <span> پوشانا!</span>
          </h1>

          <p className="register-description">
            از حضور شما در فروشگاه پوشانا خوشحالیم.
            این وب‌سایت یک پروژه نمونه‌کار در زمینه طراحی
            و توسعه وب است و در حال حاضر به سرور و
            سیستم مدیریت کاربران متصل نیست.
          </p>

          <div className="register-status">
            <div className="status-icon">
              <ServerOff size={25} />
            </div>

            <div className="status-content">
              <span className="status-title">
                سیستم ثبت‌نام غیرفعال است
              </span>

              <p>
                در نسخه فعلی امکان ایجاد حساب کاربری،
                ورود و ذخیره اطلاعات وجود ندارد.
              </p>
            </div>

            <span className="status-badge">
              Demo
            </span>
          </div>

          <div className="register-info">

            <div className="info-item">
              <ShieldCheck size={21} />
              <span>پروژه نمایشی</span>
            </div>

            <div className="info-item">
              <Code2 size={21} />
              <span>طراحی و توسعه اختصاصی</span>
            </div>

          </div>

          <Link href="/" className="register-button">
            <span>بازگشت به فروشگاه</span>
            <ArrowRight size={19} />
          </Link>

          <div className="register-footer">
            <span>پوشانا</span>
            <span className="footer-divider" />
            <span>یک تجربه نمایشی از فروشگاه آنلاین</span>
          </div>

        </div>

      </div>
    </main>
  );
}
