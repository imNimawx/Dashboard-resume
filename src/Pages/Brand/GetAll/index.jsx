
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import FetchData from "../../../Utils/FetchData";
import notify from "../../../Utils/Notify";

export default function GetAllBrand() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [brands, setBrands] = useState([]);
  const [countOfBrands, setCountOfBrand] = useState(0);
  const [sort, setSort] = useState("-createdAt");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const fetchBrands = async () => {
    setLoading(true);

    try {
      const result = await FetchData(
        `brands?page=${page}&limit=${limit}&sort=${sort}${
          search ? `&search=${search}` : ""
        }`,
        {
          method: "GET",
          headers: {
            authorization: `bearer ${token}`,
          },
        }
      );

      if (result.success) {
        setBrands(result.data);
        setCountOfBrand(result.countOfBrands);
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

  useEffect(() => {
    fetchBrands();
  }, [page, limit, search, sort]);

  const handleRemove = async (id) => {
    const result = await FetchData(`brands/${id}`, {
      method: "DELETE",
      headers: {
        authorization: `bearer ${token}`,
      },
    });

    if (result.success) {
      notify("success", result.message);
      fetchBrands();
    } else {
      notify("error", result.message);
    }
  };

  return (
    <div>
      <h2>All Brands</h2>

      <button onClick={() => navigate("/dashboard/brand/create")}>
        Create Brand
      </button>

      <div>
        <input
          type="text"
          placeholder="Search brand..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="-createdAt">Newest</option>
          <option value="createdAt">Oldest</option>
          <option value="title">Title A-Z</option>
          <option value="-title">Title Z-A</option>
        </select>

        <select
          value={limit}
          onChange={(e) => {
            setLimit(Number(e.target.value));
            setPage(1);
          }}
        >
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Image</th>
              <th>Published</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {brands?.length > 0 ? (
              brands.map((brand) => (
                <tr key={brand._id}>
                  <td>{brand.title}</td>

                  <td>
                    {brand.image && (
                      <img
                        src={import.meta.env.VITE_BASE_FILE + brand.image}
                        alt={brand.title}
                        width="50"
                      />
                    )}
                  </td>

                  <td>
                    {brand.isPublished ? "Published" : "Unpublished"}
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        navigate(`/dashboard/brand/update/${brand._id}`)
                      }
                    >
                      Edit
                    </button>

                    <button onClick={() => handleRemove(brand._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No brands found</td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      <div>
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span>
          Page {page}
        </span>

        <button
          disabled={page * limit >= countOfBrands}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
