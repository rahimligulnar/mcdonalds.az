const newsItems = [
  {
    id: 1,
    title: "Toffee Nut Latte",
    image: "/img/news-toffee-nut-latte.jpg",
  },
  {
    id: 2,
    title: "McCafé®-də yeni dad — Spanish Latte!",
    image: "/img/news-spanish-latte.jpg",
  },
  {
    id: 3,
    title: "Mənim McDonald's-ımı qur!",
    image: "/img/news-build-mcdonalds.jpg",
  },
  {
    id: 4,
    title: "“Evdə tək” — McDonald's®-da Yeni il hekayəsi",
    image: "/img/news-evde-tek.jpg",
  },
  {
    id: 5,
    title: "Yeni Çiken Tenders ilə tanış ol!",
    image: "/img/news-chicken-tenders.jpg",
  },
  {
    id: 6,
    title: "Uşaq şənlikləri McDonald's restoranlarında !",
    image: "/img/news-kids-parties.jpg",
  },
  {
    id: 7,
    title: "McCafe®",
    image: "/img/news-mccafe.jpg",
  },
];

function NewsNotifications() {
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
        Xəbərlər və bildirişlər
      </h1>

      <div style={{ marginBottom: "56px" }}>
        <img
          src="/img/news-hero.jpg"
          alt="Xəbərlər və bildirişlər"
          style={{
            width: "100%",
            height: "auto",
            maxHeight: "560px",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>

      <h2
        style={{
          fontSize: "34px",
          fontWeight: "700",
          margin: "0 0 32px",
          color: "#222222",
          textAlign: "left",
        }}
      >
        Bütün yeniliklərdən xəbərdar olun.
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          columnGap: "36px",
          rowGap: "52px",
        }}
      >
        {newsItems.map((item) => (
          <article key={item.id} style={{ textAlign: "left" }}>
            <div style={{ marginBottom: "22px" }}>
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: "100%",
                  aspectRatio: "16 / 9",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>

            <h3
              style={{
                fontSize: "28px",
                fontWeight: "700",
                lineHeight: 1.25,
                margin: "0 0 22px",
                color: "#222222",
              }}
            >
              {item.title}
            </h3>

            <button
              type="button"
              style={{
                display: "inline-block",
                backgroundColor: "#ffbc0d",
                color: "#292929",
                fontSize: "14px",
                fontWeight: "500",
                border: "none",
                cursor: "pointer",
                padding: "12px 24px",
                borderRadius: "4px",
              }}
            >
              Daha ətraflı
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default NewsNotifications;