import React from "react";

interface EyesIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  color?: string;
}

const EyesIcon: React.FC<EyesIconProps> = ({
  size,
  color = "#1A1A1A",
  width,
  height,
  ...props
}) => (
  <svg
    width="19"
    height="15"
    viewBox="0 0 19 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9.42278 0.75C3.22794 0.75 0.75 7.20905 0.75 7.20905C0.75 7.20905 3.22794 13.6667 9.42278 13.6667C15.6176 13.6667 18.0956 7.20905 18.0956 7.20905C18.0956 7.20905 15.6176 0.75 9.42278 0.75V0.75Z"
      stroke="#1A1A1A"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.42262 10.334C10.2441 10.334 11.0319 10.0047 11.6128 9.41869C12.1937 8.83264 12.52 8.03779 12.52 7.20898C12.52 6.38018 12.1937 5.58533 11.6128 4.99928C11.0319 4.41322 10.2441 4.08398 9.42262 4.08398C8.60113 4.08398 7.81329 4.41322 7.23241 4.99928C6.65153 5.58533 6.3252 6.38018 6.3252 7.20898C6.3252 8.03779 6.65153 8.83264 7.23241 9.41869C7.81329 10.0047 8.60113 10.334 9.42262 10.334V10.334Z"
      stroke="#1A1A1A"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default EyesIcon;
