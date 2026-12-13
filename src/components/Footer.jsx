import { Link } from "react-router-dom";

function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  const colStyle = {
    textAlign: "left",
  };

  const headingStyle = {
    fontSize: "15px",
    fontWeight: "700",
    margin: "0 0 18px",
    color: "#292929",
    textAlign: "left",
  };

  const linkStyle = {
    display: "block",
    fontSize: "14px",
    color: "#292929",
    textDecoration: "none",
    marginBottom: "12px",
    textAlign: "left",
  };

  const socialCircle = {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    border: "1px solid #d6d6d6",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#292929",
    fontSize: "14px",
    fontWeight: "700",
    textDecoration: "none",
  };

  return (
    <footer style={{ backgroundColor: "#ffffff", paddingTop: "30px", paddingBottom: "45px" }}>
      <div style={{ maxWidth: "1170px", margin: "0 auto", padding: "0 20px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "32px",
            maxWidth: "850px",
            marginBottom: "44px",
            textAlign: "left",
          }}
        >
          <div style={colStyle}>
            <h4 style={headingStyle}>Haqqımızda</h4>
            <Link to="/our-history" style={linkStyle} onClick={handleScrollTop}>
              Tariximiz
            </Link>
            <Link to="/news-notifications" style={linkStyle} onClick={handleScrollTop}>
              Xəbərlər və bildirişlər
            </Link>
            <Link to="/questions" style={linkStyle} onClick={handleScrollTop}>
              Siz soruşursunuz. Biz cavablandırırıq
            </Link>
            <Link to="/values-in-action" style={linkStyle} onClick={handleScrollTop}>
              Dəyərlərimiz
            </Link>
          </div>

          <div style={colStyle}>
            <h4 style={headingStyle}>Karyera</h4>
            <Link to="/careers" style={linkStyle} onClick={handleScrollTop}>
              İndi müraciət edin
            </Link>
          </div>

          <div style={colStyle}>
            <h4 style={headingStyle}>Xidmətlər</h4>
            <Link to="/wifi" style={linkStyle} onClick={handleScrollTop}>
              Wi-Fi
            </Link>
            <Link to="/mcdelivery" style={linkStyle} onClick={handleScrollTop}>
              McDelivery
            </Link>
            <Link to="/mcdrive" style={linkStyle} onClick={handleScrollTop}>
              MakAvto®
            </Link>
            <Link to="/download-app" style={linkStyle} onClick={handleScrollTop}>
              Mobil tətbiqi yükləyin
            </Link>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "20px",
            paddingBottom: "36px",
            borderBottom: "1px solid #e5e5e5",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" style={socialCircle}>f</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" style={socialCircle}>▶</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" style={socialCircle}>◎</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={socialCircle}>in</a>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
            <a
              href="https://apps.apple.com"
              target="_blank"
              rel="noreferrer"
              style={{
                backgroundColor: "#000000",
                color: "#ffffff",
                padding: "8px 16px",
                borderRadius: "6px",
                textDecoration: "none",
                display: "inline-flex",
                flexDirection: "column",
                lineHeight: "1.15",
                textAlign: "left",
              }}
            >
              <span style={{ fontSize: "9px" }}>Download on the</span>
              <span style={{ fontSize: "15px", fontWeight: "600" }}>App Store</span>
            </a>

            <a
              href="https://play.google.com"
              target="_blank"
              rel="noreferrer"
              style={{
                backgroundColor: "#000000",
                color: "#ffffff",
                padding: "8px 16px",
                borderRadius: "6px",
                textDecoration: "none",
                display: "inline-flex",
                flexDirection: "column",
                lineHeight: "1.15",
                textAlign: "left",
              }}
            >
              <span style={{ fontSize: "9px" }}>GET IT ON</span>
              <span style={{ fontSize: "15px", fontWeight: "600" }}>Google Play</span>
            </a>
          </div>
        </div>

        <div
          style={{
            paddingTop: "28px",
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: "10px",
            fontSize: "14px",
            color: "#292929",
          }}
        >
          <img
            src="/img/mcdonalds-logo.jpg"
            alt="McDonald's"
            style={{ height: "22px", width: "auto" }}
          />
          <span>© 2026 McDonald&apos;s Bütün hüquqlar qorunur</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;