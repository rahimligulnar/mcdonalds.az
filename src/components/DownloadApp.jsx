import { Link } from "react-router-dom";

function DownloadApp() {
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
        McDonald&apos;s Tətbiqi
      </h1>

      <div style={{ marginBottom: "56px" }}>
        <img
          src="/img/download-app.jpg"
          alt="McDonald's Tətbiqi"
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
          maxWidth: "1020px",
          margin: "0 auto",
          textAlign: "left",
        }}
      >
        <h2
          style={{
            fontSize: "34px",
            fontWeight: "700",
            lineHeight: "1.3",
            margin: "0 0 24px",
          }}
        >
          &ldquo;McDonald&apos;s&rdquo;ın mobil tətbiqini yükləyin.
        </h2>

        <p
          style={{
            fontSize: "30px",
            fontWeight: "600",
            lineHeight: "1.35",
            margin: "0 0 48px",
          }}
        >
          &ldquo;McDonald&apos;s&rdquo;ın mobil tətbiqinin{" "}
          <a
            href="https://apps.apple.com"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#1d5bbf", textDecoration: "underline" }}
          >
            &ldquo;iOS&rdquo;
          </a>{" "}
          və{" "}
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#1d5bbf", textDecoration: "underline" }}
          >
            &ldquo;Android&rdquo;
          </a>{" "}
          versiyalarını yükləyin – xüsusi təkliflər və digər məlumatlar əldə
          edin.
        </p>

        <h3
          style={{
            fontSize: "28px",
            fontWeight: "700",
            lineHeight: "1.3",
            margin: "0 0 14px",
          }}
        >
          Tətbiqimiz vasitəsilə sizə kömək etməyə şad olarıq
        </h3>

        <p style={{ fontSize: "15px", lineHeight: "1.6", margin: 0 }}>
          <Link
            to="/contact"
            style={{ color: "#1d5bbf", textDecoration: "underline" }}
          >
            Mobil tətbiqlə bağlı rəy formasını
          </Link>{" "}
          doldurub mesaj şəklində bizə göndərin.
        </p>
      </section>
    </main>
  );
}

export default DownloadApp;