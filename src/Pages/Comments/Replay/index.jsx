
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import FetchData from "../../../Utils/FetchData";
import notify from "../../../Utils/Notify";
import { MessageCircle, Send, ArrowRight } from "lucide-react";

export default function ReplayComments() {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const { token } = useSelector((state) => state.auth);
  const { id } = useParams();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const result = await FetchData("comments/reply", {
        method: "POST",
        headers: {
          authorization: `bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          replyTo: id,
          productId: null,
          content,
        }),
      });

      if (result.success) {
        notify("success", result.message);
        navigate("/dashboard/comments");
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
            پاسخ به کامنت
          </h2>
          <p className="text-sm text-text-muted mt-1">
            پاسخ خود را برای این نظر ثبت کنید
          </p>
        </div>

        <button
          onClick={() => navigate("/dashboard/comments")}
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
          <MessageCircle size={20} className="text-primary" />
          <h3 className="text-lg font-bold text-text">
            متن پاسخ
          </h3>
        </div>

        <div className="flex flex-col gap-2 mb-6">
          <label className="text-sm font-medium text-text">
            پاسخ شما
          </label>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="متن پاسخ خود را وارد کنید..."
            rows={6}
            required
            className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-y"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading || !content.trim()}
            className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 shadow-md shadow-primary/20"
          >
            <Send size={17} />
            {loading ? "در حال ارسال..." : "ثبت پاسخ"}
          </button>
        </div>
      </form>
    </div>
  );
}
