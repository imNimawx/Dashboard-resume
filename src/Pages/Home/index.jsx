
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import FetchData from "@/Utils/FetchData";
import notify from "@/Utils/Notify";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Doughnut, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function Home() {
  const { token } = useSelector((state) => state.auth);

  const [loading, setLoading] = useState(false);

  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);

      try {
        const headers = {
          method: "GET",
          headers: {
            authorization: `bearer ${token}`,
          },
        };

        const [
          usersResult,
          productsResult,
          brandsResult,
          categoriesResult,
          ordersResult,
        ] = await Promise.all([
          FetchData("users?page=1&limit=1000", headers),
          FetchData("products?page=1&limit=1000", headers),
          FetchData("brands?page=1&limit=1000", headers),
          FetchData("categories?page=1&limit=1000", headers),
          FetchData("orders?page=1&limit=1000", headers),
        ]);

        if (usersResult.success) {
          setUsers(usersResult.data);
        }

        if (productsResult.success) {
          setProducts(productsResult.data);
        }

        if (brandsResult.success) {
          setBrands(brandsResult.data);
        }

        if (categoriesResult.success) {
          setCategories(categoriesResult.data);
        }

        if (ordersResult.success) {
          setOrders(ordersResult.data);
        }
      } catch (error) {
        notify("error", "خطا در دریافت اطلاعات داشبورد");
      }

      setLoading(false);
    };

    fetchDashboardData();
  }, []);

  const orderStatus = orders.reduce((result, order) => {
    const status = order.status || order.orderStatus || "نامشخص";

    result[status] = (result[status] || 0) + 1;

    return result;
  }, {});

  const orderChartData = {
    labels: Object.keys(orderStatus),
    datasets: [
      {
        label: "تعداد سفارش‌ها",
        data: Object.values(orderStatus),
        backgroundColor: [
          "#2563EB",
          "#F59E0B",
          "#10B981",
          "#EF4444",
          "#8B5CF6",
        ],
        borderWidth: 0,
      },
    ],
  };

  const productChartData = {
    labels: ["محصولات", "برندها", "دسته‌بندی‌ها"],
    datasets: [
      {
        label: "تعداد",
        data: [
          products.length,
          brands.length,
          categories.length,
        ],
        backgroundColor: [
          "#2563EB",
          "#8B5CF6",
          "#10B981",
        ],
        borderRadius: 8,
      },
    ],
  };

  const userChartData = {
    labels: ["کاربران"],
    datasets: [
      {
        label: "تعداد کاربران",
        data: [users.length],
        borderColor: "#2563EB",
        backgroundColor: "rgba(37, 99, 235, 0.15)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  const statistics = [
    {
      title: "تعداد کاربران",
      value: users.length,
    },
    {
      title: "تعداد محصولات",
      value: products.length,
    },
    {
      title: "تعداد برندها",
      value: brands.length,
    },
    {
      title: "تعداد دسته‌بندی‌ها",
      value: categories.length,
    },
    {
      title: "تعداد سفارش‌ها",
      value: orders.length,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">
          داشبورد
        </h1>

        <p className="mt-2 text-sm text-text-muted">
          گزارش کلی فروشگاه JoyI Shop
        </p>
      </div>

      {loading ? (
        <div className="rounded-xl border border-border bg-surface p-10 text-center text-text-muted">
          در حال دریافت اطلاعات...
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {statistics.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <p className="text-sm text-text-muted">
                  {item.title}
                </p>

                <h2 className="mt-3 text-2xl font-bold text-text">
                  {item.value.toLocaleString("fa-IR")}
                </h2>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-5">
              <h2 className="mb-6 font-bold text-text">
                وضعیت سفارش‌ها
              </h2>

              <div className="mx-auto h-72 max-w-sm">
                <Doughnut
                  data={orderChartData}
                  options={chartOptions}
                />
              </div>
            </div>

            <div className="rounded-xl border border-border bg-surface p-5">
              <h2 className="mb-6 font-bold text-text">
                آمار محصولات و دسته‌بندی‌ها
              </h2>

              <div className="h-72">
                <Bar
                  data={productChartData}
                  options={chartOptions}
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-5">
            <h2 className="mb-6 font-bold text-text">
              تعداد کاربران
            </h2>

            <div className="h-72">
              <Line
                data={userChartData}
                options={chartOptions}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
