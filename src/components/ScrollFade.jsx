import useScrollAnimation from "../hooks/useScrollAnimation";

export default function ScrollFade({ as: Tag = "div", delay = 0, className = "", children, ...props }) {
  const ref = useScrollAnimation();

  return (
    <Tag
      ref={ref}
      className={`scroll-fade ${className}`}
      style={{ "--delay": `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  );
}
