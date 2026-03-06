import React from "react";

interface CartIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  color?: string;
}

const CartIcon: React.FC<CartIconProps> = ({
  size,
  color = "#1A1A1A",
  width,
  height,
  ...props
}) => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 17 17"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4.81657 6.48336H2.31657L0.649902 15.65H15.6499L13.9832 6.48336H11.4832M4.81657 6.48336V3.98336C4.81657 2.14241 6.30895 0.650024 8.1499 0.650024C9.99085 0.650024 11.4832 2.14241 11.4832 3.98336V6.48336M4.81657 6.48336H11.4832M4.81657 6.48336V8.98336M11.4832 6.48336V8.98336"
      stroke="#1A1A1A"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default CartIcon;
