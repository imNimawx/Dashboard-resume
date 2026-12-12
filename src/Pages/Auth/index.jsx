
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import useFormFields from "../../Hooks/useFormFields";
import FetchData from "../../Utils/FetchData";
import notify from "../../Utils/Notify";
import { login } from "../../Store/Slices/AuthSlice/AuthSlice";

export default function Auth() {
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [fields, handleChange, setFields] = useFormFields({
    phoneNumber: "",
    password: "",
  });

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await FetchData("auth/login-password", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(fields),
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

        setFields({
          phoneNumber: "",
          password: "",
        });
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

      <form onSubmit={handleSubmit}>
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
          <label htmlFor="password">رمز عبور</label>
          <input
            type="password"
            id="password"
            name="password"
            value={fields.password}
            onChange={handleChange}
            placeholder="رمز عبور خود را وارد کنید"
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "در حال ورود..." : "ورود به پنل"}
        </button>
      </form>
    </div>
  );
}
