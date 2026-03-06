import React from "react";

interface LikeProductIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  color?: string;
}

const LikeProductIcon: React.FC<LikeProductIconProps> = ({
  size,
  color = "#1A1A1A",
  width,
  height,
  ...props
}) => (
  <svg
    width="19"
    height="17"
    viewBox="0 0 19 17"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9.39804 15.6254C-7.26829 6.41364 4.39837 -3.58635 9.39804 2.73702C14.3984 -3.58636 26.065 6.41364 9.39804 15.6254Z"
      stroke="#1A1A1A"
      strokeWidth="1.5"
    />
  </svg>
);

export default LikeProductIcon;
