
import FetchData from "@/Utils/FetchData";
import notify from "@/Utils/Notify";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateUser() {
  const { token } = useSelector((state) => state.auth);
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState({
    _id: "",
    phoneNumber: "",
    fullName: "",
    cartId: null,
    addressIds: [],
    favoriteProductIds: [],
    BoughtProductIds: [],
    ratedProductIds: [],
    role: "user",
    isActive: true,
    createdAt: "",
    updatedAt: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const result = await FetchData(`users/${id}`, {
        method: "GET",
        headers: {
          authorization: `bearer ${token}`,
        },
      });

      if (result.success) {
        setUser(result.data[0]);
      } else {
        notify("error", result.message);
      }
    })();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const result = await FetchData(`users/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        authorization: `bearer ${token}`,
      },
      body: JSON.stringify({
        fullName: user.fullName,
        role: user.role,
        isActive: user.isActive,
      }),
    });

    if (result.success) {
      notify("success", result.message);
      navigate("/dashboard/users");
    } else {
      notify("error", result.message);
    }

    setLoading(false);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-xl font-bold text-text">ویرایش کاربر</h1>
        <p className="mt-1 text-sm text-text-muted">
          اطلاعات کاربر را ویرایش کنید.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border border-border bg-surface p-6"
      >
        <div className="space-y-2">
          <label className="text-sm font-medium text-text">
            شماره موبایل
          </label>

          <input
            type="text"
            value={user.phoneNumber}
            readOnly
            dir="ltr"
            className="w-full rounded-lg border border-border bg-primary-soft px-4 py-3 text-text-muted outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-text">
            نام و نام خانوادگی
          </label>

          <input
            type="text"
            value={user.fullName}
            onChange={(e) =>
              setUser({ ...user, fullName: e.target.value })
            }
            placeholder="نام و نام خانوادگی را وارد کنید"
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-text outline-none focus:border-primary"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-text">
            نقش کاربر
          </label>

          <select
            value={user.role}
            onChange={(e) =>
              setUser({ ...user, role: e.target.value })
            }
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-text outline-none focus:border-primary"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="superAdmin">Super Admin</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-text">
            وضعیت حساب
          </label>

          <select
            value={user.isActive}
            onChange={(e) =>
              setUser({ ...user, isActive: e.target.value === "true" })
            }
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-text outline-none focus:border-primary"
          >
            <option value="true">فعال</option>
            <option value="false">غیرفعال</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-text">
            شناسه سبد خرید
          </label>

          <input
            type="text"
            value={user.cartId || "ندارد"}
            readOnly
            className="w-full rounded-lg border border-border bg-primary-soft px-4 py-3 text-text-muted"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-text">
            شناسه آدرس‌ها
          </label>

          <textarea
            value={user.addressIds.join("\n")}
            readOnly
            className="w-full rounded-lg border border-border bg-primary-soft px-4 py-3 text-text-muted"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-text">
            محصولات مورد علاقه
          </label>

          <textarea
            value={user.favoriteProductIds.join("\n")}
            readOnly
            className="w-full rounded-lg border border-border bg-primary-soft px-4 py-3 text-text-muted"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-text">
            محصولات خریداری شده
          </label>

          <textarea
            value={user.BoughtProductIds.join("\n")}
            readOnly
            className="w-full rounded-lg border border-border bg-primary-soft px-4 py-3 text-text-muted"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-text">
            محصولات امتیاز داده شده
          </label>

          <textarea
            value={user.ratedProductIds.join("\n")}
            readOnly
            className="w-full rounded-lg border border-border bg-primary-soft px-4 py-3 text-text-muted"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-text">
            تاریخ ایجاد حساب
          </label>

          <input
            type="text"
            value={user.createdAt}
            readOnly
            className="w-full rounded-lg border border-border bg-primary-soft px-4 py-3 text-text-muted"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-text">
            آخرین بروزرسانی
          </label>

          <input
            type="text"
            value={user.updatedAt}
            readOnly
            className="w-full rounded-lg border border-border bg-primary-soft px-4 py-3 text-text-muted"
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/dashboard/users")}
            className="rounded-lg border border-border px-5 py-2.5 text-text"
          >
            انصراف
          </button>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-primary px-5 py-2.5 text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "در حال ذخیره..." : "ذخیره تغییرات"}
          </button>
        </div>
      </form>
    </div>
  );
}
