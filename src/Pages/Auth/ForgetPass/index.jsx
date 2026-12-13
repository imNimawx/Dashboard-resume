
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

  // OTP resend countdown
  useEffect(() => {
    if (resendTime <= 0) return;

    const timer = setInterval(() => {
      setResendTime((s) => s - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [resendTime]);

  // Send OTP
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

  // Reset password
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
    <div>
      <h1>فراموشی رمز عبور</h1>

      <form onSubmit={handlePassword}>
        <div>
          <label htmlFor="phoneNumber">شماره موبایل</label>
          <input
            type="text"
            id="phoneNumber"
            name="phoneNumber"
            value={fields.phoneNumber}
            onChange={handleChange}
            placeholder="شماره موبایل خود را وارد کنید"
            required
          />
        </div>

        <div>
          <label htmlFor="code">کد تأیید</label>
          <input
            type="text"
            id="code"
            name="code"
            value={fields.code}
            onChange={handleChange}
            placeholder="کد تأیید را وارد کنید"
            required
          />
        </div>

        <button
          type="button"
          onClick={sendOTP}
          disabled={loading || resendTime > 0}
        >
          {resendTime > 0
            ? `ارسال مجدد کد (${formatTime()})`
            : "دریافت کد تأیید"}
        </button>

        <div>
          <label htmlFor="newPassword">رمز عبور جدید</label>
          <input
            type="password"
            id="newPassword"
            name="newPassword"
            value={fields.newPassword}
            onChange={handleChange}
            placeholder="رمز عبور جدید"
            required
          />
        </div>

        <div>
          <label htmlFor="confirmPassword">تکرار رمز عبور</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={fields.confirmPassword}
            onChange={handleChange}
            placeholder="تکرار رمز عبور"
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "در حال پردازش..." : "تغییر رمز عبور"}
        </button>

        <button
          type="button"
          onClick={() => changePage("first")}
        >
          بازگشت به ورود
        </button>
      </form>
    </div>
  );
}
