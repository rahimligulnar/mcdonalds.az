import { useState } from "react";

function Subscribe() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim()) {
      return;
    }
    setSubmitted(true);
    setFormData({ firstName: "", lastName: "", email: "" });
  };

  const inputStyle = {
    width: "100%",
    border: "none",
    borderBottom: "1px solid #d4d4d4",
    padding: "10px 4px",
    fontSize: "15px",
    color: "#292929",
    backgroundColor: "transparent",
    outline: "none",
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    color: "#555555",
    marginBottom: "6px",
  };

  return (
    <main
      style={{
        maxWidth: "1170px",
        margin: "36px auto 90px",
        padding: "0 20px",
        color: "#292929",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "48px",
          fontWeight: "700",
          margin: "0 0 42px",
        }}
      >
        McDonald&apos;s E-məktublara abunəlik
      </h1>

      <div style={{ marginBottom: "56px" }}>
        <img
          src="/img/subscribe-banner.jpg"
          alt="McDonald's E-məktublara abunəlik"
          style={{
            width: "100%",
            maxHeight: "540px",
            objectFit: "cover",
            borderRadius: "4px",
            display: "block",
          }}
        />
      </div>

      <section
        style={{
          maxWidth: "740px",
          margin: "0 auto",
          textAlign: "left",
        }}
      >
        <h2
          style={{
            fontSize: "24px",
            fontWeight: "700",
            margin: "0 0 10px",
          }}
        >
          E-məktublarımıza abunə olun
        </h2>

        <p
          style={{
            fontSize: "15px",
            color: "#292929",
            margin: "0 0 32px",
          }}
        >
          Təkliflər, gələcək aksiyalar haqqında məlumat və daha çoxunu əldə edin.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "26px" }}
        >
          <div>
            <label htmlFor="firstName" style={labelStyle}>
              * Ad
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              required
              value={formData.firstName}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="lastName" style={labelStyle}>
              * Soyad
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              required
              value={formData.lastName}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="email" style={labelStyle}>
              * E-mail
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={{ paddingTop: "8px" }}>
            <button
              type="submit"
              style={{
                backgroundColor: "#ffbc0d",
                color: "#292929",
                fontSize: "14px",
                fontWeight: "600",
                padding: "13px 26px",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              E-məktublara abunəlik
            </button>
          </div>

          {submitted && (
            <p
              style={{
                margin: 0,
                fontSize: "15px",
                fontWeight: "500",
                color: "#1a7f37",
              }}
            >
              Abunəliyiniz qeydə alındı.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default Subscribe;