
import notify from "@/Utils/Notify";
import FetchData from "@/Utils/FetchData";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function GetAllProduct() {
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("-createdAt");
  const [limit, setLimit] = useState(20);
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [count, setCount] = useState(0);

  const fetchProducts = async () => {
    setLoading(true);

    const result = await FetchData(
      `products?page=${page}&limit=${limit}&sort=${sort}${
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
      setProducts(result.data);
      setCount(result.count);
    } else {
      notify("error", result.message);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, [page, sort, limit, search]);

  const handleRemove = async (id) => {
    const result = await FetchData(`products/${id}`, {
      method: "DELETE",
      headers: {
        authorization: `bearer ${token}`,
      },
    });

    if (result.success) {
      notify("success", result.message);
      fetchProducts();
    } else {
      notify("error", result.message);
    }
  };

  const totalPages = Math.ceil(count / limit);

  return (
    <div dir="rtl" className="w-full p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-text">محصولات</h2>
          <p className="text-sm text-text-muted mt-1">
            مدیریت محصولات فروشگاه
          </p>
        </div>

        <button
          onClick={() => navigate("/dashboard/product/create")}
          className="bg-primary hover:bg-primary-hover text-white px-5 py-3 rounded-xl text-sm font-medium transition-all"
        >
          افزودن محصول
        </button>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="جستجوی محصول..."
            className="flex-1 bg-background border border-border rounded-xl px-4 py-3 text-sm text-text outline-none focus:ring-2 focus:ring-primary"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-background border border-border rounded-xl px-4 py-3 text-sm text-text outline-none"
          >
            <option value="-createdAt">جدیدترین</option>
            <option value="createdAt">قدیمی‌ترین</option>
            <option value="title">نام صعودی</option>
            <option value="-title">نام نزولی</option>
          </select>

          <select
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(1);
            }}
            className="bg-background border border-border rounded-xl px-4 py-3 text-sm text-text outline-none"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead className="bg-background text-text-muted">
              <tr>
                <th className="p-4 font-semibold">تصویر</th>
                <th className="p-4 font-semibold">نام محصول</th>
                <th className="p-4 font-semibold">قیمت</th>
                <th className="p-4 font-semibold">وضعیت انتشار</th>
                <th className="p-4 font-semibold">عملیات</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center p-8 text-text-muted">
                    در حال دریافت اطلاعات...
                  </td>
                </tr>
              ) : products.length > 0 ? (
                products.map((product) => (
                  <tr
                    key={product._id}
                    className="border-t border-border hover:bg-background/50 transition-colors"
                  >
                    <td className="p-4">
                      <img
                        src={
                          import.meta.env.VITE_BASE_FILE + product.image
                        }
                        alt={product.title}
                        className="w-14 h-14 rounded-lg object-cover border border-border"
                      />
                    </td>

                    <td className="p-4 font-medium text-text">
                      {product.title}
                    </td>

                    <td className="p-4 text-text">
                      {product.price}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          product.isPublished
                            ? "bg-green-500/10 text-green-600"
                            : "bg-red-500/10 text-red-600"
                        }`}
                      >
                        {product.isPublished ? "منتشر شده" : "منتشر نشده"}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            navigate(
                              `/dashboard/product/update/${product._id}`
                            )
                          }
                          className="bg-primary-soft text-primary px-3 py-2 rounded-lg hover:opacity-80 transition"
                        >
                          ویرایش
                        </button>

                        <button
                          onClick={() => handleRemove(product._id)}
                          className="bg-red-500/10 text-red-600 px-3 py-2 rounded-lg hover:opacity-80 transition"
                        >
                          حذف
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center p-8 text-text-muted">
                    محصولی پیدا نشد
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 border-t border-border">
          <p className="text-sm text-text-muted">
            تعداد محصولات: {count}
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((prev) => prev - 1)}
              className="px-4 py-2 rounded-lg border border-border text-text disabled:opacity-40"
            >
              قبلی
            </button>

            <span className="text-sm text-text">
              صفحه {page} از {totalPages || 1}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage((prev) => prev + 1)}
              className="px-4 py-2 rounded-lg border border-border text-text disabled:opacity-40"
            >
              بعدی
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
