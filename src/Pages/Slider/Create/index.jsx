
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import FetchData from "@/Utils/FetchData";
import notify from "@/Utils/Notify";

export default function CreateSlider() {
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [title, setTitle] = useState("");
  const [href, setHref] = useState("");
  const [path, setPath] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [img, setImg] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmite = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", img[0]);

      const uploadResult = await FetchData("upload", {
        method: "POST",
        headers: {
          authorization: `bearer ${token}`,
        },
        body: formData,
      });

      if (uploadResult.success) {
        const result = await FetchData("sliders", {
          method: "POST",
          headers: {
            authorization: `bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            image: uploadResult.data,
            href,
            path,
            isPublished,
          }),
        });

        if (result.success) {
          notify("اسلایدر با موفقیت ایجاد شد", "success");
          navigate("/dashboard/slider");
        }
      }
    } catch (error) {
      notify("خطا در ایجاد اسلایدر", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full p-5">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-text">افزودن اسلایدر</h2>
      </div>

      <form
        onSubmit={handleSubmite}
        className="rounded-xl border border-border bg-surface p-6"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-text">عنوان</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="عنوان اسلایدر"
              className="w-full rounded-lg border border-border bg-background p-3 text-text outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-text">
              لینک خارجی (Href)
            </label>
            <input
              type="text"
              value={href}
              onChange={(e) => setHref(e.target.value)}
              placeholder="https://example.com/landing"
              className="w-full rounded-lg border border-border bg-background p-3 text-text outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-text">
              مسیر داخلی (Path)
            </label>
            <input
              type="text"
              value={path}
              onChange={(e) => setPath(e.target.value)}
              placeholder="/products?tag=winter"
              className="w-full rounded-lg border border-border bg-background p-3 text-text outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-text">
              وضعیت انتشار
            </label>
            <select
              value={isPublished.toString()}
              onChange={(e) => setIsPublished(e.target.value === "true")}
              className="w-full rounded-lg border border-border bg-background p-3 text-text outline-none focus:border-primary"
            >
              <option value="true">منتشر شده</option>
              <option value="false">منتشر نشده</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-text">
              تصویر اسلایدر
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImg([e.target.files[0]])}
              className="w-full rounded-lg border border-border bg-background p-3 text-text"
              required
            />

            {img.length > 0 && (
              <div className="mt-4">
                <img
                  src={URL.createObjectURL(img[0])}
                  alt="Slider Preview"
                  className="h-40 w-full rounded-lg object-cover md:w-80"
                />
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/dashboard/slider")}
            className="rounded-lg border border-border px-5 py-2.5 text-text transition hover:bg-background"
          >
            بازگشت
          </button>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-primary px-6 py-2.5 text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "در حال ذخیره..." : "ایجاد اسلایدر"}
          </button>
        </div>
      </form>
    </div>
  );
}
