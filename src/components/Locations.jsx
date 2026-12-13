const restaurants = [
  {
    name: "Fəvvarələr meydanı",
    address: "Bakı şəhəri, Səbail rayonu, Nizami küç., 340-cı məhəllə",
    phone: "+994 77 488 01 01",
    hours: "08:00–02:00",
    mcdelivery: "08:00–02:00",
  },
  {
    name: "Gənclik",
    address: "Bakı şəhəri, Nərimanov rayonu, F.X. Xoyski, 830-cu məhəllə",
    phone: "+994 77 488 01 02",
    hours: "08:00–01:00",
    makavto: "07:30–04:00",
    mcdelivery: "08:00–04:00",
  },
  {
    name: "Nəriman Nərimanov",
    address: "Bakı şəhəri, Nərimanov rayonu, Təbriz, 1959",
    phone: "+994 77 488 01 03",
    hours: "08:00–01:00",
    makavto: "07:30–03:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "Memar Əcəmi",
    address: "Bakı şəhəri, Nəsimi rayonu, M.Cəfərov küç., 3005-ci məhəllə",
    phone: "+994 77 488 01 04",
    hours: "08:00–01:00",
    makavto: "07:30–03:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "Şüvəlan Park",
    address: "Bakı şəhəri, Xəzər rayonu, Şüvəlan ŞTQ, Almas İldırım (Şüvəlan qəs.), ev 68",
    phone: "+994 77 488 01 05",
    hours: "09:00–00:00",
    makavto: "07:30–01:00",
    mcdelivery: "07:30–01:00",
  },
  {
    name: "Əhmədli",
    address: "Bakı şəhəri, Xətai rayonu, Sarayevo küç., 1e, 2322-ci məhəllə",
    phone: "+994 77 488 01 06",
    hours: "08:00–01:00",
    makavto: "07:30–03:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "Neftçilər",
    address: "Bakı şəhəri, Nizami rayonu, Qara Qarayev pr., 59b",
    phone: "+994 77 488 01 07",
    hours: "08:00–01:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "28 Mall",
    address: "Bakı şəhəri, Nəsimi rayonu, Azadlıq pr., 15a/4",
    phone: "+994 77 488 01 08",
    hours: "09:00–23:00",
  },
  {
    name: "Park Bulvar",
    address: "Bakı şəhəri, Səbail rayonu, Neftçilər pr., Dənizkənarı Milli Park",
    phone: "+994 77 488 01 09",
    hours: "10:00–23:00",
  },
  {
    name: "Hava limanı",
    address: "Bakı şəhəri, Xəzər rayonu, Binə ŞTQ, H.Əliyev adına Hava Limanı",
    phone: "+994 77 488 01 10",
    hours: "04:00–03:30",
  },
  {
    name: "Gənclik Mall",
    address: "Bakı şəhəri, Nərimanov rayonu, F.X. Xoyski pr., 830-835-cı məhəllə",
    phone: "+994 77 488 01 12",
    hours: "09:00–23:00",
  },
  {
    name: "Amburan Mall",
    address: "Bakı şəhəri, Sabunçu rayonu, Bilgəh ŞTQ Mərdəkan (Dairə )- Zagulba– Bilgəh yolu.",
    phone: "+994 77 488 01 14",
    hours: "09:00–00:00",
    makavto: "07:30–01:00",
    mcdelivery: "08:00–01:00",
  },
  {
    name: "Gəncə Mall",
    address: "Gəncə şəhəri, Heydər Əliyev pr., Həsən Əliyev küçəsi ilə kəsişmənin cənub şərq hissəsi",
    phone: "+994 77 488 01 13",
    hours: "09:00–23:00",
  },
  {
    name: "Koroğlu m/s. Bravo hipermarket",
    address: "Bakı şəhəri, Nizami rayonu, Heydər Əliyev pr., 172 saylı sahə",
    phone: "+994 77 488 01 16",
    hours: "08:00–01:00",
    mcdelivery: "08:00–01:00",
  },
  {
    name: "Sahil",
    address: "Bakı şəhəri, Səbail rayonu, Üzeyir Hacıbəyov və Bülbül prospektinin kəsişməsi, 207-ci məhəllə, 2-ci giriş",
    phone: "+994 77 488 01 15",
    hours: "08:00–01:00",
    mcdelivery: "08:00–01:00",
  },
  {
    name: "20 Yanvar m/s. Bravo hipermarket",
    address: "Bakı şəhəri, Nəsimi rayonu Tbilisi pr., 3007",
    phone: "+994 77 488 01 17",
    hours: "08:00–01:00",
    makavto: "07:30–03:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "Binəqədi. Bravo supermarket",
    address: "Bakı şəhəri, Binəqədi rayonu, Şövkət Məmmədova, 2",
    phone: "+994 77 488 01 20",
    hours: "08:00–01:00",
    makavto: "07:30–03:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "Sumqayıt (Sülh küçəsi)",
    address: "Sumqayıt şəhəri, Sülh küçəsi, Bağça Şəhər yaşayış kompleksi, bina 16a",
    phone: "+994 77 488 01 19",
    hours: "08:00–01:00",
    makavto: "07:30–01:00",
    mcdelivery: "09:00–01:00",
  },
  {
    name: "Dəniz Mall",
    address: "Bakı şəhəri, Səbail rayonu, Neftçilər Prospekti, 26a",
    phone: "+994 77 488 01 18",
    hours: "09:00–23:00",
  },
  {
    name: "Grand Hayat",
    address: "Bakı şəhəri, Yasamal rayonu, Tbilisi prospekti, 1054-cü məhəllə",
    phone: "+994 77 488 01 21",
    hours: "08:00–01:00",
    makavto: "07:30–03:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "Blue Center",
    address: "Bakı şəhəri, Xətai rayonu, 8 Noyabr prospekti, Nargilə dairəsinin yanı",
    phone: "+994 77 488 01 22",
    hours: "08:00–01:00",
    makavto: "08:00–02:00",
    mcdelivery: "08:00–02:00",
  },
  {
    name: "Sumqayıt (Səməd Vurğun küçəsi)",
    address: "Sumqayıt şəhəri, Səməd Vurğun küçəsi, 124",
    phone: "+994 77 488 01 23",
    hours: "08:00–01:00",
    mcdelivery: "09:00–01:00",
  },
  {
    name: '"Crescent Mall"',
    address: "Bakı şəhəri, Neftçilər prospekti 68",
    phone: "+994 77 488 01 26",
    hours: "09:00–23: 00",
  },
  {
    name: "Nəsimi Mall",
    address: "Bakı şəhəri, Nəsimi rayonu, Azadlıq prospekti, 100",
    phone: "+994 77 488 01 24",
    hours: "08:00–01:00",
    mcdelivery: "08:00–04:00",
  },
  {
    name: '"Sea Breeze"',
    address: "Nardaran qəsəbəsi, Sea Breeze Resort",
    phone: "+994 77 488 01 25",
    hours: "Həftəiçi (11:00-20:00) • Həftəsonu (11:00-23:00)",
    mcdelivery: "Həftəiçi (11:00-20:00) • Həftəsonu (11:00-23:00)",
  },
  {
    name: "Bakıxanov",
    address: "Bakı şəhəri, Sabunçu rayonu, Bakıxanov qəsəbəsi, Sülh küçəsi, 105",
    phone: "+994 77 488 01 27",
    hours: "08:00–01:00",
    makavto: "07:30–03:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "Ağ şəhər",
    address: "Bakı şəhəri, Mərkəzi Bulvar küçəsi 8",
    phone: "+994 77 488 01 28",
    hours: "08:00–03:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "Metropark",
    address: "Bakı şəhəri, Təbriz küçəsi, 106a",
    phone: "+994 77 488 01 33",
    hours: "10:00–22:00",
  },
  {
    name: "Sevinc Mall",
    address: "Bakı şəhəri, Tofiq Abbasov küçəsi 5",
    phone: "+994 77 488 01 29",
    hours: "10:00–23:00",
    mcdelivery: "10:00–22:45",
  },
  {
    name: "İnşaatçılar",
    address: "Bakı şəhəri, Abbas Mirzə Şərifzadə küçəsi, 257",
    phone: "+994 77 488 01 32",
    hours: "08:00–01:00",
    makavto: "07:30–03:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "Qala. Rahat Gourmet Market",
    address: "Xəzər r., Qala küçəsi 15, Mərdəkan Şossesi 114, Qala qəs.döngəsi, Socar YDM-dən sonra yolun sağında",
    phone: "+994 77 488 01 34",
    hours: "08:00-01:00",
    makavto: "07:30-02:00",
    mcdelivery: "08:00-02:00",
  },
  {
    name: "Xırdalan",
    address: "Abşeron rayonu, Xırdalan şəhəri, Qalubiyyə küç.",
    phone: "+994 77 488 01 36",
    hours: "08:00–01:00",
    makavto: "07:30–03:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "Yeni Yasamal",
    address: "Bakı şəhəri, Əsəd Əhmədov küçəsi / Arif Mehdiyev küçəsi, giriş 2",
    phone: "+994 77 488 01 37",
    hours: "08:00–01:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "Baş Ofis",
    address: "Bakı şəhəri, Neftçilər prospekti 64, City Tower",
    phone: "+994 12 599 12 99",
    hours: "09:00-18:00",
  },
  {
    name: "Nizami Mall",
    address: "Bakı şəhəri, Şıxəli Qurbanov küçəsi 23",
    phone: "+994 77 488 01 35",
    hours: "08:00–01:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "Elmlər Akademiyası (Tezliklə)",
    address: "Bakı şəhəri, Yasamal ray,Bəxtiyar Vahabzadə 14",
    phone: "+994 77 488 01 39",
    hours: "08:00–01:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "Badamdar",
    address: "Bakı şəhəri, Badamdar qəsəbəsi, Badamdar şosesi, 210",
    phone: "+994 77 488 01 38",
    hours: "08:00–01:00",
    makavto: "07:30–03:00",
    mcdelivery: "08:00–03:00",
  },
  {
    name: "Abşeron (tezliklə)",
    address: "Bakı şəhəri",
    phone: "+994 77 488 01 40",
  },
];

