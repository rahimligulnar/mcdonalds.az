import { Link } from "react-router-dom";

function McDrive() {
  const inlineLinkStyle = {
    color: "#2b6cb0",
    textDecoration: "underline",
  };

  return (
    <section
      style={{
        maxWidth: "1060px",
        margin: "0 auto",
        padding: "48px 20px 72px",
        color: "#292929",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "48px",
          fontWeight: "700",
          margin: "0 0 36px",
          color: "#222222",
          letterSpacing: "-0.5px",
        }}
      >
        MakAvto®
      </h1>

      <div style={{ marginBottom: "56px" }}>
        <img
          src="/img/makavto-hero.jpg"
          alt="MakAvto®"
          style={{
            width: "100%",
            height: "auto",
            maxHeight: "560px",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>

      <div style={{ maxWidth: "880px", textAlign: "left" }}>
        <h2
          style={{
            fontSize: "34px",
            fontWeight: "700",
            margin: "0 0 18px",
            color: "#222222",
            lineHeight: 1.25,
          }}
        >
          Avtomobildən çıxmadan &ldquo;McDonald&apos;s&rdquo;da xidmət
        </h2>

        <p
          style={{
            fontSize: "15px",
            color: "#4a4a4a",
            margin: "0 0 38px",
            lineHeight: 1.7,
          }}
        >
          Acmısınızsa nəzərə alın ki, &ldquo;McDonald&apos;s&rdquo;ın MakAvto
          xidməti sevdiyiniz dadlı yeməkləri sifariş etmək üçün rahat və
          təmassız bir yoldur.{" "}
          <Link to="/restaurant-locations" style={inlineLinkStyle}>
            &ldquo;McDonald&apos;s&rdquo; restoranları üzrə axtarış
          </Link>{" "}
          bölməsinə daxil olub öz poçt kodunuzu daxil edərək MakAvto xidməti
          təklif edən &ldquo;McDonald&apos;s&rdquo; restoranlarından özünüzə
          daha yaxın olanını tapın və digər faydalı məlumatlar əldə edin.
        </p>

        <h3
          style={{
            fontSize: "16px",
            fontWeight: "700",
            margin: "0 0 22px",
            color: "#222222",
          }}
        >
          &ldquo;McDonald&apos;s&rdquo; MakAvto ilə bağlı tez-tez verilən
          suallar:
        </h3>

        <div style={{ marginBottom: "24px" }}>
          <p
            style={{
              fontSize: "15px",
              fontWeight: "700",
              margin: "0 0 6px",
              color: "#222222",
              lineHeight: 1.6,
            }}
          >
            &bull; MakAvto xidməti təklif edən &ldquo;McDonald&apos;s&rdquo;
            restoranlarından mənə daha yaxın olanı hansıdır?
          </p>
          <p
            style={{
              fontSize: "15px",
              color: "#4a4a4a",
              margin: 0,
              lineHeight: 1.65,
            }}
          >
            MakAvto xidməti təklif edən &ldquo;McDonald&apos;s&rdquo;
            restoranlarından sizə daha yaxın olanını tapmaq üçün{" "}
            <Link to="/restaurant-locations" style={inlineLinkStyle}>
              &ldquo;McDonald&apos;s&rdquo; restoranları üzrə axtarış
            </Link>{" "}
            bölməsinə daxil olun və ya{" "}
            <Link to="/download-app" style={inlineLinkStyle}>
              &ldquo;McDonald&apos;s&rdquo;ın mobil tətbiqini yükləyin.
            </Link>
          </p>
        </div>

        <div>
          <p
            style={{
              fontSize: "15px",
              fontWeight: "700",
              margin: "0 0 6px",
              color: "#222222",
              lineHeight: 1.6,
            }}
          >
            &bull; &ldquo;McDonald&apos;s&rdquo; MakAvto hansı saatlarda xidmət
            göstərir?
          </p>
          <p
            style={{
              fontSize: "15px",
              color: "#4a4a4a",
              margin: 0,
              lineHeight: 1.65,
            }}
          >
            &ldquo;McDonald&apos;s&rdquo; MakAvto-nun iş saatlarını öyrənmək
            üçün{" "}
            <Link to="/restaurant-locations" style={inlineLinkStyle}>
              &ldquo;McDonald&apos;s&rdquo; restoranları üzrə axtarış
            </Link>{" "}
            bölməsinə daxil olun və ya{" "}
            <Link to="/download-app" style={inlineLinkStyle}>
              &ldquo;McDonald&apos;s&rdquo;ın mobil tətbiqini yükləyin.
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default McDrive;