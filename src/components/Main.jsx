import { Link } from "react-router-dom";

function Main() {
  return (
    <main className="mc-main-home">
      <section className="mc-hero-banner">
        <img
          src="/img/banner.jpg"
          alt="Evdə tək — McDonald's®-da Yeni il hekayəsi"
          className="mc-hero-banner-img"
        />
        <div className="mc-hero-banner-box">
          <h2 className="mc-hero-banner-title">
            &ldquo;Evdə tək&rdquo; — McDonald&apos;s®-da Yeni il hekayəsi
          </h2>
          <Link to="/evde-tek" className="mc-home-btn">
            Ətraflı
          </Link>
        </div>
      </section>

      <section className="mc-home-feature">
        <div className="mc-home-feature-media">
          <img
            src="/img/delivery.jpeg"
            alt="McDonald's çatdırılma"
            className="mc-home-feature-img"
          />
        </div>
        <div className="mc-home-feature-body">
          <h2 className="mc-home-feature-title">
            &ldquo;McDonald&apos;s&rdquo;dan yemək sifarişlərinin çatdırılması.
          </h2>
          <p className="mc-home-feature-text">
            &ldquo;McDonald&apos;s&rdquo;dan yemək sifarişlərinin çatdırılması.
          </p>
          <Link to="/mcdelivery" className="mc-home-btn">
            Ətraflı
          </Link>
        </div>
      </section>

      <section className="mc-home-feature mc-home-feature--reverse">
        <div className="mc-home-feature-media">
          <img
            src="/img/mobile-app.jpg"
            alt="McDonald's mobil tətbiqi"
            className="mc-home-feature-img"
          />
        </div>
        <div className="mc-home-feature-body">
          <h2 className="mc-home-feature-title">
            &ldquo;McDonald&apos;s&rdquo;ın mobil tətbiqini yükləyin.
          </h2>
          <p className="mc-home-feature-text">
            &ldquo;McDonald&apos;s&rdquo; tətbiqində xüsusi təkliflər.
          </p>
          <Link to="/download-app" className="mc-home-btn">
            Ətraflı
          </Link>
        </div>
      </section>

      <section className="mc-home-cards">
        <div className="mc-home-card">
          <div className="mc-home-card-media">
            <img
              src="/img/newsletter.jpg"
              alt="E-məktublar"
              className="mc-home-card-img"
            />
          </div>
          <h3 className="mc-home-card-title">E-məktublarımıza abunə olun</h3>
          <p className="mc-home-card-text">
            &ldquo;McDonald&apos;s&rdquo;dan elektron məktublar almaq üçün qeydiyyatdan keçin.
          </p>
          <Link to="/subscribe" className="mc-home-btn mc-home-btn--bottom">
            Ətraflı
          </Link>
        </div>

        <div className="mc-home-card">
          <div className="mc-home-card-media">
            <img
              src="/img/careers-card.jpg"
              alt="Karyera"
              className="mc-home-card-img"
            />
          </div>
          <h3 className="mc-home-card-title">
            &ldquo;McDonald&apos;s&rdquo; ailəsinə qoşulun
          </h3>
          <p className="mc-home-card-text">
            &ldquo;McDonald&apos;s&rdquo; heyətinin bir üzvü olmaq üçün onlayn müraciəti doldurun.
          </p>
          <Link to="/careers" className="mc-home-btn mc-home-btn--bottom">
            Ətraflı
          </Link>
        </div>

        <div className="mc-home-card">
          <div className="mc-home-card-media">
            <img
              src="/img/beef.jpg"
              alt="Mal əti"
              className="mc-home-card-img"
            />
          </div>
          <h3 className="mc-home-card-title">Mal Əti İstehsalı və Təchizatı</h3>
          <p className="mc-home-card-text">
            Yeməklərimizin hazırlanma üsullarının keyfiyyətini təkmilləşdiririk.
          </p>
          <Link to="/about-our-food" className="mc-home-btn mc-home-btn--bottom">
            Ətraflı
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Main;