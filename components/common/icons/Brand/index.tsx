import { type SVGProps, memo } from "react";

interface IBrandIcon extends SVGProps<SVGSVGElement> {
  width?: number;
  height?: number;
  color?: string;
}

const BrandIcon = ({ width = 33, height = 19, color = "#f47e63", ...props }: IBrandIcon) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    color={color}
    width={width}
    height={height}
    fill="currentColor"
    {...props}
  >
    <path
      fill="currentColor"
      d="M9.038 18.076 0 9.038 9.038 0l1.79 1.77-5.976 5.976h22.313L21.189 1.77 22.979 0l9.038 9.038-9.038 9.038-1.79-1.79 5.976-5.955H4.852l5.976 5.956-1.79 1.79Z"
    />
  </svg>
);

export default memo(BrandIcon);
