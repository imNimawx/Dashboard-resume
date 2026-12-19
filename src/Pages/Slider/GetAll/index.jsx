
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import FetchData from "@/Utils/FetchData";
import notify from "@/Utils/Notify";

export default function GetAllSlider() {
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [sliders, setSliders] = useState([]);
  const [countOfSliders, setCountOfSliders] = useState(0);
  const [sort, setSort] = useState("-createdAt");
  const [search, setSearch] = useState("");
  const [isPublished, setIsPublished] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchSliders = async () => {
    setLoading(true);

    try {
      const result = await FetchData(
        `sliders?page=${page}&limit=${limit}&sort=${sort}${search ? `&search=${search}` : ""}${isPublished !== "" ? `&isPublished=${isPublished}` : ""}`,
        {
          headers: {
            authorization: `bearer ${token}`,
          },
        }
      );

      if (result.success) {
        setSliders(result.data);
        setCountOfSliders(result.results);
      }
    } catch (error) {
      notify("خطا در دریافت اسلایدرها", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSliders();
  }, [page, limit, sort, search, isPublished]);

  const handleDelete = async (id) => {
    if (!confirm("آیا از حذف این اسلایدر مطمئن هستید؟")) return;

    try {
      const result = await FetchData(`sliders/${id}`, {
        method: "DELETE",
        headers: {
          authorization: `bearer ${token}`,
        },
      });

      if (result.success) {
        notify("اسلایدر با موفقیت حذف شد", "success");
        fetchSliders();
      }
    } catch (error) {
      notify("خطا در حذف اسلایدر", "error");
    }
  };

  return (
    <div className="w-full p-5">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-text">اسلایدرها</h2>

        <button
          onClick={() => navigate("/dashboard/slider/create")}
          className="rounded-lg bg-primary px-5 py-2.5 text-white transition hover:opacity-90"
        >
          افزودن اسلایدر
        </button>
      </div>

      <div className="mb-5 grid grid-cols-1 gap-4 rounded-xl border border-border bg-surface p-5 md:grid-cols-3">
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="جستجوی عنوان..."
          className="rounded-lg border border-border bg-background p-3 text-text outline-none focus:border-primary"
        />

        <select
          value={isPublished}
          onChange={(e) => {
            setIsPublished(e.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-border bg-background p-3 text-text outline-none focus:border-primary"
        >
          <option value="">همه وضعیت‌ها</option>
          <option value="true">منتشر شده</option>
          <option value="false">منتشر نشده</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-lg border border-border bg-background p-3 text-text outline-none focus:border-primary"
        >
          <option value="-createdAt">جدیدترین</option>
          <option value="createdAt">قدیمی‌ترین</option>
          <option value="title">عنوان صعودی</option>
          <option value="-title">عنوان نزولی</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[900px] text-right">
          <thead className="border-b border-border bg-background text-text-muted">
            <tr>
              <th className="p-4">تصویر</th>
              <th className="p-4">عنوان</th>
              <th className="p-4">لینک خارجی</th>
              <th className="p-4">مسیر داخلی</th>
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
            ) : sliders.length > 0 ? (
              sliders.map((slider) => (
                <tr
                  key={slider._id}
                  className="border-b border-border text-text"
                >
                  <td className="p-4">
                    <img
                      src={`${import.meta.env.VITE_BASE_FILE}${slider.image}`}
                      alt={slider.title}
                      className="h-14 w-24 rounded-lg object-cover"
                    />
                  </td>

                  <td className="p-4">{slider.title}</td>
                  <td className="p-4 max-w-[200px] truncate">{slider.href}</td>
                  <td className="p-4 max-w-[200px] truncate">{slider.path}</td>

                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        slider.isPublished
                          ? "bg-green-500/10 text-green-500"
                          : "bg-red-500/10 text-red-500"
                      }`}
                    >
                      {slider.isPublished ? "منتشر شده" : "منتشر نشده"}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          navigate(`/dashboard/slider/update/${slider._id}`)
                        }
                        className="rounded-lg bg-primary-soft px-3 py-2 text-primary"
                      >
                        ویرایش
                      </button>

                      <button
                        onClick={() => handleDelete(slider._id)}
                        className="rounded-lg bg-red-500/10 px-3 py-2 text-red-500"
                      >
                        حذف
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-6 text-center text-text-muted">
                  اسلایدری پیدا نشد.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm text-text-muted">
          تعداد کل اسلایدرها: {countOfSliders}
        </div>

        <div className="flex items-center gap-3">
          <button
            disabled={page === 1}
            onClick={() => setPage((prev) => prev - 1)}
            className="rounded-lg border border-border px-4 py-2 text-text disabled:opacity-40"
          >
            قبلی
          </button>

          <span className="text-sm text-text">
            صفحه {page} از {Math.max(1, Math.ceil(countOfSliders / limit))}
          </span>

          <button
            disabled={page >= Math.ceil(countOfSliders / limit)}
            onClick={() => setPage((prev) => prev + 1)}
            className="rounded-lg border border-border px-4 py-2 text-text disabled:opacity-40"
          >
            بعدی
          </button>
        </div>
      </div>
    </div>
  );
}
