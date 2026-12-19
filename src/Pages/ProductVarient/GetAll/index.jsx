
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import FetchData from "../../../Utils/FetchData";
import notify from "../../../Utils/Notify";
import { Search, Edit2, Trash2, PackageOpen } from "lucide-react";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export default function GetAllProductVarient() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [productVarients, setProductVarients] = useState([]);
  const [countOfProductVarients, setCountOfProductVarients] = useState(0);
  const [sort, setSort] = useState("-createdAt");
  const [productId, setProductId] = useState("");
  const [variantId, setVariantId] = useState("");
  const [loading, setLoading] = useState(false);

  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const fetchProductVarients = async () => {
    setLoading(true);

    try {
      const result = await FetchData(
        `product-variant?page=${page}&limit=${limit}&sort=${sort}${
          productId ? `&productId=${productId}` : ""
        }${variantId ? `&variantId=${variantId}` : ""}`,
        {
          method: "GET",
          headers: {
            authorization: `bearer ${token}`,
          },
        }
      );

      if (result.success) {
        setProductVarients(result.data);
        setCountOfProductVarients(result.results);
      } else {
        notify("error", result.message);
      }
    } catch (error) {
      console.log(error);
      notify("error", "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductVarients();
  }, [page, limit, sort, productId, variantId]);

  const handleRemove = async (id) => {
    const result = await FetchData(`product-variant/${id}`, {
      method: "DELETE",
      headers: {
        authorization: `bearer ${token}`,
      },
    });

    if (result.success) {
      notify("success", result.message);
      fetchProductVarients();
    } else {
      notify("error", result.message);
    }
  };

  const totalPages = Math.ceil(countOfProductVarients / limit);

  return (
    <div
      dir="rtl"
      className="w-full max-w-7xl mx-auto font-sans py-4 sm:py-8 px-4 sm:px-0"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-s-4 border-primary ps-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-text">
            همه تنوع محصولات
          </h2>
          <p className="text-sm text-text-muted mt-1">
            مدیریت و مشاهده تنوع‌های ثبت شده محصولات
          </p>
        </div>

        <button
          onClick={() => navigate("/dashboard/product-variant/create")}
          className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 shadow-md shadow-primary/20 hover:-translate-y-0.5"
        >
          ایجاد تنوع جدید
        </button>
      </div>

      <div className="flex flex-col md:flex-row flex-wrap items-stretch md:items-end gap-4 p-4 sm:p-5 mb-6 rounded-2xl bg-surface border border-border shadow-sm">
        <div className="flex flex-col gap-1.5 flex-1">
          <label className="text-sm font-medium text-text">
            شناسه محصول
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-text-muted">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="Product ID"
              value={productId}
              onChange={(e) => {
                setProductId(e.target.value);
                setPage(1);
              }}
              className="w-full bg-background border border-border rounded-xl ps-10 pe-4 py-2.5 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 flex-1">
          <label className="text-sm font-medium text-text">
            شناسه تنوع
          </label>
          <input
            type="text"
            placeholder="Variant ID"
            value={variantId}
            onChange={(e) => {
              setVariantId(e.target.value);
              setPage(1);
            }}
            className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5 w-full md:w-48">
          <label className="text-sm font-medium text-text">
            مرتب‌سازی
          </label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full bg-background border border-border text-text text-sm rounded-xl focus:ring-2 focus:ring-primary focus:border-primary block p-2.5 outline-none transition-all cursor-pointer"
          >
            <option value="-createdAt">جدیدترین</option>
            <option value="createdAt">قدیمی‌ترین</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5 w-full md:w-32">
          <label className="text-sm font-medium text-text">
            تعداد در صفحه
          </label>
          <select
            value={limit}
            onChange={(e) => {
              setLimit(e.target.value);
              setPage(1);
            }}
            className="w-full bg-background border border-border text-text text-sm rounded-xl focus:ring-2 focus:ring-primary focus:border-primary block p-2.5 outline-none transition-all cursor-pointer"
          >
            <option value={10}>۱۰ عدد</option>
            <option value={20}>۲۰ عدد</option>
            <option value={50}>۵۰ عدد</option>
          </select>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <p className="text-primary font-bold animate-pulse text-lg">
              در حال دریافت اطلاعات...
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-background/50">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-bold text-text-muted">
                    شناسه محصول
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-text-muted">
                    شناسه تنوع
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-text-muted">
                    قیمت
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-text-muted">
                    درصد تخفیف
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-text-muted">
                    قیمت با تخفیف
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-text-muted">
                    موجودی
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-text-muted">
                    عملیات
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border bg-surface">
                {productVarients?.length > 0 ? (
                  productVarients.map((productVarient) => (
                    <tr
                      key={productVarient._id}
                      className="hover:bg-background/50 transition-colors group"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-xs text-text-muted">
                          {productVarient.productId}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-xs text-text-muted">
                          {productVarient.variantId}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-bold text-text">
                          {productVarient.price}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-text">
                          {productVarient.discountPercent}%
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-bold text-success">
                          {productVarient.priceAfterDiscount}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-text">
                          {productVarient.quantity}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              navigate(
                                `/dashboard/product-variant/update/${productVarient._id}`
                              )
                            }
                            className="p-2 bg-primary-soft text-primary hover:bg-primary hover:text-white rounded-lg transition-all duration-300"
                            title="ویرایش"
                          >
                            <Edit2 size={16} />
                          </button>

                          <button
                            onClick={() => handleRemove(productVarient._id)}
                            className="p-2 bg-error/10 text-error hover:bg-error hover:text-white rounded-lg transition-all duration-300"
                            title="حذف"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="px-6 py-20 text-center">
                      <div className="flex flex-col items-center justify-center gap-3 text-text-muted">
                        <PackageOpen size={48} className="opacity-20" />
                        <p className="text-lg">
                          هیچ تنوعی برای محصول یافت نشد
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-8 flex justify-center pb-8 sm:pb-0">
          <Pagination>
            <PaginationContent className="bg-surface border border-border p-1.5 rounded-xl shadow-sm gap-1">
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (page > 1) setPage(page - 1);
                  }}
                  className={`text-text hover:bg-primary-soft hover:text-primary transition-all rounded-lg px-3 py-2 ${
                    page === 1
                      ? "pointer-events-none opacity-40"
                      : "cursor-pointer"
                  }`}
                />
              </PaginationItem>

              {Array.from({ length: totalPages }, (_, index) => (
                <PaginationItem key={index}>
                  <PaginationLink
                    href="#"
                    isActive={page === index + 1}
                    onClick={(e) => {
                      e.preventDefault();
                      setPage(index + 1);
                    }}
                    className={`w-9 h-9 flex items-center justify-center text-sm font-bold rounded-lg transition-all duration-300 border-none ${
                      page === index + 1
                        ? "bg-primary text-white hover:bg-primary-hover hover:text-white shadow-md shadow-primary/30"
                        : "text-text hover:bg-primary-soft hover:text-primary"
                    }`}
                  >
                    {(index + 1).toLocaleString("fa-IR")}
                  </PaginationLink>
                </PaginationItem>
              ))}

              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (page < totalPages) setPage(page + 1);
                  }}
                  className={`text-text hover:bg-primary-soft hover:text-primary transition-all rounded-lg px-3 py-2 ${
                    page === totalPages
                      ? "pointer-events-none opacity-40"
                      : "cursor-pointer"
                  }`}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
}
