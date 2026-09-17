import type { CSSProperties, ReactNode } from "react";

type FallbackScreenProps = {
  label: string;
  title: string;
  description: string;
  reference?: string;
  action: ReactNode;
};

export const fallbackActionStyle: CSSProperties = {
  boxSizing: "border-box",
  display: "inline-flex",
  minHeight: "42px",
  alignItems: "center",
  justifyContent: "center",
  padding: "10px 22px",
  border: "1px solid #ffffff",
  borderRadius: "9999px",
  backgroundColor: "transparent",
  color: "#ffffff",
  font: "inherit",
  fontSize: "14px",
  lineHeight: 1,
  textDecoration: "none",
  cursor: "pointer",
};

export function FallbackScreen({
  label,
  title,
  description,
  reference,
  action,
}: FallbackScreenProps) {
  return (
    <main
      style={{
        boxSizing: "border-box",
        display: "flex",
        minHeight: "100svh",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        backgroundColor: "#000000",
        color: "#ffffff",
        textAlign: "center",
      }}
    >
      <p
        style={{
          margin: 0,
          fontSize: "12px",
          lineHeight: 1.4,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </p>

      <h1
        style={{
          margin: "16px 0 0",
          fontSize: "clamp(2rem, 4vw, 3rem)",
          fontWeight: 500,
          lineHeight: 1.1,
        }}
      >
        {title}
      </h1>

      <p
        style={{
          maxWidth: "448px",
          margin: "16px 0 0",
          fontSize: "14px",
          lineHeight: 1.6,
          opacity: 0.6,
        }}
      >
        {description}
      </p>

      {reference ? (
        <p
          style={{
            margin: "12px 0 0",
            fontSize: "12px",
            lineHeight: 1.5,
            opacity: 0.4,
          }}
        >
          Reference: {reference}
        </p>
      ) : null}

      <div
        style={{
          marginTop: "32px",
        }}
      >
        {action}
      </div>
    </main>
  );
}
