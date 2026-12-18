import FetchData from "@/Utils/FetchData";
import notify from "@/Utils/Notify";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { IoMdCloseCircleOutline } from "react-icons/io";

export default function UpdateBrand() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [img, setImg] = useState([]);
  const [isPublished, setIsPublished] = useState();
  const [title, setTitle] = useState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const result = await FetchData(`brands/${id}`, {
        method: "GET",
        authorization: `bearer ${token}`,
      });

      const brand = result.data[0];

      setTitle(brand.title);
      setIsPublished(brand.isPublished);

      setImg([
        {
          local: false,
          remove: false,
          data: brand.image,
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
          notify("error", dataImg.message || "upload failed try again");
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

    const result = await FetchData(`brands/${id}`, {
      method: "PATCH",
      headers: {
        authorization: `bearer ${token}`,
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        title,
        isPublished,
        image,
      }),
    });

    if (result.success) {
      notify("success", result.message);
      navigate("/dashboard/brand");
    } else {
      notify("error", result.message);
    }

    setLoading(false);
  };

  const items = img
    ?.filter((item) => !item.remove)
    .map((imgItem) => (
      <div key={imgItem?.data?.name || imgItem?.data}>
        <img
          src={
            imgItem.local
              ? URL.createObjectURL(imgItem.data)
              : import.meta.env.VITE_BASE_FILE + imgItem.data
          }
          alt="brand preview"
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
          aria-label="Remove image"
        >
          <IoMdCloseCircleOutline />
        </button>
      </div>
    ));

  return (
    <div>
      <h2>Update Brand</h2>

      <button type="button" onClick={() => navigate(-1)}>
        Back
      </button>

      <form onSubmit={handleSubmite}>
        <div>
          <label htmlFor="title">Brand Title</label>

          <input
            type="text"
            id="title"
            value={title || ""}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter brand title"
            required
          />
        </div>

        <div>
          <label htmlFor="image">Brand Image</label>

          <input
            type="file"
            id="image"
            accept="image/*"
            onChange={(e) => {
              if (img.find((item) => !item.remove)) {
                notify("error", "You can only upload one image");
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
          />

          {items}
        </div>

        <div>
          <label htmlFor="isPublished">Published</label>

          <input
            type="checkbox"
            id="isPublished"
            checked={!!isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
          />
        </div>

        <div>
          <button type="button" onClick={() => navigate(-1)}>
            Cancel
          </button>

          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update Brand"}
          </button>
        </div>
      </form>
    </div>
  );
}