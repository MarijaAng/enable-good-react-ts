import type { SectionLayoutProps } from "../../types/layout";

export const SectionLayout = ({
  title,
  subtitle,
  children,
  bgColor,
  titleSize,
  textColor,
}: SectionLayoutProps) => {
  return (
    <>
      <div style={{ backgroundColor: `${bgColor ? bgColor : "transparent"}` }}>
        <div className="container">
          <div className="sectionTitle">
            {titleSize === "h1" ? (
              <h1 style={{ color: textColor || "inherit" }}>{title}</h1>
            ) : (
              <h2 style={{ color: textColor || "inherit" }}>{title}</h2>
            )}
            <p style={{ color: textColor || "inherit" }}>{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </>
  );
};
