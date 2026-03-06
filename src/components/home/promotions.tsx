import React, { useEffect, useState } from "react";
import { api, BASE_URL } from "../../services";
import ProductItem, { Product } from "../product-item";

interface PromotionTranslation {
  id: number;
  name: string;
}

interface Promotion {
  id: number;
  name: string;
  translations_language?: PromotionTranslation[];
  products: Product[];
}

const Promotions: React.FC = () => {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [activeTabId, setActiveTabId] = useState<number | null>(null);

  useEffect(() => {
    const fetchPromotions = async () => {
      try {
        const response = await api.get<{ data: { promotions?: Promotion[] } }>(
          "/home",
        );
        if (response?.data?.promotions && response.data.promotions.length > 0) {
          setPromotions(response.data.promotions);
          setActiveTabId(response.data.promotions[0].id);
        }
      } catch (error) {
        console.error("Failed to fetch promotions", error);
      }
    };

    fetchPromotions();
  }, []);

  if (promotions.length === 0) return null;

  return (
    <section className="popular-products relative w-full overflow-hidden">
      <img
        className="popular-deco popular-deco--right absolute right-0 top-0 z-0"
        src={`${BASE_URL.replace(
          "/api",
          "",
        )}/frontend/images/tgtt/popular-deco-right.png`}
        alt=""
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
      <img
        className="popular-deco popular-deco--left absolute left-0 top-0 z-0"
        src={`${BASE_URL.replace(
          "/api",
          "",
        )}/frontend/images/tgtt/popular-deco-left.png`}
        alt=""
        onError={(e) => (e.currentTarget.style.display = "none")}
      />

      <div className="popular-products-wrapper flex flex-col items-center justify-center relative z-10 -mt-[30px] sm:-mt-[113px]">
        <div className="container-xxl popular-header w-full px-4 text-center">
          <h2 className="popular-title text-white font-bold text-xl uppercase mb-4 mt-8">
            KHUYẾN MÃI HOT
          </h2>
          <div className="popular-tabs flex overflow-x-auto gap-2 scrollbar-none pb-2 w-full snap-x justify-start sm:justify-center">
            {promotions.map((promotion) => {
              const tabName =
                promotion.translations_language?.[0]?.name || promotion.name;
              const isActive = activeTabId === promotion.id;

              return (
                <button
                  key={promotion.id}
                  className={`popular-tab shrink-0 snap-center transition-all ${
                    isActive ? "popular-tab--active" : ""
                  }`}
                  data-tab={`promo-${promotion.id}`}
                  onClick={() => setActiveTabId(promotion.id)}
                >
                  <span>{tabName}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="container-xxl w-full px-4">
          <div className="tab-content pt-4">
            {promotions.map((promotion) => (
              <div
                key={promotion.id}
                id={`promo-${promotion.id}`}
                className={`tab-pane fade-in ${
                  activeTabId === promotion.id ? "active block" : "hidden"
                }`}
              >
                {promotion.products && promotion.products.length > 0 ? (
                  <div className="product-grid">
                    {promotion.products.map((product) => (
                      <ProductItem key={product.id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div className="w-full text-center text-white py-4 opacity-80">
                    <p>Sản phẩm đang cập nhật!</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Promotions;
