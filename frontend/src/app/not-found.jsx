export default function NotFound() {
  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "#0b0c10",
      color: "#ffffff",
      fontFamily: "Arial, sans-serif",
      textAlign: "center",
      padding: "24px"
    }}>
      <h1 style={{ fontSize: "64px", margin: 0 }}>404</h1>

      <h2 style={{ marginTop: "16px" }}>
        Page Not Found
      </h2>

      <p style={{ color: "#a1a1aa", marginTop: "8px" }}>
        The page you are looking for does not exist.
      </p>

      <a
        href="/"
        style={{
          marginTop: "24px",
          padding: "12px 24px",
          background: "#dc2626",
          color: "#ffffff",
          textDecoration: "none",
          borderRadius: "6px",
          fontWeight: "600"
        }}
      >
        Back to ArenaX
      </a>
    </main>
  );
}
