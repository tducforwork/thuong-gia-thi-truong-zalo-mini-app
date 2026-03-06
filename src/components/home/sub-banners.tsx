import React, { useEffect, useState } from "react";
import { api, BASE_URL } from "../../services";

interface SubBanner {
  id: number;
  image_path: string;
  short_description: string;
  highlight_content: string;
  sale_up_content: string;
  sale_up_text: string;
  slug: string;
}

const SubBanners: React.FC = () => {
  const [subBanners, setSubBanners] = useState<SubBanner[]>([]);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await api.get<{ data: { sub_banners?: SubBanner[] } }>(
          "/home",
        );
        if (response?.data?.sub_banners) {
          setSubBanners(response.data.sub_banners);
        }
      } catch (error) {
        console.error("Failed to fetch sub banners", error);
      }
    };

    fetchBanners();
  }, []);

  if (subBanners.length === 0) return null;

  const bgColors = ["bg-[#265d3f]", "bg-[#1880bf]", "bg-[#edf0f2]"];
  const textColors = ["text-white", "text-white", "text-black"];
  const subTextColors = ["text-[#a8d3b8]", "text-[#9bd0f7]", "text-gray-500"];
  const badgeBgColors = ["bg-[#639074]", "bg-[#5aaae0]", "bg-[#b1b9c0]"];
  const badgeTextColors = ["text-white", "text-white", "text-black"];

  return (
    <div className="w-full px-4 py-6 bg-white flex flex-col gap-4">
      {subBanners.map((banner, index) => {
        const bgIdx = index % bgColors.length;
        const imgUrl = banner.image_path.startsWith("http")
          ? banner.image_path
          : `${BASE_URL.replace("/api", "")}${banner.image_path}`;

        const isLight = bgIdx === 2;

        return (
          <div
            key={banner.id}
            className={`w-full rounded-xl p-6 flex items-center justify-between relative overflow-hidden min-h-[160px] ${bgColors[bgIdx]}`}
          >
            <div className="z-10 flex flex-col gap-1 max-w-[55%]">
              <span
                className={`text-[10px] uppercase font-bold tracking-wider ${
                  isLight ? "text-gray-700" : "text-yellow-400"
                }`}
              >
                {banner.short_description || "SUMMER SALE"}
              </span>

              <h3
                className={`text-xl font-bold leading-tight ${textColors[bgIdx]}`}
              >
                {banner.highlight_content}
              </h3>

              <div
                className={`text-sm mt-1 flex items-center gap-2 ${textColors[bgIdx]}`}
              >
                <span>{banner.sale_up_content}</span>
                <span
                  className={`text-xs font-bold px-2 py-1 rounded-[4px] ${badgeBgColors[bgIdx]} ${badgeTextColors[bgIdx]}`}
                >
                  {banner.sale_up_text}
                </span>
              </div>

              <button className="bg-[#e92837] text-white rounded-md px-4 py-[6px] text-xs font-bold w-fit flex items-center gap-2 mt-3 active:scale-95 transition-transform">
                Shop Now
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                  className="w-3.5 h-3.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </button>
            </div>

            <div className="absolute top-0 left-0 w-[100%] h-full flex items-end justify-end">
              <img
                src={imgUrl}
                alt=""
                className="w-full h-auto object-contain object-right-bottom max-h-[140%] translate-y-[10%]"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SubBanners;
