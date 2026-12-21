const SpotlightCard = ({ children, className = "", onClick, as = "div" }) => {
  const Component = as;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-card ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
};

export default SpotlightCard;
