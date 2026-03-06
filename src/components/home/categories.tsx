import React, { useEffect, useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { api, BASE_URL } from "../../services";

interface Category {
  id: number;
  name: string;
  slug: string;
  avatar_path: string | null;
}

// Hàm chia mảng thành các chunk nhỏ (ví dụ 12 items/chunk)
const chunkArray = <T,>(arr: T[], size: number): T[][] => {
  return Array.from({ length: Math.ceil(arr.length / size) }, (v, i) =>
    arr.slice(i * size, i * size + size),
  );
};

const Categories: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get<{
          data: { productCategories?: Category[] };
        }>("/home");
        if (response?.data?.productCategories) {
          setCategories(response.data.productCategories);
        }
      } catch (error) {
        console.error("Failed to fetch product categories", error);
      }
    };

    fetchCategories();
  }, []);

  if (categories.length === 0) return null;

  // Cắt thành các mảng con 12 items để thả vào swiper slide
  const chunks = chunkArray(categories, 12);

  return (
    <div className="w-full bg-white pb-6 pt-4">
      <div className="container-xxl category-block px-4 mx-auto w-full">
        <div className="category-header mb-4">
          <h3>Danh Mục</h3>
          <div className="category-controls">
            <button
              ref={prevRef}
              className="category-btn category-prev outline-none group"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-5 h-5 group-hover:text-red-600 transition-colors"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5 8.25 12l7.5-7.5"
                />
              </svg>
            </button>
            <button
              ref={nextRef}
              className="category-btn category-next outline-none group"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-5 h-5 group-hover:text-red-600 transition-colors"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            // @ts-ignore
            swiper.params.navigation.prevEl = prevRef.current;
            // @ts-ignore
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          spaceBetween={16}
          slidesPerView={1}
          className="category-swiper"
        >
          {chunks.map((chunk, index) => (
            <SwiperSlide key={index}>
              <div className="category-card-grid">
                {chunk.map((category) => {
                  const imgUrl = category.avatar_path
                    ? category.avatar_path.startsWith("http")
                      ? category.avatar_path
                      : `${BASE_URL.replace("/api", "")}${category.avatar_path}`
                    : "https://via.placeholder.com/150";

                  return (
                    <div className="category-card" key={category.id}>
                      <a
                        href="#"
                        className="flex flex-col items-center justify-between w-full h-full"
                      >
                        <img src={imgUrl} alt={category.name} />
                        <div>
                          <span className="cate-card-title">
                            {category.name}
                          </span>
                        </div>
                      </a>
                    </div>
                  );
                })}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Categories;
