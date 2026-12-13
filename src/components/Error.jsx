import { Link } from "react-router-dom";

function Error() {
  return (
    <section
      className="mc-container"
      style={{
        maxWidth: "720px",
        margin: "0 auto",
        padding: "72px 16px",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "56px", fontWeight: "700", marginBottom: "12px" }}>
        404
      </h1>
      <p style={{ fontSize: "18px", color: "#4a4a4a", marginBottom: "24px" }}>
        Səhifə tapılmadı.
      </p>
      <Link
        to="/"
        style={{
          display: "inline-block",
          backgroundColor: "#ffbc0d",
          color: "#292929",
          padding: "10px 20px",
          borderRadius: "4px",
          textDecoration: "none",
          fontWeight: "600",
        }}
      >
        Ana səhifəyə qayıt
      </Link>
    </section>
  );
}

export default Error;