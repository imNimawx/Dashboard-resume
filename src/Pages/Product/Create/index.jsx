
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import FetchData from "../../../Utils/FetchData";
import notify from "../../../Utils/Notify";
import { UploadCloud, Plus, Trash2, X } from "lucide-react";

export default function CreateProduct() {
  const [loading, setLoading] = useState(false);

  const [brandId, setBrandId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [information, setInformation] = useState([
    { key: "", value: "" },
  ]);
  const [images, setImages] = useState([]);
  const [tags, setTags] = useState("");
  const [defaultProductVariantId, setDefaultProductVariantId] =
    useState("");
  const [productVariantIds, setProductVariantIds] = useState("");
  const [isPublished, setIsPublished] = useState(false);

  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const handleInformation = (index, field, value) => {
    const newInformation = [...information];
    newInformation[index][field] = value;
    setInformation(newInformation);
  };

  const handleAddInformation = () => {
    setInformation([...information, { key: "", value: "" }]);
  };

  const handleRemoveInformation = (index) => {
    setInformation(information.filter((item, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let uploadedImages = [];

      for (let img of images) {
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
          }
        );

        const imgData = await uploadImage.json();

        if (imgData.success) {
          uploadedImages.push(imgData.data);
        } else {
          notify("error", imgData.message);
          return;
        }
      }

      const result = await FetchData("products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `bearer ${token}`,
        },
        body: JSON.stringify({
          brandId,
          categoryId,
          title,
          description,
          information,
          images: uploadedImages,
          tags: tags.split(",").map((item) => item.trim()).filter((item) => item),
          defaultProductVariantId: defaultProductVariantId || null,
          productVariantIds: productVariantIds
            .split(",")
            .map((item) => item.trim())
            .filter((item) => item),
          isPublished,
        }),
      });

      if (result.success) {
        notify("success", result.message);
        navigate("/dashboard/product");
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
    <div
      dir="rtl"
      className="w-full max-w-3xl mx-auto font-sans py-4 sm:py-8 px-4 sm:px-0"
    >
      <div className="flex items-center justify-between mb-8 ps-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-text">
            ایجاد محصول جدید
          </h2>
          <p className="text-sm text-text-muted mt-1">
            اطلاعات محصول جدید را برای ثبت در سیستم وارد کنید
          </p>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

          {/* Brand ID */}
          <div className="flex flex-col gap-2">
            <label htmlFor="brandId" className="text-sm font-bold text-text">
              شناسه برند
            </label>
            <input
              type="text"
              id="brandId"
              value={brandId}
              onChange={(e) => setBrandId(e.target.value)}
              placeholder="شناسه برند را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          {/* Category ID */}
          <div className="flex flex-col gap-2">
            <label htmlFor="categoryId" className="text-sm font-bold text-text">
              شناسه دسته‌بندی
            </label>
            <input
              type="text"
              id="categoryId"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              placeholder="شناسه دسته‌بندی را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          {/* Product Title */}
          <div className="flex flex-col gap-2">
            <label htmlFor="title" className="text-sm font-bold text-text">
              نام محصول
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="نام محصول را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="description"
              className="text-sm font-bold text-text"
            >
              توضیحات محصول
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="توضیحات محصول را وارد کنید"
              rows={5}
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-y"
            />
          </div>

          {/* Information */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-text">
                اطلاعات محصول
              </label>

              <button
                type="button"
                onClick={handleAddInformation}
                className="flex items-center gap-1 text-primary text-sm font-medium hover:opacity-80"
              >
                <Plus size={18} />
                افزودن اطلاعات
              </button>
            </div>

            {information.map((item, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row gap-3 bg-background border border-border rounded-xl p-3"
              >
                <input
                  type="text"
                  value={item.key}
                  onChange={(e) =>
                    handleInformation(index, "key", e.target.value)
                  }
                  placeholder="عنوان (مثلاً Material)"
                  className="flex-1 min-w-0 bg-surface border border-border rounded-lg px-4 py-3 text-sm text-text outline-none focus:ring-2 focus:ring-primary"
                />

                <input
                  type="text"
                  value={item.value}
                  onChange={(e) =>
                    handleInformation(index, "value", e.target.value)
                  }
                  placeholder="مقدار (مثلاً Cotton)"
                  className="flex-1 min-w-0 bg-surface border border-border rounded-lg px-4 py-3 text-sm text-text outline-none focus:ring-2 focus:ring-primary"
                />

                <button
                  type="button"
                  onClick={() => handleRemoveInformation(index)}
                  className="flex items-center justify-center text-red-500 hover:bg-red-500/10 rounded-lg p-2 transition-colors"
                  aria-label="حذف اطلاعات"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          {/* Images */}
          <div className="flex flex-col gap-2">
            <label htmlFor="images" className="text-sm font-bold text-text">
              تصاویر محصول
            </label>

            <div className="relative">
              <input
                type="file"
                id="images"
                accept="image/*"
                multiple
                onChange={(e) =>
                  setImages((prev) => [
                    ...prev,
                    ...Array.from(e.target.files || []),
                  ])
                }
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />

              <div className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center gap-3 bg-background hover:bg-primary-soft/30 hover:border-primary transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-primary-soft text-primary flex items-center justify-center">
                  <UploadCloud size={24} />
                </div>

                <div className="text-center">
                  <p className="text-sm font-medium text-text">
                    برای انتخاب تصاویر کلیک کنید
                  </p>
                  <p className="text-xs text-text-muted mt-1">
                    امکان انتخاب چند تصویر وجود دارد
                  </p>
                </div>
              </div>
            </div>

            {images.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-3">
                {images.map((img, index) => (
                  <div
                    key={index}
                    className="relative w-24 h-24 rounded-xl overflow-hidden border border-border bg-background group"
                  >
                    <img
                      src={URL.createObjectURL(img)}
                      alt="product preview"
                      className="w-full h-full object-cover"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setImages(images.filter((item, i) => i !== index))
                      }
                      className="absolute top-1 end-1 text-red-500 bg-surface rounded-full shadow-md hover:scale-110 transition-transform"
                    >
                      <X size={22} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-col gap-2">
            <label htmlFor="tags" className="text-sm font-bold text-text">
              تگ‌های محصول
            </label>
            <input
              type="text"
              id="tags"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="مثلاً mobile, apple, iphone"
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
            <p className="text-xs text-text-muted">
              تگ‌ها را با کاما از یکدیگر جدا کنید.
            </p>
          </div>

          {/* Default Product Variant ID */}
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
              value={defaultProductVariantId}
              onChange={(e) => setDefaultProductVariantId(e.target.value)}
              placeholder="در صورت نداشتن خالی بگذارید"
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          {/* Product Variant IDs */}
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
              value={productVariantIds}
              onChange={(e) => setProductVariantIds(e.target.value)}
              placeholder="شناسه‌ها را با کاما جدا کنید"
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          {/* Is Published */}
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
              انتشار محصول (نمایش در سایت)
            </label>
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-border/50">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-medium transition-all duration-300 shadow-md shadow-primary/20 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {loading ? "در حال ایجاد..." : "ایجاد محصول"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
