import { Link } from "react-router-dom";

const serviceCards = [
  {
    id: 1,
    title: "MakAvto®",
    description: "Avtomobildən çıxmadan “McDonald's”da xidmət",
    image: "/img/makavto-hero.jpg",
    to: "/mcdrive",
  },
  {
    id: 2,
    title: "McDelivery",
    description: "“McDonald's”dan yemək sifarişlərinin çatdırılması.",
    image: "/img/mcdelivery-banner.jpg",
    to: "/mcdelivery",
  },
  {
    id: 3,
    title: "McDonald's Tətbiqi",
    description: "“McDonald's”ın mobil tətbiqini yükləyin.",
    image: "/img/download-app.jpg",
    to: "/download-app",
  },
];

function FreeWifi() {
  const questionStyle = {
    fontSize: "15px",
    fontWeight: "700",
    margin: "24px 0 6px",
    color: "#222222",
    lineHeight: 1.6,
  };

  const answerStyle = {
    fontSize: "15px",
    color: "#4a4a4a",
    margin: 0,
    lineHeight: 1.65,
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
          margin: "0 0 40px",
          color: "#222222",
          letterSpacing: "-0.5px",
        }}
      >
        Pulsuz Wi-Fi
      </h1>

      <div style={{ marginBottom: "56px", textAlign: "center" }}>
        <img
          src="/img/wifi-hero.jpg"
          alt="Pulsuz Wi-Fi"
          style={{
            width: "100%",
            maxWidth: "560px",
            height: "auto",
            maxHeight: "440px",
            objectFit: "contain",
            display: "inline-block",
          }}
        />
      </div>

      <div style={{ maxWidth: "880px", marginBottom: "56px", textAlign: "left" }}>
        <h2
          style={{
            fontSize: "34px",
            fontWeight: "700",
            margin: "0 0 18px",
            color: "#222222",
            lineHeight: 1.25,
          }}
        >
          Pulsuz Wi-Fi ilə bağlı suallar.
        </h2>

        <p style={questionStyle}>
          Çox sevdiyiniz yemək pulsuz Wi-Fi ilə təqdim olunur.
        </p>
        <p style={answerStyle}>
          Bizim pulsuz Wi-Fi-dan istifadə edərək bəzi işləri həll edə,
          elektron poçtunuzu yoxlaya və ya dostlarınızla ünsiyyət qura
          bilərsiniz. Restoranlarda noutbuk və ya mobil cihazlardan Wi-Fi
          vasitəsilə İnternetə qoşulmaq pulsuzdur.
        </p>

        <p style={questionStyle}>
          &ldquo;McDonald&apos;s&rdquo;ın Wi-Fi şəbəkəsinə necə qoşulmaq olar?
        </p>
        <p style={answerStyle}>
          &ldquo;McDonald&apos;s&rdquo; restoranının pulsuz Wi-Fi şəbəkəsinin
          əhatə dairəsindəsinizsə cihazınızın Wi-Fi parametrlərinə daxil olun.
        </p>

        <p style={questionStyle}>
          &ldquo;McDonald&apos;s&rdquo;ın Wi-Fi şəbəkəsinə qoşulmaq üçün
          &ldquo;McDonald&apos;s&rdquo; istifadəçi adına ehtiyac varmı?
        </p>
        <p style={answerStyle}>
          Xeyr, xüsusi bir istifadəçi adına ehtiyac yoxdur.
          &ldquo;McDonald&apos;s&rdquo;ın Wi-Fi şəbəkəsinə qoşulmaq üçün sadəcə
          razılaşma şərtlərini qəbul edin.
        </p>

        <p style={questionStyle}>
          Bütün &ldquo;McDonald&apos;s&rdquo; restoranlarında pulsuz Wi-Fi
          varmı?
        </p>
        <p style={answerStyle}>
          Bəli. Bütün restoranlarda pulsuz Wi-Fi mövcuddur. Lakin bəzi
          sahib-operatorlar xidməti söndürməyi seçə bilərlər və hər məkanın öz
          istifadə şərtləri və məhdudiyyətləri ola bilər.
        </p>

        <p style={questionStyle}>
          &ldquo;McDonald&apos;s&rdquo;da Wi-Fi nə dərəcədə sürətlidir?
        </p>
        <p style={answerStyle}>
          Sürət şəbəkənin gücünə görə restorandan restorana fərqlənə bilər.
          Pulsuz Wi-Fi ən aşağı şəbəkə prioritetini əhatə edir.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "28px",
        }}
      >
        {serviceCards.map((card) => (
          <article
            key={card.id}
            style={{
              border: "1px solid #ececec",
              borderRadius: "4px",
              overflow: "hidden",
              backgroundColor: "#ffffff",
              textAlign: "center",
              paddingBottom: "28px",
            }}
          >
            <div style={{ marginBottom: "22px" }}>
              <img
                src={card.image}
                alt={card.title}
                style={{
                  width: "100%",
                  height: "190px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>

            <h3
              style={{
                fontSize: "22px",
                fontWeight: "700",
                margin: "0 0 10px",
                color: "#222222",
              }}
            >
              {card.title}
            </h3>

            <p
              style={{
                fontSize: "14px",
                color: "#4a4a4a",
                lineHeight: 1.55,
                margin: "0 20px 22px",
              }}
            >
              {card.description}
            </p>

            <Link
              to={card.to}
              style={{
                display: "inline-block",
                backgroundColor: "#ffbc0d",
                color: "#292929",
                fontSize: "14px",
                fontWeight: "500",
                textDecoration: "none",
                cursor: "pointer",
                padding: "11px 22px",
                borderRadius: "4px",
              }}
            >
              Daha ətraflı
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FreeWifi;