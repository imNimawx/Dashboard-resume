
import FetchData from "@/Utils/FetchData";
import notify from "@/Utils/Notify";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function GetAllUser() {
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [sort, setSort] = useState("-createdAt");
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [count, setCount] = useState(0);

  const fetchUsers = async () => {
    setLoading(true);

    const result = await FetchData(
      `users?page=${page}&limit=${limit}&sort=${sort}${
        search ? `&search=${search}` : ""
      }`,
      {
        method: "GET",
        headers: {
          authorization: `bearer ${token}`,
        },
      }
    );

    if (result.success) {
      setUsers(result.data);
      setCount(result.results);
    } else {
      notify("error", result.message);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, [page, limit, sort, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-text">کاربران</h1>
          <p className="text-sm text-text-muted mt-1">
            مدیریت کاربران فروشگاه
          </p>
        </div>

        <div className="text-sm text-text-muted">
          تعداد کاربران: {count}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="جستجو بر اساس شماره موبایل یا نام..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full sm:flex-1 rounded-lg border border-border bg-surface px-4 py-2.5 text-text outline-none focus:border-primary"
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-lg border border-border bg-surface px-4 py-2.5 text-text outline-none"
        >
          <option value="-createdAt">جدیدترین</option>
          <option value="createdAt">قدیمی‌ترین</option>
          <option value="fullName">نام صعودی</option>
          <option value="-fullName">نام نزولی</option>
        </select>

        <select
          value={limit}
          onChange={(e) => {
            setLimit(e.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-border bg-surface px-4 py-2.5 text-text outline-none"
        >
          <option value={10}>10 کاربر</option>
          <option value={20}>20 کاربر</option>
          <option value={50}>50 کاربر</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full text-sm text-right">
          <thead className="bg-primary-soft text-text-muted">
            <tr>
              <th className="p-4">ردیف</th>
              <th className="p-4">نام و نام خانوادگی</th>
              <th className="p-4">شماره موبایل</th>
              <th className="p-4">نقش</th>
              <th className="p-4">وضعیت</th>
              <th className="p-4">عملیات</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-text-muted">
                  در حال دریافت اطلاعات...
                </td>
              </tr>
            ) : users.length > 0 ? (
              users.map((user, index) => (
                <tr
                  key={user._id}
                  className="border-t border-border text-text"
                >
                  <td className="p-4">
                    {(page - 1) * limit + index + 1}
                  </td>

                  <td className="p-4">
                    {user.fullName || "—"}
                  </td>

                  <td className="p-4" dir="ltr">
                    {user.phoneNumber}
                  </td>

                  <td className="p-4">
                    {user.role}
                  </td>

                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        user.isActive
                          ? "bg-green-500/10 text-green-500"
                          : "bg-red-500/10 text-red-500"
                      }`}
                    >
                      {user.isActive ? "فعال" : "غیرفعال"}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() =>
                        navigate(`/dashboard/users/update/${user._id}`)
                      }
                      className="rounded-lg bg-primary px-4 py-2 text-white transition hover:opacity-90"
                    >
                      ویرایش
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-6 text-center text-text-muted">
                  کاربری پیدا نشد.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          disabled={page === 1}
          onClick={() => setPage((prev) => prev - 1)}
          className="rounded-lg border border-border px-4 py-2 text-text disabled:opacity-40"
        >
          قبلی
        </button>

        <span className="text-sm text-text-muted">
          صفحه {page} از {Math.max(1, Math.ceil(count / limit))}
        </span>

        <button
          disabled={page >= Math.ceil(count / limit)}
          onClick={() => setPage((prev) => prev + 1)}
          className="rounded-lg border border-border px-4 py-2 text-text disabled:opacity-40"
        >
          بعدی
        </button>
      </div>
    </div>
  );
}
