import React, { useEffect, useState } from "react";
import { api } from "../../services";
import ProductItem, { Product } from "../product-item";
import StarRating from "../partials/star-rating";
import CartIcon from "../icon/CartIcon";
import LikeProductIcon from "../icon/LikeProductIcon";
import EyesIcon from "../icon/EyesIcon";
import { formatCurrency } from "../../utils/format";

interface Category {
  id: number;
  name: string;
  products: Product[];
}

interface Banner {
  id: number;
  name: string;
  image_path: string;
  short_description: string;
  slug: string;
}

const FeaturedToday: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("cat-all");
  const [data, setData] = useState<{
    hotCategoryProducts: Category[];
    allFeaturedProducts: Product[];
    productBestSeller: Product[];
    productTrending: Product[];
    productNew: Product[];
    productTopRate: Product[];
    featured_today_banner: Banner | null;
    hot_sale_banner: Banner | null;
  } | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get<any>("/home");
        if (response.data) {
          setData({
            hotCategoryProducts: response.data.hotCategoryProducts || [],
            allFeaturedProducts: response.data.allFeaturedProducts || [],
            productBestSeller: response.data.productBestSeller || [],
            productTrending: response.data.productTrending || [],
            productNew: response.data.productNew || [],
            productTopRate: response.data.productTopRate || [],
            featured_today_banner: response.data.featured_today_banner || null,
            hot_sale_banner: response.data.hot_sale_banner || null,
          });
        }
      } catch (error) {
        console.error("Failed to fetch featured today data", error);
      }
    };
    fetchData();
  }, []);

  if (!data) return null;

  const renderSmallProductDeals = (
    products: Product[],
    title: string,
    showFlashSaleBage = false,
  ) => {
    return (
      <div className="deal-column w-full flex-1">
        <h4 className="text-lg font-bold mb-4 uppercase">{title}</h4>
        {products.slice(0, 3).map((product) => (
          <div
            key={product.id}
            className="deal-item position-relative bg-white rounded-lg p-3 mb-4 flex gap-3 shadow-sm hover:shadow-md transition-shadow"
          >
            {product.old_price > product.price && (
              <div className="product-bage absolute top-2 left-2 z-10 text-[10px] w-auto h-auto px-2 py-1">
                Sale{" "}
                {Math.round(
                  ((product.old_price - product.price) / product.old_price) *
                    100,
                )}
                %
              </div>
            )}

            {showFlashSaleBage && (
              <div className="product-bage-flash-sale absolute top-2 right-2 z-10">
                <img
                  src="/src/static/tgtt/bage-flash-sale.png"
                  alt="Flash Sale"
                  className="w-[30px]"
                />
              </div>
            )}

            <img
              className="w-20 h-20 object-cover rounded-md"
              src={
                product.avatar_path
                  ? product.avatar_path.startsWith("http")
                    ? product.avatar_path
                    : `https://thuong-gia-thi-truong.dev.web360.vn${
                        product.avatar_path.startsWith("/")
                          ? product.avatar_path
                          : `/${product.avatar_path}`
                      }`
                  : "https://via.placeholder.com/150"
              }
              alt={product.name}
            />

            <div className="product-deal-show d-flex flex-column justify-content-center flex-1 w-full overflow-hidden">
              <span className="text-sm font-medium line-clamp-2">
                {product.name}
              </span>
              <div className="deal-price flex flex-col mt-1">
                <strong className="text-red-500 font-bold text-sm">
                  {formatCurrency(product.price)}
                </strong>
                {product.old_price > product.price && (
                  <small className="line-through text-gray-400 text-xs">
                    {formatCurrency(product.old_price)}
                  </small>
                )}
              </div>
              <div className="mt-1 scale-90 origin-left">
                <StarRating rating={product.avg_rating || 0} />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <section className="featured-today pb-8">
      <div className="container-xxl featured-header flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 px-4">
        <h3 className="text-xl font-bold uppercase m-0">Nổi Bật Hôm Nay</h3>
        <div className="featured-tabs flex overflow-x-auto gap-4 scrollbar-none whitespace-nowrap">
          <a
            className={`featured-tab cursor-pointer font-medium pb-2 border-b-2 transition-colors ${
              activeTab === "cat-all"
                ? "active border-red-500 text-red-500"
                : "border-transparent text-gray-500 hover:text-red-500"
            }`}
            onClick={() => setActiveTab("cat-all")}
          >
            Tất cả
          </a>
          {data.hotCategoryProducts.map((category) => (
            <a
              key={category.id}
              className={`featured-tab cursor-pointer font-medium pb-2 border-b-2 transition-colors ${
                activeTab === `cat-${category.id}`
                  ? "active border-red-500 text-red-500"
                  : "border-transparent text-gray-500 hover:text-red-500"
              }`}
              onClick={() => setActiveTab(`cat-${category.id}`)}
            >
              {category.name}
            </a>
          ))}
        </div>
      </div>

      <div className="container-xxl featured-grid px-4">
        {/* Banner Chính Nổi Bật */}
        {data.featured_today_banner && (
          <div className="featured-banner relative rounded-xl overflow-hidden mb-6">
            <img
              src={
                data.featured_today_banner.image_path.startsWith("http")
                  ? data.featured_today_banner.image_path
                  : `https://thuong-gia-thi-truong.dev.web360.vn${
                      data.featured_today_banner.image_path.startsWith("/")
                        ? data.featured_today_banner.image_path
                        : `/${data.featured_today_banner.image_path}`
                    }`
              }
              alt={data.featured_today_banner.name}
              className="w-full h-auto object-cover"
            />
            <div className="featured-banner__content absolute top-1/2 left-8 -translate-y-1/2 text-white p-4">
              <span className="block mb-2 text-sm">
                {data.featured_today_banner.name}
              </span>
              <h4 className="text-2xl font-bold mb-4">
                {data.featured_today_banner.short_description
                  .split("\r\n")
                  .map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      <br />
                    </React.Fragment>
                  ))}
              </h4>
              <button className="btn btn-shop flex items-center gap-2 bg-red-600 px-4 py-2 rounded-lg text-white font-medium hover:bg-red-700 transition-colors">
                Shop now
              </button>
            </div>
          </div>
        )}

        {/* Nội Dung Tabs Sản Phẩm */}
        <div className="tab-content w-full mb-8">
          {/* Tab Tất cả */}
          <div
            className={`tab-pane ${
              activeTab === "cat-all" ? "block" : "hidden"
            }`}
          >
            {data.allFeaturedProducts.length > 0 ? (
              <div className="featured-products grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {data.allFeaturedProducts.map((product) => (
                  <ProductItem key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="col-12 text-center text-muted w-100 italic py-10">
                <p>Sản phẩm đang cập nhật!</p>
              </div>
            )}
          </div>

          {/* Các tab Danh Mục Riêng */}
          {data.hotCategoryProducts.map((category) => (
            <div
              key={category.id}
              className={`tab-pane ${
                activeTab === `cat-${category.id}` ? "block" : "hidden"
              }`}
            >
              {category.products && category.products.length > 0 ? (
                <div className="featured-products grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {category.products.map((product) => (
                    <ProductItem key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="col-12 text-center text-muted w-100 italic py-10">
                  <p>Sản phẩm đang cập nhật!</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Khối Hot Deals Bên Dưới (Best seller, Trending, New, Top Rate) */}
        <div className="container-xxl hot-deals !px-0 mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {renderSmallProductDeals(data.productBestSeller, "Bán chạy nhất")}
            {renderSmallProductDeals(
              data.productTrending,
              "Sản phẩm thịnh hành",
            )}
            {renderSmallProductDeals(
              data.productNew,
              "Sản phẩm mới thêm",
              true,
            )}
            {renderSmallProductDeals(data.productTopRate, "Top Rated", true)}
          </div>

          {/* Banner Hot Sale Bến Dưới Cùng */}
          {data.hot_sale_banner && (
            <div className="deal-banner mt-8 relative rounded-xl overflow-hidden">
              <img
                src={
                  data.hot_sale_banner.image_path.startsWith("http")
                    ? data.hot_sale_banner.image_path
                    : `https://thuong-gia-thi-truong.dev.web360.vn${
                        data.hot_sale_banner.image_path.startsWith("/")
                          ? data.hot_sale_banner.image_path
                          : `/${data.hot_sale_banner.image_path}`
                      }`
                }
                alt={data.hot_sale_banner.name}
                className="w-full h-[200px] object-cover"
              />
              <div className="deal-banner__content absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white flex flex-col items-center">
                <span className="text-sm font-medium uppercase tracking-wider">
                  {data.hot_sale_banner.name}
                </span>
                <h4 className="mt-2 text-2xl font-bold whitespace-pre-wrap text-center">
                  {data.hot_sale_banner.short_description
                    .split("\r\n")
                    .map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        <br />
                      </React.Fragment>
                    ))}
                </h4>
                <button className="btn mt-4 flex items-center gap-2 bg-red-600 px-4 py-2 rounded-lg text-white font-medium hover:bg-red-700 transition-colors">
                  Shop now
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedToday;
