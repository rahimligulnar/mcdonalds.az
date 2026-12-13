import { Link } from "react-router-dom";

function AboutFood() {
  const btnStyle = {
    display: "inline-block",
    backgroundColor: "#ffbc0d",
    color: "#292929",
    fontSize: "14px",
    fontWeight: "500",
    padding: "13px 32px",
    borderRadius: "4px",
    textDecoration: "none",
  };

  return (
    <main style={{ maxWidth: "1170px", margin: "24px auto 70px", padding: "0 20px" }}>
      {/* BAŞLIK */}
      <h1
        style={{
          textAlign: "center",
          fontSize: "48px",
          fontWeight: "700",
          color: "#292929",
          margin: "0 0 42px",
        }}
      >
        Yeməklərimiz haqqında
      </h1>

      {/* BÜYÜK GÖRSEL */}
      <div style={{ marginBottom: "56px" }}>
        <img
          src="/img/beef.jpg"
          alt="Yeməklərimiz haqqında"
          style={{
            width: "100%",
            maxHeight: "540px",
            objectFit: "cover",
            borderRadius: "4px",
            display: "block",
          }}
        />
      </div>

      {/* METİN BLOĞU */}
      <section style={{ maxWidth: "1020px", margin: "0 auto 60px", textAlign: "left" }}>
        <h2
          style={{
            fontSize: "34px",
            fontWeight: "700",
            color: "#292929",
            margin: "0 0 24px",
          }}
        >
          Mal Əti İstehsalı və Təchizatı
        </h2>

        <div
          style={{
            fontSize: "15px",
            lineHeight: "1.65",
            color: "#292929",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <p style={{ margin: 0 }}>
            McDonald&apos;s Azərbaycan restoranlarında təqdim olunan bütün mal əti kotletləri yerli
            mənşəlidir və yüksək keyfiyyət standartlarına uyğun şəkildə hazırlanır. Ətin
            tədarükündən emalına, dondurulmasından restoranlara çatdırılmasına qədər bütün
            mərhələlər yalnız Azərbaycanın daxilində həyata keçirilir.
          </p>

          <p style={{ margin: 0 }}>
            McDonald&apos;s üçün ət Azərbaycanın şimal bölgəsində yerləşən heyvandarlıq
            təsərrüfatında yetişdirilən iribuynuzlu heyvanlardan əldə olunur. Heyvanlar tamamilə
            təsərrüfatın özündə istehsal olunan, qatqısız və təbii yemlərlə qidalanır. Sağlamlıq
            vəziyyətlərinə daimi baytarlıq nəzarəti tətbiq edilir.
          </p>

          <p style={{ margin: 0 }}>
            Ətin emalı Bakının Buzovna qəsəbəsində yerləşən &ldquo;AzProtein Foods Group&rdquo;
            fabrikində həyata keçirilir. Burada McDonald&apos;s üçün ayrılmış xüsusi istehsal xətti
            mövcuddur. Ət halal qaydalara uyğun şəkildə kəsildikdən sonra üç mərhələdən ibarət
            prosesdən keçir: xırdalanır, Formax xətti ilə formalaşdırılır və spiral dondurucuda
            dondurulur. İstehsal zamanı ətə heç bir qatqı və ya əlavə edilmir — istifadə olunan
            məhsul 100% saf mal ətidir.
          </p>

          <p style={{ margin: 0 }}>
            İstehsalat sahəsi ISO 22000, HACCP və Halal sertifikatlarına malikdir. Ət gündəlik
            laborator analizlərdən keçirilir. Eyni zamanda, istehsal prosesinə McDonald&apos;s-ın
            yerli və beynəlxalq komandaları tərəfindən davamlı nəzarət olunur. Məhsul nümunələri
            mütəmadi olaraq McDonald&apos;s Avropa Keyfiyyət Mərkəzinə (Münhen, Almaniya)
            göndərilir və orada müxtəlif testlərdən keçirilir. &ldquo;AzProtein&rdquo; müəssisəsi
            həm elan olunmuş, həm də xəbərsiz beynəlxalq auditlərə cəlb olunur.
          </p>

          <p style={{ margin: 0 }}>
            Dondurulmuş məhsul xüsusi soyuducu yük maşınları ilə fabrikdən mərkəzi anbara, oradan
            isə sifarişə əsasən restoranlara daşınır. Təchizat zənciri boyunca temperatur rejiminə
            ciddi nəzarət edilir və bu HACCP sistemində əsas kritik nəzarət nöqtələrindən biridir.
            Hər bir nəqliyyat vasitəsi temperatur loqqerləri ilə təchiz olunub və məhsul qəbul
            edilərkən temperatur göstəriciləri yoxlanılır.
          </p>

          <p style={{ margin: 0 }}>
            Restoranlara çatdırılan kotletlər qril avadanlığında bişirilir. Bişirildikdən sonra
            onlara yalnız bir çimdik duz və istiot əlavə edilir — əlavə heç bir inqrediyent
            istifadə olunmur.
          </p>

          <p style={{ margin: 0 }}>
            McDonald&apos;s üçün əsas dəyər istehlakçıların inamıdır. Məhz buna görə ətin mənşəyi,
            hazırlanması və təhlükəsizliyi ilə bağlı bütün mərhələlər şəffaf şəkildə qurulub və
            mütəmadi nəzarətdə saxlanılır. Azərbaycanda istehsal olunan bu məhsullar həm yerli,
            həm də beynəlxalq keyfiyyət və qida təhlükəsizliyi standartlarına cavab verir.
          </p>
        </div>
      </section>

      {/* YOUTUBE VİDEO BÖLMƏSİ */}
      <section style={{ maxWidth: "1020px", margin: "0 auto 80px" }}>
        <div
          style={{
            position: "relative",
            width: "100%",
            paddingBottom: "56.25%",
            height: 0,
            overflow: "hidden",
            borderRadius: "4px",
            backgroundColor: "#000",
          }}
        >
          <iframe
            src="https://www.youtube.com/embed/_lGAZWxaWBI"
            title="100% mal əti, 100% halal, 100% yerli - McDonald's Azerbaijan"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              border: 0,
            }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>

      {/* ALT 2-Lİ KARTLAR */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "32px",
          textAlign: "left",
        }}
      >
        {/* Kart 1 */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <img
            src="/img/delivery.jpeg"
            alt="Biz keyfiyyətə sadiq qalırıq"
            style={{
              width: "100%",
              height: "310px",
              objectFit: "cover",
              borderRadius: "4px",
              marginBottom: "24px",
            }}
          />
          <h3
            style={{
              fontSize: "28px",
              fontWeight: "700",
              color: "#292929",
              margin: "0 0 14px",
            }}
          >
            Biz keyfiyyətə sadiq qalırıq
          </h3>
          <p
            style={{
              fontSize: "15px",
              lineHeight: "1.55",
              color: "#292929",
              margin: "0 0 26px",
            }}
          >
            Biz yeməklərimizin hazırlanma üsullarını və onlara daxil olan ərzaqların keyfiyyətini
            daima təkmilləşdiririk.
          </p>
          <Link to="/menu" style={{ ...btnStyle, marginTop: "auto" }}>
            Daha ətraflı
          </Link>
        </div>

        {/* Kart 2 */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <img
            src="/img/careers-card.jpg"
            alt="Tez-tez verilən suallar"
            style={{
              width: "100%",
              height: "310px",
              objectFit: "cover",
              borderRadius: "4px",
              marginBottom: "24px",
            }}
          />
          <h3
            style={{
              fontSize: "28px",
              fontWeight: "700",
              color: "#292929",
              margin: "0 0 14px",
            }}
          >
            Tez-tez verilən suallar
          </h3>
          <p
            style={{
              fontSize: "15px",
              lineHeight: "1.55",
              color: "#292929",
              margin: "0 0 26px",
            }}
          >
            Sizi maraqlandıran suallara cavab tapın.
          </p>
          <Link to="/contact" style={{ ...btnStyle, marginTop: "auto" }}>
            Daha ətraflı
          </Link>
        </div>
      </section>
    </main>
  );
}

export default AboutFood;