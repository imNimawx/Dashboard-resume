import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import FetchData from "../../../Utils/FetchData";
import notify from "../../../Utils/Notify";
import { Search, MessageCircle, PackageOpen, Eye, EyeOff } from "lucide-react";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export default function GetAllComments() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [comments, setComments] = useState([]);
  const [countOfComments, setCountOfComments] = useState(0);
  const [sort, setSort] = useState("-createdAt");
  const [search, setSearch] = useState("");
  const [productId, setProductId] = useState("");
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);

  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const fetchComments = async () => {
    setLoading(true);

    try {
      const result = await FetchData(
        `comments?page=${page}&limit=${limit}&sort=${sort}${
          search ? `&search=${search}` : ""
        }${productId ? `&productId=${productId}` : ""}${
          userId ? `&userId=${userId}` : ""
        }`,
        {
          method: "GET",
          headers: {
            authorization: `bearer ${token}`,
          },
        },
      );

      if (result.success) {
        setComments(result.data);
        setCountOfComments(result.count);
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
    fetchComments();
  }, [page, limit, search, sort, productId, userId]);

  const handlePublish = async (id) => {
    const comment = comments.find((item) => item._id === id);

    const result = await FetchData(`comments/${id}`, {
      method: "PATCH",
      headers: {
        authorization: `bearer ${token}`,
      },
      body: JSON.stringify({
        isPublished: !comment.isPublished,
      }),
    });

    if (result.success) {
      notify("success", result.message);
      fetchComments();
    } else {
      notify("error", result.message);
    }
  };

  const totalPages = Math.ceil(countOfComments / limit);

  return (
    <div
      dir="rtl"
      className="w-full max-w-7xl mx-auto font-sans py-4 sm:py-8 px-4 sm:px-0"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-s-4 border-primary ps-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-text">
            همه کامنت‌ها
          </h2>
          <p className="text-sm text-text-muted mt-1">
            مدیریت و مشاهده نظرات کاربران
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row flex-wrap items-stretch md:items-end gap-4 p-4 sm:p-5 mb-6 rounded-2xl bg-surface border border-border shadow-sm">
        <div className="flex flex-col gap-1.5 flex-1">
          <label className="text-sm font-medium text-text">جستجو</label>
          <div className="relative">
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-text-muted">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="جستجوی کامنت..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full bg-background border border-border rounded-xl ps-10 pe-4 py-2.5 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 w-full md:w-48">
          <label className="text-sm font-medium text-text">شناسه محصول</label>
          <input
            type="text"
            value={productId}
            onChange={(e) => {
              setProductId(e.target.value);
              setPage(1);
            }}
            placeholder="Product ID"
            className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm text-text outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex flex-col gap-1.5 w-full md:w-48">
          <label className="text-sm font-medium text-text">شناسه کاربر</label>
          <input
            type="text"
            value={userId}
            onChange={(e) => {
              setUserId(e.target.value);
              setPage(1);
            }}
            placeholder="User ID"
            className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm text-text outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex flex-col gap-1.5 w-full md:w-48">
          <label className="text-sm font-medium text-text">مرتب‌سازی</label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full bg-background border border-border text-text text-sm rounded-xl p-2.5 outline-none cursor-pointer"
          >
            <option value="-createdAt">جدیدترین</option>
            <option value="createdAt">قدیمی‌ترین</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5 w-full md:w-32">
          <label className="text-sm font-medium text-text">تعداد در صفحه</label>
          <select
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(1);
            }}
            className="w-full bg-background border border-border text-text text-sm rounded-xl p-2.5 outline-none cursor-pointer"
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
                    متن کامنت
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-text-muted">
                    کاربر
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-text-muted">
                    محصول
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-text-muted">
                    وضعیت
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-text-muted">
                    عملیات
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border bg-surface">
                {comments?.length > 0 ? (
                  comments.map((comment) => (
                    <tr
                      key={comment._id}
                      className="hover:bg-background/50 transition-colors group"
                    >
                      <td className="px-6 py-4 max-w-xs">
                        <span className="text-sm font-medium text-text line-clamp-2">
                          {comment.text || comment.comment}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-sm text-text">
                        {comment.userId?.fullName ||
                          comment.userId?.phoneNumber ||
                          "-"}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-sm text-text">
                        {comment.productId?.title || "-"}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`text-xs font-bold px-2.5 py-1.5 rounded-lg border ${
                            comment.isPublished
                              ? "bg-success/10 text-success border-success/20"
                              : "bg-error/10 text-error border-error/20"
                          }`}
                        >
                          {comment.isPublished ? "منتشر شده" : "منتشر نشده"}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              navigate(
                                `/dashboard/comments/replay/${comment._id}`,
                              )
                            }
                            className="p-2 bg-primary-soft text-primary hover:bg-primary hover:text-white rounded-lg transition-all duration-300"
                            title="پاسخ به کامنت"
                          >
                            <MessageCircle size={16} />
                          </button>

                          <button
                            onClick={() => handlePublish(comment._id)}
                            className="p-2 bg-success/10 text-success hover:bg-success hover:text-white rounded-lg transition-all duration-300"
                            title={
                              comment.isPublished ? "لغو انتشار" : "انتشار"
                            }
                          >
                            {comment.isPublished ? (
                              <EyeOff size={16} />
                            ) : (
                              <Eye size={16} />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-20 text-center">
                      <div className="flex flex-col items-center justify-center gap-3 text-text-muted">
                        <PackageOpen size={48} className="opacity-20" />
                        <p className="text-lg">هیچ کامنتی یافت نشد</p>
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
