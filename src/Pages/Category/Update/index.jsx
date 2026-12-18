
import FetchData from "@/Utils/FetchData";
import notify from "@/Utils/Notify";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { IoMdCloseCircleOutline } from "react-icons/io";

export default function UpdateCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [img, setImg] = useState([]);
  const [isPublished, setIsPublished] = useState();
  const [title, setTitle] = useState();
  const [supCategoryId, setSupCategoryId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const result = await FetchData(`categories/${id}`, {
        method: "GET",
        authorization: `bearer ${token}`,
      });

      const category = result.data[0];

      setTitle(category.title);
      setIsPublished(category.isPublished);
      setSupCategoryId(category.supCategoryId);

      setImg([
        {
          local: false,
          remove: false,
          data: category.image,
        },
      ]);
    })();
  }, []);

  const handleSubmite = async (e) => {
    e.preventDefault();
    setLoading(true);

    let image = "";

    for (let imgItem of img) {
      if (imgItem.local && imgItem.remove) {
        continue;
      }

      if (!imgItem.local && !imgItem.remove) {
        image = imgItem.data;
        break;
      }

      if (imgItem.local && !imgItem.remove) {
        const formData = new FormData();
        formData.append("file", imgItem.data);

        const resImg = await fetch(
          import.meta.env.VITE_BASE_URL + "upload",
          {
            method: "POST",
            headers: {
              authorization: `bearer ${token}`,
            },
            body: formData,
          }
        );

        const dataImg = await resImg.json();

        if (dataImg.success) {
          image = dataImg.data;
        } else {
          notify("error", dataImg.message || "آپلود تصویر ناموفق بود، دوباره تلاش کنید");
          setLoading(false);
          return;
        }
      }

      if (!imgItem.local && imgItem.remove) {
        const resImg = await fetch(
          import.meta.env.VITE_BASE_URL + "upload",
          {
            method: "DELETE",
            headers: {
              authorization: `bearer ${token}`,
              "Content-type": "application/json",
            },
            body: JSON.stringify({ filename: imgItem.data }),
          }
        );

        const dataImg = await resImg.json();
      }
    }

    const result = await FetchData(`categories/${id}`, {
      method: "PATCH",
      headers: {
        authorization: `bearer ${token}`,
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        title,
        supCategoryId,
        isPublished,
        image,
      }),
    });

    if (result.success) {
      notify("success", result.message);
      navigate("/dashboard/category");
    } else {
      notify("error", result.message);
    }

    setLoading(false);
  };

  const items = img
    ?.filter((item) => !item.remove)
    .map((imgItem) => (
      <div
        key={imgItem?.data?.name || imgItem?.data}
        className="relative w-24 h-24 rounded-xl overflow-hidden border border-border bg-background group"
      >
        <img
          src={
            imgItem.local
              ? URL.createObjectURL(imgItem.data)
              : import.meta.env.VITE_BASE_FILE + imgItem.data
          }
          alt="category preview"
          className="w-full h-full object-cover"
        />

        <button
          type="button"
          onClick={() => {
            const newImages = img?.map((i) => {
              if (i.id == imgItem.id) {
                i.remove = true;
              }
              return i;
            });

            setImg(newImages);
          }}
          aria-label="حذف تصویر"
          className="absolute top-1 end-1 text-error bg-surface rounded-full shadow-md hover:scale-110 transition-transform"
        >
          <IoMdCloseCircleOutline size={22} />
        </button>
      </div>
    ));

  return (
    <div dir="rtl" className="w-full max-w-2xl mx-auto font-sans py-4 sm:py-8 px-4 sm:px-0">

      <div className="mb-6 flex justify-start">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="text-sm font-medium text-text-muted hover:text-primary transition-colors flex items-center gap-1"
        >
          <span>&rarr;</span>
          بازگشت
        </button>
      </div>

      <div className="flex items-center justify-between mb-8 border-s-4 border-primary ps-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-text">ویرایش دسته‌بندی</h2>
          <p className="text-sm text-text-muted mt-1">
            اطلاعات دسته‌بندی را ویرایش و ذخیره کنید
          </p>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-sm">
        <form onSubmit={handleSubmite} className="flex flex-col gap-6">

          <div className="flex flex-col gap-2">
            <label htmlFor="title" className="text-sm font-bold text-text">
              نام دسته‌بندی
            </label>

            <input
              type="text"
              id="title"
              value={title || ""}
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

          <div className="flex flex-col gap-2">
            <label htmlFor="image" className="text-sm font-bold text-text">
              تصویر دسته‌بندی
            </label>

            <input
              type="file"
              id="image"
              accept="image/*"
              onChange={(e) => {
                if (img.find((item) => !item.remove)) {
                  notify("error", "فقط می‌توانید یک تصویر آپلود کنید");
                  return;
                }

                const id = img?.at(-1)?.id
                  ? img?.at(-1)?.id + 1
                  : 1;

                setImg([
                  ...img,
                  {
                    id,
                    local: true,
                    remove: false,
                    data: e.target.files[0],
                  },
                ]);
              }}
              className="w-full bg-background border border-dashed border-border rounded-xl p-3 text-sm text-text-muted cursor-pointer file:rounded-xl file:border-0 file:bg-primary-soft file:px-4 file:py-2 file:text-sm file:font-bold file:text-primary hover:file:bg-primary/10 transition-all"
            />

            {items && items.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-3">{items}</div>
            )}
          </div>

          <div className="flex items-center gap-3 bg-background border border-border rounded-xl p-4">
            <input
              type="checkbox"
              id="isPublished"
              checked={!!isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="w-5 h-5 rounded border-border text-primary focus:ring-primary cursor-pointer accent-primary"
            />

            <label
              htmlFor="isPublished"
              className="text-sm font-medium text-text cursor-pointer select-none"
            >
              انتشار دسته‌بندی
            </label>
          </div>

          <div className="pt-4 border-t border-border/50 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:flex-1 bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-medium transition-all duration-300 shadow-md shadow-primary/20 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {loading ? "در حال بروزرسانی..." : "ویرایش دسته‌بندی"}
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="w-full sm:w-auto bg-background border border-border text-text hover:bg-primary-soft hover:text-primary hover:border-primary px-6 py-3.5 rounded-xl font-medium transition-all duration-300"
            >
              انصراف
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
