import React from "react";
import starActiveSvg from "../../static/tgtt/star-active.svg";
import starDeactiveSvg from "../../static/tgtt/star-deactive.svg";

interface StarRatingProps {
  rating: number;
}

const StarRating: React.FC<StarRatingProps> = ({ rating }) => {
  const roundedRating = Math.round(rating);

  return (
    <div className="product-rating">
      <ul>
        {Array.from({ length: 5 }).map((_, index) => {
          const i = index + 1;
          const starIconUrl =
            i <= roundedRating ? starActiveSvg : starDeactiveSvg;

          return (
            <li key={index}>
              <img src={starIconUrl} alt={`Star ${i}`} />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default StarRating;
