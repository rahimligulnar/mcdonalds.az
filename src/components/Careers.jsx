import { Link } from "react-router-dom";

function Careers() {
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
        Karyera
      </h1>

      <div style={{ marginBottom: "56px" }}>
        <img
          src="/img/careers-banner.jpg"
          alt="Karyera - Sənin ritminlə!"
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
          &ldquo;McDonald&apos;s&rdquo; ailəsinə qoşulun
        </h2>

        <p
          style={{
            fontSize: "15px",
            lineHeight: "1.65",
            margin: "0 0 28px",
          }}
        >
          &ldquo;McDonald&apos;s&rdquo;da karyera yüksəlişinə hazırsınız?
          <br />
          İstər ilk işinizdə, istər yarı iş günü, istərsə də ömürlük
          karyeranızda, &ldquo;McDonald&apos;s&rdquo; sizi yeni təcrübəyə
          çevrilən bacarıq, bilik və münasibətlərlə təmin edir. Sahiyyə
          işçisindən İT mütəxəssislərinə, müəllimlərdən sahibkarlara qədər –
          &ldquo;McDonald&apos;s&rdquo;da saysız-hesabsız karyera yolları inşa
          edilib. Və biz daha çox insana uğurlu başlanğıc etməyə dəstək
          olmağa çalışırıq.
          <br />
          Əgər sizdə də &ldquo;McDonald&apos;s&rdquo; ailəsinə qoşulmaq istəyi
          varsa, zəhmət olmasa,{" "}
          <Link
            to="/contact"
            style={{ color: "#1d5bbf", textDecoration: "underline" }}
          >
            onlayn müraciət formasını
          </Link>{" "}
          doldurun.
        </p>

        <p style={{ fontSize: "15px", lineHeight: "1.6", margin: 0 }}>
          Briqada üzvünün vəzifə təlimatı:{" "}
          <a
            href="https://mcdonalds.az/files/HR_Jobdescription_AZ.pdf"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#1d5bbf", textDecoration: "underline" }}
          >
            https://mcdonalds.az/files/HR_Jobdescription_AZ.pdf
          </a>
        </p>
      </section>
    </main>
  );
}

export default Careers;