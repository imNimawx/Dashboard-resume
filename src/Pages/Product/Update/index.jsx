
import FetchData from "@/Utils/FetchData";
import notify from "@/Utils/Notify";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { IoMdCloseCircleOutline } from "react-icons/io";

export default function UpdateProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [img, setImg] = useState([]);
  const [isPublished, setIsPublished] = useState();
  const [brandId, setBrandId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [information, setInformation] = useState([]);
  const [tags, setTags] = useState([]);
  const [defaultProductVariantId, setDefaultProductVariantId] = useState("");
  const [productVariantIds, setProductVariantIds] = useState([]);
  const [boughtCount, setBoughtCount] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const result = await FetchData(`products/${id}`, {
        method: "GET",
        authorization: `bearer ${token}`,
      });

      const product = result.data[0];

      setBrandId(product.brandId);
      setCategoryId(product.categoryId);
      setTitle(product.title);
      setDescription(product.description);
      setInformation(product.information || []);
      setTags(product.tags || []);
      setDefaultProductVariantId(product.defaultProductVariantId || "");
      setProductVariantIds(product.productVariantIds || []);
      setIsPublished(product.isPublished);
      setBoughtCount(product.boughtCount);

      setImg(
        product.images.map((image, index) => ({
          id: index + 1,
          local: false,
          remove: false,
          data: image,
        }))
      );
    })();
  }, []);

  const handleSubmite = async (e) => {
    e.preventDefault();
    setLoading(true);

    let images = [];

    for (let imgItem of img) {
      if (imgItem.local && imgItem.remove) {
        continue;
      }

      if (!imgItem.local && !imgItem.remove) {
        images.push(imgItem.data);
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
          images.push(dataImg.data);
        } else {
          notify(
            "error",
            dataImg.message || "آپلود تصویر ناموفق بود، دوباره تلاش کنید"
          );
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

    const result = await FetchData(`products/${id}`, {
      method: "PATCH",
      headers: {
        authorization: `bearer ${token}`,
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        brandId,
        categoryId,
        title,
        description,
        information,
        images,
        tags,
        defaultProductVariantId: defaultProductVariantId || null,
        productVariantIds,
        isPublished,
        boughtCount,
      }),
    });

    if (result.success) {
      notify("success", result.message);
      navigate("/dashboard/product");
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
          alt="product preview"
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
    <div
      dir="rtl"
      className="w-full max-w-2xl mx-auto font-sans py-4 sm:py-8 px-4 sm:px-0"
    >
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
          <h2 className="text-2xl sm:text-3xl font-bold text-text">
            ویرایش محصول
          </h2>
          <p className="text-sm text-text-muted mt-1">
            اطلاعات محصول را ویرایش و ذخیره کنید
          </p>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-sm">
        <form onSubmit={handleSubmite} className="flex flex-col gap-6">

          <div className="flex flex-col gap-2">
            <label htmlFor="brandId" className="text-sm font-bold text-text">
              شناسه برند
            </label>
            <input
              type="text"
              id="brandId"
              value={brandId || ""}
              onChange={(e) => setBrandId(e.target.value)}
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="categoryId" className="text-sm font-bold text-text">
              شناسه دسته‌بندی
            </label>
            <input
              type="text"
              id="categoryId"
              value={categoryId || ""}
              onChange={(e) => setCategoryId(e.target.value)}
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="title" className="text-sm font-bold text-text">
              نام محصول
            </label>
            <input
              type="text"
              id="title"
              value={title || ""}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="نام محصول را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="description"
              className="text-sm font-bold text-text"
            >
              توضیحات محصول
            </label>
            <textarea
              id="description"
              value={description || ""}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-sm font-bold text-text">
              اطلاعات محصول
            </label>

            {information.map((item, index) => (
              <div key={index} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={item.key}
                  onChange={(e) => {
                    const newInformation = [...information];
                    newInformation[index].key = e.target.value;
                    setInformation(newInformation);
                  }}
                  placeholder="عنوان (مثلاً Material)"
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />

                <input
                  type="text"
                  value={item.value}
                  onChange={(e) => {
                    const newInformation = [...information];
                    newInformation[index].value = e.target.value;
                    setInformation(newInformation);
                  }}
                  placeholder="مقدار (مثلاً Cotton)"
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />

                <button
                  type="button"
                  onClick={() =>
                    setInformation(
                      information.filter((item, i) => i !== index)
                    )
                  }
                  className="text-red-500 px-3 rounded-xl border border-border hover:bg-red-500/10"
                >
                  حذف
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                setInformation([...information, { key: "", value: "" }])
              }
              className="text-sm text-primary font-medium text-right hover:opacity-80"
            >
              + افزودن اطلاعات جدید
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="images" className="text-sm font-bold text-text">
              تصاویر محصول
            </label>

            <input
              type="file"
              id="images"
              accept="image/*"
              multiple
              onChange={(e) => {
                const newImages = Array.from(e.target.files).map(
                  (file, index) => ({
                    id: img?.at(-1)?.id
                      ? img?.at(-1)?.id + index + 1
                      : index + 1,
                    local: true,
                    remove: false,
                    data: file,
                  })
                );

                setImg([...img, ...newImages]);
              }}
              className="w-full bg-background border border-dashed border-border rounded-xl p-3 text-sm text-text-muted cursor-pointer file:rounded-xl file:border-0 file:bg-primary-soft file:px-4 file:py-2 file:text-sm file:font-bold file:text-primary hover:file:bg-primary/10 transition-all"
            />

            {items && items.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-3">{items}</div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="tags" className="text-sm font-bold text-text">
              تگ‌های محصول
            </label>
            <input
              type="text"
              id="tags"
              value={tags.join(", ")}
              onChange={(e) =>
                setTags(e.target.value.split(",").map((item) => item.trim()))
              }
              placeholder="تگ‌ها را با کاما جدا کنید"
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="defaultProductVariantId"
              className="text-sm font-bold text-text"
            >
              شناسه تنوع پیش‌فرض
            </label>
            <input
              type="text"
              id="defaultProductVariantId"
              value={defaultProductVariantId || ""}
              onChange={(e) => setDefaultProductVariantId(e.target.value)}
              placeholder="شناسه تنوع پیش‌فرض را وارد کنید"
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="productVariantIds"
              className="text-sm font-bold text-text"
            >
              شناسه تنوع‌های محصول
            </label>
            <input
              type="text"
              id="productVariantIds"
              value={productVariantIds.join(", ")}
              onChange={(e) =>
                setProductVariantIds(
                  e.target.value.split(",").map((item) => item.trim())
                )
              }
              placeholder="شناسه‌ها را با کاما جدا کنید"
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="boughtCount" className="text-sm font-bold text-text">
              تعداد فروش
            </label>
            <input
              type="number"
              id="boughtCount"
              value={boughtCount}
              onChange={(e) => setBoughtCount(Number(e.target.value))}
              min="0"
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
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
              انتشار محصول
            </label>
          </div>

          <div className="pt-4 border-t border-border/50 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:flex-1 bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-medium transition-all duration-300 shadow-md shadow-primary/20 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {loading ? "در حال بروزرسانی..." : "ویرایش محصول"}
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
