import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import FetchData from "../../../Utils/FetchData";
import notify from "../../../Utils/Notify";
import { login } from "../../../Store/Slices/AuthSlice/AuthSlice";

export default function FirstStep({
  changePage,
  phoneNumber,
  changePhoneNumber,
}) {
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { token } = useSelector((state) => state.auth);

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  const handlePassword = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await FetchData("auth/login-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          password,
          phoneNumber,
        }),
      });

      if (
        result?.success &&
        (result.data?.user?.role === "admin" ||
          result.data?.user?.role === "superAdmin")
      ) {
        dispatch(login(result.data));
        notify("success", result.message);
        navigate("/dashboard");
      } else {
        if (
          result?.data?.user?.role !== "admin" &&
          result?.data?.user?.role !== "superAdmin"
        ) {
          notify("error", "شما اجازه دسترسی به پنل مدیریت را ندارید");
        } else {
          notify("error", result?.message || "ورود ناموفق بود");
        }
      }
    } catch (error) {
      console.log(error);
      notify("error", error.message || "خطایی هنگام ورود رخ داد");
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
            ورود به پنل مدیریت
          </h1>
          <p className="text-sm text-text-muted">
            برای ادامه، اطلاعات حساب کاربری خود را وارد کنید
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
              value={phoneNumber}
              onChange={(e) => changePhoneNumber(e.target.value)}
              placeholder="شماره موبایل خود را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              dir="ltr"
              style={{ textAlign: "left" }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-medium text-text">
              رمز عبور
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="رمز عبور خود را وارد کنید"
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
            {loading ? "در حال ورود..." : "ورود"}
          </button>

          <button
            type="button"
            onClick={() => changePage("forget")}
            className="w-full text-sm font-medium text-primary hover:text-primary-hover transition-colors mt-2"
          >
            فراموشی رمز عبور؟
          </button>
        </form>
      </div>
    </div>
  );
}