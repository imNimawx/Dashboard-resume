
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import FetchData from "@/Utils/FetchData";
import notify from "@/Utils/Notify";

export default function UpdateProductVarient() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [variantId, setVariantId] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");
  const [priceAfterDiscount, setPriceAfterDiscount] = useState("");
  const [boughtCount, setBoughtCount] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProductVarient = async () => {
      try {
        const result = await FetchData(`product-variants/${id}`, {
          headers: {
            authorization: `bearer ${token}`,
          },
        });

        if (result.success) {
          const productVarient = result.data[0];

          setVariantId(productVarient.variantId);
          setProductId(productVarient.productId);
          setQuantity(productVarient.quantity);
          setPrice(productVarient.price);
          setDiscountPercent(productVarient.discountPercent);
          setPriceAfterDiscount(productVarient.priceAfterDiscount);
          setBoughtCount(productVarient.boughtCount);
        }
      } catch (error) {
        notify("خطا در دریافت اطلاعات", "error");
      }
    };

    fetchProductVarient();
  }, [id, token]);

  const handleSubmite = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await FetchData(`product-variants/${id}`, {
        method: "PATCH",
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
          boughtCount,
        }),
      });

      if (result.success) {
        notify("اطلاعات با موفقیت ویرایش شد", "success");
        navigate("/dashboard/product-variant");
      }
    } catch (error) {
      notify("خطا در ویرایش اطلاعات", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full p-5">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-text">
          ویرایش تنوع محصول
        </h2>
      </div>

      <form
        onSubmit={handleSubmite}
        className="rounded-xl border border-border bg-surface p-6"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-text">
              شناسه تنوع (Variant ID)
            </label>
            <input
              type="text"
              value={variantId}
              onChange={(e) => setVariantId(e.target.value)}
              className="w-full rounded-lg border border-border bg-background p-3 text-text outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-text">
              شناسه محصول (Product ID)
            </label>
            <input
              type="text"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              className="w-full rounded-lg border border-border bg-background p-3 text-text outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-text">
              تعداد موجودی
            </label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full rounded-lg border border-border bg-background p-3 text-text outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-text">
              قیمت
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full rounded-lg border border-border bg-background p-3 text-text outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-text">
              درصد تخفیف
            </label>
            <input
              type="number"
              value={discountPercent}
              onChange={(e) => setDiscountPercent(e.target.value)}
              className="w-full rounded-lg border border-border bg-background p-3 text-text outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-text">
              قیمت بعد از تخفیف
            </label>
            <input
              type="number"
              value={priceAfterDiscount}
              onChange={(e) => setPriceAfterDiscount(e.target.value)}
              className="w-full rounded-lg border border-border bg-background p-3 text-text outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-text">
              تعداد خریداری‌شده
            </label>
            <input
              type="number"
              value={boughtCount}
              onChange={(e) => setBoughtCount(e.target.value)}
              className="w-full rounded-lg border border-border bg-background p-3 text-text outline-none focus:border-primary"
              required
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/dashboard/product-variant")}
            className="rounded-lg border border-border px-5 py-2.5 text-text transition hover:bg-background"
          >
            بازگشت
          </button>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-primary px-6 py-2.5 text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "در حال ذخیره..." : "ویرایش تنوع محصول"}
          </button>
        </div>
      </form>
    </div>
  );
}
