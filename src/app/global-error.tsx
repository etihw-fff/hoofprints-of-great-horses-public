"use client";

type GlobalErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <html lang="ja">
      <head>
        <title>Something went wrong | Hoofprints of Great Horses</title>
      </head>

      <body
        style={{
          margin: 0,
          backgroundColor: "#000000",
          color: "#ffffff",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <main
          style={{
            minHeight: "100svh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "12px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            Error
          </p>

          <h1
            style={{
              margin: "16px 0 0",
              fontSize: "clamp(2rem, 5vw, 4rem)",
              fontWeight: 500,
            }}
          >
            Something went wrong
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
            A critical error occurred. Please try again.
          </p>

          {error.digest ? (
            <p
              style={{
                margin: "12px 0 0",
                fontSize: "12px",
                opacity: 0.4,
              }}
            >
              Reference: {error.digest}
            </p>
          ) : null}

          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "32px",
              padding: "8px 20px",
              border: "1px solid #ffffff",
              backgroundColor: "transparent",
              color: "#ffffff",
              font: "inherit",
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
