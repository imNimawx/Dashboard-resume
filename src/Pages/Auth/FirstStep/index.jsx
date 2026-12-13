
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

  // Redirect authenticated users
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
    <div>
      <h1>ورود به پنل مدیریت</h1>

      <form onSubmit={handlePassword}>
        <div>
          <label htmlFor="phoneNumber">شماره موبایل</label>
          <input
            type="text"
            id="phoneNumber"
            name="phoneNumber"
            value={phoneNumber}
            onChange={(e) => changePhoneNumber(e.target.value)}
            placeholder="شماره موبایل خود را وارد کنید"
            required
          />
        </div>

        <div>
          <label htmlFor="password">رمز عبور</label>
          <input
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="رمز عبور خود را وارد کنید"
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "در حال ورود..." : "ورود"}
        </button>

        <button
          type="button"
          onClick={() => changePage("forget")}
        >
          فراموشی رمز عبور
        </button>
      </form>
    </div>
  );
}
