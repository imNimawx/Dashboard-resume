
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import FetchData from "../../../Utils/FetchData";
import notify from "../../../Utils/Notify";
import { PackagePlus, Save, ArrowRight } from "lucide-react";

export default function CreateProductVarient() {
  const [variantId, setVariantId] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");
  const [priceAfterDiscount, setPriceAfterDiscount] = useState("");
  const [loading, setLoading] = useState(false);

  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const result = await FetchData("product-variant", {
        method: "POST",
        headers: {
          authorization: `bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          variantId,
          productId,
          quantity,
          price,
          discountPercent,
          priceAfterDiscount,
        }),
      });

      if (result.success) {
        notify("success", result.message);
        navigate("/dashboard/product-variant");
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

  return (
    <div
      dir="rtl"
      className="w-full max-w-3xl mx-auto font-sans py-4 sm:py-8 px-4 sm:px-0"
    >
      <div className="flex items-center justify-between gap-4 mb-8 border-s-4 border-primary ps-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-text">
            ایجاد تنوع محصول
          </h2>
          <p className="text-sm text-text-muted mt-1">
            اطلاعات تنوع محصول جدید را وارد کنید
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/dashboard/product-variant")}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-text hover:bg-primary-soft hover:text-primary transition-all text-sm"
        >
          <ArrowRight size={18} />
          بازگشت
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-surface border border-border rounded-2xl p-5 sm:p-7 shadow-sm"
      >
        <div className="flex items-center gap-2 mb-6">
          <PackagePlus size={20} className="text-primary" />
          <h3 className="text-lg font-bold text-text">
            اطلاعات تنوع محصول
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text">
              شناسه Variant
            </label>
            <input
              type="text"
              value={variantId}
              onChange={(e) => setVariantId(e.target.value)}
              placeholder="شناسه تنوع را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text">
              شناسه Product
            </label>
            <input
              type="text"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              placeholder="شناسه محصول را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text">
              تعداد موجودی
            </label>
            <input
              type="number"
              min="0"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="تعداد موجودی را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text">
              قیمت
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="قیمت را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text">
              درصد تخفیف
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={discountPercent}
              onChange={(e) => setDiscountPercent(e.target.value)}
              placeholder="درصد تخفیف را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text">
              قیمت پس از تخفیف
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={priceAfterDiscount}
              onChange={(e) => setPriceAfterDiscount(e.target.value)}
              placeholder="قیمت نهایی را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div className="flex justify-end mt-8 pt-6 border-t border-border">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 shadow-md shadow-primary/20"
          >
            <Save size={17} />
            {loading ? "در حال ثبت..." : "ثبت تنوع محصول"}
          </button>
        </div>
      </form>
    </div>
  );
}
