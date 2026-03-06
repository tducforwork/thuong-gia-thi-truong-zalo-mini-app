import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { api, BASE_URL } from "../../services";

interface Banner {
  id: number;
  image_path: string;
  name: string;
  alt_image: string | null;
  short_description: string;
  highlight_content: string;
  sale_up_content: string;
  sale_up_text: string;
  sale_up_text_small: string;
  slug: string;
}

const HeroSlider: React.FC = () => {
  const [banners, setBanners] = useState<Banner[]>([]);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await api.get<{ data: { banners: Banner[] } }>(
          "/home",
        );
        if (response?.data?.banners) {
          setBanners(response.data.banners);
        }
      } catch (error) {
        console.error("Failed to fetch banners", error);
      }
    };

    fetchBanners();
  }, []);

  if (banners.length === 0) return null;

  return (
    <div className="w-full bg-[#f4f7f5] py-4">
      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        loop={true}
        className="w-full"
      >
        {banners.map((banner) => {
          // Xử lý base URL cho image, do API có thể trả về domain relative
          const imgUrl = banner.image_path.startsWith("http")
            ? banner.image_path
            : `${BASE_URL.replace("/api", "")}${banner.image_path}`;

          return (
            <SwiperSlide key={banner.id}>
              <div className="flex flex-col items-center text-center gap-2 pb-8">
                <div className="w-full max-w-[320px] mx-auto">
                  <img
                    src={imgUrl}
                    alt={banner.alt_image || banner.name}
                    className="w-full max-h-[200px] object-contain rounded-xl"
                  />
                </div>

                <div className="flex flex-col items-center mt-2 px-2">
                  <h3 className="text-green-800 font-bold uppercase text-[12px] tracking-wide mb-1">
                    {banner.short_description}
                  </h3>

                  {/* Highlight Content có thể chứa HTML */}
                  <h1
                    className="text-green-800 font-bold text-3xl leading-tight"
                    dangerouslySetInnerHTML={{
                      __html: banner.highlight_content,
                    }}
                  />

                  <p className="text-black font-bold text-lg mb-2">
                    {banner.sale_up_content}{" "}
                    <span className="text-red-500">{banner.sale_up_text}</span>
                  </p>

                  <p className="text-gray-500 text-sm mb-6 max-w-[280px]">
                    {banner.sale_up_text_small}
                  </p>

                  <button className="bg-red-600 rounded-full px-8 py-3 text-white font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform">
                    Shop now
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
