
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import FetchData from "../../../Utils/FetchData";
import notify from "../../../Utils/Notify";
import { UploadCloud } from "lucide-react";

export default function CreateCategory() {
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [isPublished, setIsPublished] = useState(false);
  const [img, setImg] = useState(null);
  const [supCategoryId, setSupCategoryId] = useState(null);

  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let image = "";

      if (img) {
        const formData = new FormData();
        formData.append("file", img);

        const uploadImage = await fetch(
          import.meta.env.VITE_BASE_URL + "upload",
          {
            method: "POST",
            headers: {
              authorization: `bearer ${token}`,
            },
            body: formData,
          },
        );

        const imgData = await uploadImage.json();

        if (imgData.success) {
          image = imgData.data;
        } else {
          notify("error", imgData.message);
          return;
        }
      }

      const result = await FetchData("categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          image,
          isPublished,
          supCategoryId,
        }),
      });

      if (result.success) {
        notify("success", result.message);
        navigate("/dashboard/category");
      } else {
        notify("error", result.message);
      }
    } catch (error) {
      notify("error", "Something went wrong!");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div dir="rtl" className="w-full max-w-2xl mx-auto font-sans py-4 sm:py-8">
      <div className="flex items-center justify-between mb-8 ps-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-text">
            ایجاد دسته‌بندی جدید
          </h2>
          <p className="text-sm text-text-muted mt-1">
            اطلاعات دسته‌بندی جدید را برای ثبت در سیستم وارد کنید
          </p>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="categoryTitle" className="text-sm font-bold text-text">
              نام دسته‌بندی
            </label>
            <input
              type="text"
              id="categoryTitle"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="نام دسته‌بندی را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="supCategoryId" className="text-sm font-bold text-text">
              شناسه دسته‌بندی والد
            </label>
            <input
              type="text"
              id="supCategoryId"
              value={supCategoryId || ""}
              onChange={(e) => setSupCategoryId(e.target.value || null)}
              placeholder="برای دسته‌بندی اصلی خالی بگذارید"
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex items-center gap-3 bg-background border border-border rounded-xl p-4 cursor-pointer hover:border-primary/50 transition-colors">
            <input
              type="checkbox"
              id="isPublished"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="w-5 h-5 rounded border-border text-primary focus:ring-primary cursor-pointer accent-primary"
            />
            <label
              htmlFor="isPublished"
              className="text-sm font-medium text-text cursor-pointer select-none"
            >
              انتشار دسته‌بندی (نمایش در سایت)
            </label>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="categoryImage" className="text-sm font-bold text-text">
              تصویر دسته‌بندی
            </label>
            <div className="relative">
              <input
                type="file"
                id="categoryImage"
                accept="image/*"
                onChange={(e) => setImg(e.target.files[0] || null)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center gap-3 bg-background hover:bg-primary-soft/30 hover:border-primary transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-primary-soft text-primary flex items-center justify-center">
                  <UploadCloud size={24} />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-text">
                    {img ? img.name : "برای انتخاب تصویر کلیک کنید"}
                  </p>
                  <p className="text-xs text-text-muted mt-1">
                    {img
                      ? `${(img.size / 1024).toFixed(1)} کیلوبایت`
                      : "فرمت‌های مجاز: JPG, PNG, WEBP"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border/50">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-medium transition-all duration-300 shadow-md shadow-primary/20 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {loading ? "در حال ایجاد..." : "ایجاد دسته‌بندی"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
