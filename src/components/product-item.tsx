import React from "react";
import { BASE_URL } from "../services";
import { formatCurrency } from "../utils/format";
import StarRating from "./partials/star-rating";
import CartIcon from "./icon/CartIcon";
import LikeProductIcon from "./icon/LikeProductIcon";
import EyesIcon from "./icon/EyesIcon";

export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  old_price: number;
  avatar_path: string | null;
  out_of_stock: number;
  avg_rating?: number;
  // Các field khác nếu cần
}

interface ProductItemProps {
  product: Product;
}

const ProductItem: React.FC<ProductItemProps> = ({ product }) => {
  const imgUrl = product.avatar_path
    ? product.avatar_path.startsWith("http")
      ? product.avatar_path
      : `${BASE_URL.replace("/api", "")}${
          product.avatar_path.startsWith("/")
            ? product.avatar_path
            : `/${product.avatar_path}`
        }`
    : "https://via.placeholder.com/150";

  const discountPercent =
    product.old_price > product.price
      ? Math.round(
          ((product.old_price - product.price) / product.old_price) * 100,
        )
      : 0;

  const avgRating = product.avg_rating || 0;
  const roundedRating = Math.round(avgRating);

  return (
    <div className="product-item bg-light">
      <a href="#" className="product-thumb">
        <img src={imgUrl} alt={product.name} />
        {discountPercent > 0 && (
          <div className="product-bage">Sale {discountPercent}%</div>
        )}
        <div className="product-hidden-img">
          <div className="product-hidden-img-item product-hidden-like-product">
            <LikeProductIcon />
          </div>
          <div className="product-hidden-img-item product-hidden-see-product">
            <EyesIcon />
          </div>  
        </div>
      </a>
      <div className="product-info">
        <div className="product-title">
          <a href="#">{product.name}</a>
        </div>
        <div className="product-action flex items-center justify-between mt-2">
          <div className="product-price flex flex-col">
            <span className="price font-bold text-red-600">
              {formatCurrency(product.price)}
            </span>
            {discountPercent > 0 && (
              <span className="old-price line-through text-gray-400 text-xs">
                {formatCurrency(product.old_price)}
              </span>
            )}
          </div>
          <div className="product-btn">
            {product.out_of_stock == 0 ? (
              <button className="btn btn-addcart w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200">
                <CartIcon />
              </button>
            ) : (
              <span className="badge bg-danger text-white text-xs px-2 py-1 rounded">
                Hết
              </span>
            )}
          </div>
        </div>

        <StarRating rating={avgRating} />
      </div>
    </div>
  );
};

export default ProductItem;
