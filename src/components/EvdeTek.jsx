import { Link } from "react-router-dom";

function EvdeTek() {
  return (
    <main style={{ maxWidth: "1020px", margin: "36px auto 90px", padding: "0 20px", color: "#292929" }}>
      <h1
        style={{
          textAlign: "center",
          fontSize: "44px",
          fontWeight: "700",
          lineHeight: "1.2",
          margin: "0 0 36px",
        }}
      >
        &ldquo;Evdə tək&rdquo; — McDonald&apos;s®-da Yeni il hekayəsi
      </h1>

      <div style={{ marginBottom: "36px" }}>
        <img
          src="/img/banner.jpg"
          alt="Evdə tək Menyusu"
          style={{
            width: "100%",
            borderRadius: "6px",
            display: "block",
            objectFit: "cover",
          }}
        />
      </div>

      <div style={{ fontSize: "15px", lineHeight: "1.65", display: "flex", flexDirection: "column", gap: "16px", marginBottom: "36px" }}>
        <p style={{ margin: 0 }}>
          Sevimli filmlər, rahat qış axşamları və bayram həyəcanı — Yeni il əhval-ruhiyyəsi məhz belə anlardan yaranır.
        </p>
        <p style={{ margin: 0 }}>
          Bu il McDonald&apos;s® sizi əfsanəvi &ldquo;Evdə tək&rdquo; filminin ab-havasını yaşamağa dəvət edir və ən sevilən bayram hekayələrindən birindən ilhamlanan xüsusi &ldquo;Evdə tək&rdquo; menyusunu təqdim edir.
        </p>
        <p style={{ margin: 0 }}>
          Xüsusi &ldquo;Evdə tək&rdquo; menyusu orta və böyük ölçülərdə təqdim olunur. Menyuya seçimə uyğun olaraq Big Mac®, McChicken®, Royal Çizburger, Dabl Çizburger, Filet-O-Fish® və ya 9 ədəd Çiken McNuggets® daxildir. Menyuda həmçinin yeni Pizza McShaker® ədviyyatlı kartof fri, içki və dörd fərqli dizaynda təqdim olunan kolleksiya corablarından bir cüt yer alır.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(220px, 1fr))",
          gap: "32px",
          justifyItems: "center",
          marginBottom: "36px",
        }}
      >
        <img src="/img/sock-1.png" alt="Evdə tək corab 1" style={{ maxWidth: "240px", width: "100%", objectFit: "contain" }} />
        <img src="/img/sock-2.png" alt="Evdə tək corab 2" style={{ maxWidth: "240px", width: "100%", objectFit: "contain" }} />
        <img src="/img/sock-3.png" alt="Evdə tək corab 3" style={{ maxWidth: "240px", width: "100%", objectFit: "contain" }} />
        <img src="/img/sock-4.png" alt="Evdə tək corab 4" style={{ maxWidth: "240px", width: "100%", objectFit: "contain" }} />
      </div>

      <div style={{ fontSize: "15px", lineHeight: "1.65", display: "flex", flexDirection: "column", gap: "16px", marginBottom: "32px" }}>
        <p style={{ margin: 0 }}>
          Hər bir corab cütü &ldquo;Evdə tək&rdquo; filmindən ilhamlanan unikal dizayna malikdir. Bütün kolleksiyanı toplayın və qış günlərinizə bayram əhval-ruhiyyəsi qatın.
        </p>
        <p style={{ margin: 0 }}>
          Kampaniya çərçivəsində yeni Pizza McShaker® Kartof Fri də təqdim olunur — tanış kartof frinin pizza dadı ilə fərqli və ləzzətli birləşməsi.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "28px", marginBottom: "36px" }}>
        <img src="/img/pizza-mcshaker.png" alt="Pizza McShaker Kartof Fri" style={{ maxWidth: "240px", width: "100%", objectFit: "contain" }} />
        <p style={{ margin: 0, fontSize: "15px", lineHeight: "1.65" }}>
          Kampaniyanın daha bir xüsusi əlavəsi isə bayram görünüşünüzü tamamlayacaq &ldquo;Evdə tək&rdquo; tematik papağıdır.
        </p>
        <img src="/img/evde-tek-hat.png" alt="Evdə tək tematik papaq" style={{ maxWidth: "240px", width: "100%", objectFit: "contain" }} />
      </div>

      <div style={{ fontSize: "15px", lineHeight: "1.65", display: "flex", flexDirection: "column", gap: "16px", marginBottom: "40px" }}>
        <p style={{ margin: 0 }}>
          <strong>McDonald&apos;s® mobil tətbiqinin</strong> istifadəçilərini əlavə bonus gözləyir. &ldquo;Evdə tək&rdquo; menyusunu alarkən QR kodu skan edin və hər menyu üçün əlavə <strong>100 xal</strong> qazanın.
        </p>
        <p style={{ margin: 0 }}>
          <strong>1 dekabr – 4 yanvar</strong> tarixlərində McDonald&apos;s® mobil tətbiqində hər gün xüsusi təkliflər və sürprizlərlə dolu bayram advent təqvimi təqdim olunacaq.
        </p>
        <p style={{ margin: 0 }}>
          Qoy bu qış McDonald&apos;s® ilə birlikdə xoş anlar, sevindirici sürprizler, sevimli dadlar və unudulmaz xatirələrlə dolu olsun!
        </p>
      </div>

      <Link
        to="/menu"
        style={{
          display: "inline-block",
          backgroundColor: "#ffbc0d",
          color: "#292929",
          fontWeight: "600",
          padding: "12px 28px",
          borderRadius: "4px",
          textDecoration: "none",
        }}
      >
        Menyuya bax
      </Link>
    </main>
  );
}

export default EvdeTek;