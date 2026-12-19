
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import FetchData from "@/Utils/FetchData";
import notify from "@/Utils/Notify";

export default function UpdateSlider() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [img, setImg] = useState([]);
  const [isPublished, setIsPublished] = useState(true);
  const [title, setTitle] = useState("");
  const [href, setHref] = useState("");
  const [path, setPath] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSlider = async () => {
      try {
        const result = await FetchData(`sliders/${id}`, {
          headers: {
            authorization: `bearer ${token}`,
          },
        });

        if (result.success) {
          const slider = result.data[0];

          setTitle(slider.title);
          setIsPublished(slider.isPublished);
          setHref(slider.href);
          setPath(slider.path);

          if (slider.image) {
            setImg([
              {
                id: 1,
                local: false,
                remove: false,
                data: slider.image,
              },
            ]);
          }
        }
      } catch (error) {
        notify("خطا در دریافت اطلاعات اسلایدر", "error");
      }
    };

    fetchSlider();
  }, [id, token]);

  const handleSubmite = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let image = "";

      for (const imgItem of img) {
        if (imgItem.local && imgItem.remove) continue;

        if (!imgItem.local && !imgItem.remove) {
          image = imgItem.data;
          break;
        }

        if (imgItem.local && !imgItem.remove) {
          const formData = new FormData();
          formData.append("file", imgItem.data);

          const result = await FetchData("upload", {
            method: "POST",
            headers: {
              authorization: `bearer ${token}`,
            },
            body: formData,
          });

          if (result.success) {
            image = result.data;
          }
        }

        if (!imgItem.local && imgItem.remove) {
          await FetchData("upload", {
            method: "DELETE",
            headers: {
              authorization: `bearer ${token}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              filename: imgItem.data,
            }),
          });
        }
      }

      const result = await FetchData(`sliders/${id}`, {
        method: "PATCH",
        headers: {
          authorization: `bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          image,
          href,
          path,
          isPublished,
        }),
      });

      if (result.success) {
        notify("اسلایدر با موفقیت ویرایش شد", "success");
        navigate("/dashboard/slider");
      }
    } catch (error) {
      notify("خطا در ویرایش اسلایدر", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full p-5">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-text">ویرایش اسلایدر</h2>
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
              onChange={(e) => {
                setImg((prev) => [
                  ...prev.map((item) => ({
                    ...item,
                    remove: true,
                  })),
                  {
                    id: Date.now(),
                    local: true,
                    remove: false,
                    data: e.target.files[0],
                  },
                ]);
              }}
              className="w-full rounded-lg border border-border bg-background p-3 text-text"
            />

            <div className="mt-4 flex flex-wrap gap-4">
              {img.map((imgItem) => (
                <div key={imgItem.id} className="relative">
                  <img
                    src={
                      imgItem.local
                        ? URL.createObjectURL(imgItem.data)
                        : `${import.meta.env.VITE_BASE_FILE}${imgItem.data}`
                    }
                    alt="Slider"
                    className={`h-40 w-64 rounded-lg object-cover ${
                      imgItem.remove ? "opacity-30" : ""
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setImg((prev) =>
                        prev.map((item) =>
                          item.id === imgItem.id
                            ? { ...item, remove: true }
                            : item
                        )
                      )
                    }
                    className="absolute right-2 top-2 rounded-lg bg-red-500 px-3 py-1 text-white"
                  >
                    حذف
                  </button>
                </div>
              ))}
            </div>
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
            {loading ? "در حال ذخیره..." : "ویرایش اسلایدر"}
          </button>
        </div>
      </form>
    </div>
  );
}
