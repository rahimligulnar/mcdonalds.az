import { useState } from "react";

const restaurantTimes = {
  "Fəvvarələr meydanı": ["10:00", "12:00", "14:00", "16:00"],
  Gənclik: ["10:00", "12:00", "14:00", "16:00"],
  "Nəriman Nərimanov": ["10:00", "12:00", "14:00", "16:00"],
  "Memar Əcəmi": ["10:00", "12:00", "14:00", "16:00"],
  Əhmədli: ["10:00", "12:00", "14:00", "16:00"],
  Neftçilər: ["10:00", "12:00", "14:00", "16:00"],
  "28 Mall": ["11:00", "13:00", "15:00", "17:00"],
  "Gənclik Mall": ["11:00", "13:00", "15:00", "17:00"],
  "Dəniz Mall": ["11:00", "13:00", "15:00", "17:00"],
  "Sumqayıt (Sülh küçəsi)": ["10:00", "12:00", "14:00", "16:00"],
};

function OpenDoors() {
  const [formData, setFormData] = useState({
    surname: "",
    name: "",
    phone: "+994 ",
    email: "",
    restaurant: "",
    time: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    fontSize: "14px",
    color: "#292929",
    backgroundColor: "#ffffff",
    border: "1px solid #d9d9d9",
    borderRadius: "4px",
    boxSizing: "border-box",
    outline: "none",
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    fontWeight: "600",
    color: "#292929",
    marginBottom: "8px",
    textAlign: "left",
  };

  const availableTimes = formData.restaurant
    ? restaurantTimes[formData.restaurant] || ["10:00", "12:00", "14:00", "16:00"]
    : [];

  const handleRestaurantChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      restaurant: e.target.value,
      time: "",
    }));
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="mc-opendoors-page">
      <div className="mc-opendoors-hero">
        <img
          src="/img/open-doors-banner.jpg"
          alt="Açıq mətbəx proqramı"
          className="mc-opendoors-img"
        />
      </div>

      <section className="mc-opendoors-intro">
        <h2 className="mc-opendoors-title">
          &ldquo;Açıq Mətbəx&rdquo; proqramı haqqında
        </h2>

        <p style={{ margin: "0 0 22px" }}>
          McDonald&apos;s sizi mətbəximizi yaxından tanımağa dəvət edir! Burada siz sevimli
          yeməklərinizin necə hazırlandığını, yüksək keyfiyyət və təhlükəsizlik standartlarının
          necə qorunduğunu öz gözlərinizlə görəcəksiniz. Bu proqram real insanlar, real proseslər və
          gerçək McDonald&apos;s haqqında daha çox öyrənmək üçün unikal fürsətdir.
        </p>

        <p style={{ margin: "0 0 18px" }}>Ekskursiya Azərbaycan dilində keçiriləcək.</p>

        <p style={{ margin: "0 0 22px" }}>
          Ekskursiyada yalnız 16 yaş və yuxarı qonaqlar iştirak edə bilərlər.
        </p>

        <p style={{ margin: "0 0 14px" }}>
          <strong>Diqqət!</strong> Müraciət formasını doldurmadan öncə, proqramda iştirak üçün
          nəzərdə tutulmuş &ldquo;Mətbəx ziyarətçisinin sağlamlıq bəyannaməsi&rdquo; ilə tanış
          olmağınız vacibdir. Bu bəyannamə seçdiyiniz restoranda təqdim ediləcək və ekskursiyadan
          əvvəl imzalanmalıdır.
        </p>

        <p style={{ margin: "0 0 24px" }}>
          <a
            href="#open-doors-form"
            style={{ color: "#1a73e8", textDecoration: "underline", fontSize: "14px" }}
          >
            &ldquo;Mətbəx ziyarətçisinin sağlamlıq bəyannaməsi&rdquo; ilə tanış olun
          </a>
        </p>

        <p style={{ margin: "0 0 24px" }}>
          Müraciət formasını doldurarkən bütün xanaların tam və düzgün şəkildə qeyd edilməsi
          məcburidir. Qeydiyyat zamanı sizə uyğun restoranı və tarixi seçməlisiniz. Ekskursiya
          günü təyin etdiyiniz vaxta gəlib çatmaq üçün restorana ən azı 15 dəqiqə əvvəl
          gəlməyiniz xahiş olunur. Restorana gəldikdə növbə menecerinə müraciət edin, o, sizi
          qeydiyyata alacaq və ekskursiya barədə qısa məlumat verəcək.
        </p>

        <p style={{ margin: 0 }}>Sizə restoranımızda xoş və yaddaqalan anlar arzulayırıq!</p>
      </section>

      <section id="open-doors-form" className="mc-opendoors-form-card">
        <h3 className="mc-opendoors-form-title">
          &ldquo;Açıq Mətbəx&rdquo; proqramında iştirak üçün sorğu anketi
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="mc-opendoors-grid">
            <div>
              <label style={labelStyle}>
                Soyad <span style={{ color: "#da291c" }}>*</span>
              </label>
              <input
                type="text"
                required
                value={formData.surname}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, surname: e.target.value }));
                  setSubmitted(false);
                }}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>
                Ad <span style={{ color: "#da291c" }}>*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, name: e.target.value }));
                  setSubmitted(false);
                }}
                style={inputStyle}
              />
            </div>
          </div>

          <div className="mc-opendoors-grid">
            <div>
              <label style={labelStyle}>
                Telefon nömrəsi <span style={{ color: "#da291c" }}>*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="+994 XX XXX XX XX"
                value={formData.phone}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, phone: e.target.value }));
                  setSubmitted(false);
                }}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>
                Elektron poçt ünvanı <span style={{ color: "#da291c" }}>*</span>
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, email: e.target.value }));
                  setSubmitted(false);
                }}
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>
              Üstünlük verilən restoran <span style={{ color: "#da291c" }}>*</span>
            </label>
            <select
              required
              value={formData.restaurant}
              onChange={handleRestaurantChange}
              style={{ ...inputStyle, color: formData.restaurant ? "#292929" : "#777777" }}
            >
              <option value="">Restoran seçin</option>
              {Object.keys(restaurantTimes).map((rest) => (
                <option key={rest} value={rest}>
                  {rest}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: "28px" }}>
            <label style={labelStyle}>
              Üstünlük verilən vaxt <span style={{ color: "#da291c" }}>*</span>
            </label>
            <select
              required
              disabled={!formData.restaurant}
              value={formData.time}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, time: e.target.value }));
                setSubmitted(false);
              }}
              style={{
                ...inputStyle,
                color: formData.time ? "#292929" : "#777777",
                backgroundColor: !formData.restaurant ? "#f7f7f7" : "#ffffff",
              }}
            >
              <option value="">
                {formData.restaurant ? "Vaxt seçin" : "Əvvəlcə restoran seçin"}
              </option>
              {availableTimes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              backgroundColor: "#ffbc0d",
              color: "#292929",
              fontSize: "15px",
              fontWeight: "600",
              padding: "14px 24px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Müraciət göndər
          </button>

          {submitted && (
            <p
              style={{
                marginTop: "18px",
                marginBottom: 0,
                textAlign: "center",
                fontSize: "14px",
                fontWeight: "600",
                color: "#1b7a3d",
              }}
            >
              Müraciətiniz qeydə alındı ({formData.restaurant} — {formData.time}).
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default OpenDoors;