function Locations() {
  const lineStyle = {
    fontSize: "14px",
    lineHeight: "1.5",
    color: "#292929",
    margin: "0 0 6px",
  };

  return (
    <main
      style={{
        maxWidth: "1170px",
        margin: "24px auto 80px",
        padding: "0 20px",
        textAlign: "left",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "48px",
          fontWeight: "700",
          color: "#292929",
          margin: "0 0 42px",
        }}
      >
        Ünvanlarımız
      </h1>

      <div style={{ marginBottom: "64px" }}>
        <img
          src="/img/locations-banner.jpg"
          alt="Ünvanlarımız"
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
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(460px, 1fr))",
          columnGap: "64px",
          rowGap: "52px",
        }}
      >
        {restaurants.map((item) => (
          <div key={item.name}>
            <h2
              style={{
                fontSize: "26px",
                fontWeight: "700",
                color: "#292929",
                margin: "0 0 14px",
              }}
            >
              {item.name}
            </h2>

            <p style={lineStyle}>
              <strong>Ünvan:</strong> {item.address}
            </p>

            {item.phone && (
              <p style={lineStyle}>
                <strong>Telefon nömrəsi:</strong>{" "}
                <a
                  href={`tel:${item.phone.replace(/\s+/g, "")}`}
                  style={{ color: "#1a73e8", textDecoration: "none" }}
                >
                  {item.phone}
                </a>
              </p>
            )}

            {item.hours && (
              <p style={lineStyle}>
                <strong>İş saatları:</strong> {item.hours}
              </p>
            )}

            {item.makavto && (
              <p style={lineStyle}>
                <strong>MakAvto:</strong> {item.makavto}
              </p>
            )}

            {item.mcdelivery && (
              <p style={lineStyle}>
                <strong>McDelivery:</strong> {item.mcdelivery}
              </p>
            )}
          </div>
        ))}
      </section>
    </main>
  );
}

export default Locations;