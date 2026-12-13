import React, { useEffect, useState } from "react";
import useFormFields from "../../../Hooks/useFormFields";
import FetchData from "../../../Utils/FetchData";
import notify from "../../../Utils/Notify";

export default function ForgetPass({
  changePage,
  phoneNumber,
  changePhoneNumber,
}) {
  const [loading, setLoading] = useState(false);
  const [resendTime, setResendTime] = useState(0);

  const [fields, handleChange, setFields] = useFormFields({
    phoneNumber: phoneNumber || "",
    code: "",
    newPassword: "",
    confirmPassword: "",
  });

  const formatTime = () => {
    const min = Math.floor(resendTime / 60);
    const sec = resendTime % 60;

    return `${min}:${sec < 10 ? "0" + sec : sec}`;
  };

  useEffect(() => {
    if (resendTime <= 0) return;

    const timer = setInterval(() => {
      setResendTime((s) => s - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [resendTime]);

  const sendOTP = async () => {
    setLoading(true);

    try {
      const sendTime = await FetchData("auth/resend-code", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phoneNumber: fields.phoneNumber,
        }),
      });

      notify(sendTime.success ? "success" : "error", sendTime.message);

      if (sendTime.success) {
        setResendTime(120);
      }
    } catch (error) {
      console.log(error);
      notify("error", error.message || "خطا در ارسال کد");
    } finally {
      setLoading(false);
    }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await FetchData("auth/forget-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(fields),
      });

      notify(result.success ? "success" : "error", result.message);

      if (result.success) {
        changePhoneNumber(fields.phoneNumber);
        changePage("first");
      }
    } catch (error) {
      console.log(error);
      notify("error", error.message || "خطا در تغییر رمز عبور");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      dir="rtl"
      className="relative min-h-screen flex items-center justify-center bg-background p-4 font-sans overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-primary/10 rounded-full blur-[100px] sm:blur-[150px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-[420px] bg-surface rounded-card shadow-[0_20px_60px_-15px_rgba(79,70,229,0.2)] dark:shadow-[0_20px_60px_-15px_rgba(99,102,241,0.1)] border border-border p-8 sm:p-10 overflow-hidden">
        
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-70"></div>

        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-text mb-2">
            فراموشی رمز عبور
          </h1>
          <p className="text-sm text-text-muted">
            اطلاعات زیر را برای بازیابی رمز عبور تکمیل کنید
          </p>
        </div>

        <form onSubmit={handlePassword} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="phoneNumber" className="text-sm font-medium text-text">
              شماره موبایل
            </label>
            <input
              type="text"
              id="phoneNumber"
              name="phoneNumber"
              value={fields.phoneNumber}
              onChange={handleChange}
              placeholder="شماره موبایل خود را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              dir="ltr"
              style={{ textAlign: "left" }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="code" className="text-sm font-medium text-text">
              کد تأیید
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                id="code"
                name="code"
                value={fields.code}
                onChange={handleChange}
                placeholder="کد ارسال شده"
                required
                className="flex-1 w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                dir="ltr"
                style={{ textAlign: "left" }}
              />
              <button
                type="button"
                onClick={sendOTP}
                disabled={loading || resendTime > 0}
                className="shrink-0 bg-primary-soft text-primary border border-primary/20 hover:bg-primary/10 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {resendTime > 0 ? formatTime() : "دریافت کد"}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="newPassword" className="text-sm font-medium text-text">
              رمز عبور جدید
            </label>
            <input
              type="password"
              id="newPassword"
              name="newPassword"
              value={fields.newPassword}
              onChange={handleChange}
              placeholder="رمز عبور جدید خود را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              dir="ltr"
              style={{ textAlign: "left" }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="confirmPassword" className="text-sm font-medium text-text">
              تکرار رمز عبور
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={fields.confirmPassword}
              onChange={handleChange}
              placeholder="تکرار رمز عبور جدید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              dir="ltr"
              style={{ textAlign: "left" }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-medium transition-all duration-300 shadow-md shadow-primary/20 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 mt-2"
          >
            {loading ? "در حال پردازش..." : "تغییر رمز عبور"}
          </button>

          <button
            type="button"
            onClick={() => changePage("first")}
            className="w-full text-sm font-medium text-text-muted hover:text-primary transition-colors mt-1"
          >
            بازگشت به صفحه ورود
          </button>
        </form>
      </div>
    </div>
  );
}