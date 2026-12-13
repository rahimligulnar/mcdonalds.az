const valueCards = [
  {
    id: 1,
    title: "Keyfiyyətli yemək",
    description:
      "İstifadə etdiyimiz ərzaqlar və məhz məsuliyyətli təchizatçılardan alınan məhsullara üstünlük verməyimiz haqqında məlumatlarla tanış olun.",
    image: "/img/values-quality-food.jpg",
  },
  {
    id: 2,
    title: "Sağlam ətraf mühit",
    description:
      "İqlim dəyişikliyinə qarşı mübarizə çərçivəsində atıla biləcək addımları təbliğ edirik və ətraf mühiti tullantılardan qorumağa kömək edirik.",
    image: "/img/values-environment.jpg",
  },
  {
    id: 3,
    title: "Cəmiyyətə dəstək",
    description:
      "Çətin vaxtlarda cəmiyyətə dəstək oluruq.",
    image: "/img/values-community.jpg",
  },
];

function ValuesInAction() {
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
        Dəyərlərimiz
      </h1>

      <div style={{ marginBottom: "56px" }}>
        <img
          src="/img/values-hero.jpg"
          alt="Dəyərlərimiz"
          style={{
            width: "100%",
            height: "auto",
            maxHeight: "560px",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>

      <div style={{ maxWidth: "880px", marginBottom: "52px", textAlign: "left" }}>
        <h2
          style={{
            fontSize: "34px",
            fontWeight: "700",
            margin: "0 0 18px",
            color: "#222222",
            lineHeight: 1.25,
          }}
        >
          Daha yaxşısına doğru yolumuz.
        </h2>

        <p
          style={{
            fontSize: "15px",
            color: "#4a4a4a",
            margin: 0,
            lineHeight: 1.7,
          }}
        >
          Əvvəldən etibarən doğru olanı etməyə qərarlıyıq. Hər gün, dünyanın hər
          yerində insan resurslarımızdan, proseslərdən və üsullardan düşünülmüş
          şəkildə faydalanaraq yeməkləri daha keyfiyyətli etmək, təchizatçı
          seçiminə daha məsuliyyətli yanaşmaq, cəmiyyətə daha böyük dəstək
          vermək və ətraf mühiti daha yaxşı etmək üçün çalışırıq.
          &ldquo;McDonald&apos;s&rdquo;ın dəyərlərinə uyğun olaraq vəziyyəti daha
          yaxşısına doğru dəyişməyə nail olmaq istəyirik və bu hədəfə çatmağın
          yollarını özümüz üçün müəyyən etmişik.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          columnGap: "36px",
          rowGap: "52px",
        }}
      >
        {valueCards.map((item) => (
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
                fontSize: "30px",
                fontWeight: "700",
                lineHeight: 1.25,
                margin: "0 0 14px",
                color: "#222222",
              }}
            >
              {item.title}
            </h3>

            <p
              style={{
                fontSize: "14px",
                color: "#4a4a4a",
                lineHeight: 1.6,
                margin: "0 0 22px",
              }}
            >
              {item.description}
            </p>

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

export default ValuesInAction;