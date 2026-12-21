const BrandMark = ({ className = "h-7 w-auto", inverted = false }) => {
  const fill = inverted ? "#0b0912" : "url(#ya-aurora-grad)";
  return (
    <svg
      viewBox="0 0 112 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="YA Monogram"
    >
      {!inverted && (
        <defs>
          <linearGradient
            id="ya-aurora-grad"
            x1="0"
            y1="18"
            x2="112"
            y2="18"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#88dcfb" />
            <stop offset="50%" stopColor="#c8b6ff" />
            <stop offset="100%" stopColor="#f7a8c4" />
          </linearGradient>
        </defs>
      )}
      {/* Sharp geometric stylized monogram inspired by reference mark */}
      <path
        d="M4 6H14.5L22.5 21L30.5 6H41L27 30H18L4 6Z"
        fill={fill}
      />
      <path
        d="M46 6H54L40 30H32L46 6Z"
        fill={fill}
        opacity={inverted ? 0.8 : 0.9}
      />
      <path
        d="M58 30L72 6H81L95 30H84.5L81.8 24.8H71.2L68.5 30H58ZM73.8 18.6H79.2L76.5 13L73.8 18.6Z"
        fill={fill}
      />
      <path
        d="M97 6H106.5L109.5 30H100L97 6Z"
        fill={fill}
        opacity={inverted ? 0.65 : 0.72}
      />
    </svg>
  );
};

export default BrandMark;
