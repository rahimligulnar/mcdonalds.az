function OurHistory() {
  const pageWrapperStyle = {
    maxWidth: "1060px",
    margin: "0 auto",
    padding: "48px 20px 72px",
    color: "#292929",
  };

  const mainTitleStyle = {
    textAlign: "center",
    fontSize: "48px",
    fontWeight: "700",
    margin: "0 0 36px",
    color: "#222222",
    letterSpacing: "-0.5px",
  };

  const heroImageWrapperStyle = {
    width: "100%",
    margin: "0 auto 56px",
  };

  const heroImageStyle = {
    width: "100%",
    height: "auto",
    maxHeight: "620px",
    objectFit: "cover",
    display: "block",
  };

  const contentColumnStyle = {
    maxWidth: "840px",
    margin: "0 auto",
    textAlign: "left",
    lineHeight: 1.7,
  };

  const introSubheadingStyle = {
    fontSize: "16px",
    fontWeight: "700",
    margin: "0 0 12px",
    color: "#222222",
    textAlign: "left",
  };

  const sectionHeadingStyle = {
    fontSize: "36px",
    fontWeight: "700",
    margin: "48px 0 18px",
    color: "#222222",
    lineHeight: 1.25,
    textAlign: "left",
  };

  const paragraphStyle = {
    fontSize: "15px",
    color: "#4a4a4a",
    margin: "0 0 18px",
    textAlign: "left",
  };

  const quoteStyle = {
    fontSize: "32px",
    fontWeight: "400",
    lineHeight: 1.35,
    color: "#222222",
    margin: "36px 0 44px",
    textAlign: "left",
  };

  return (
    <section style={pageWrapperStyle}>
      <h1 style={mainTitleStyle}>Tariximiz</h1>

      <div style={heroImageWrapperStyle}>
        <img
          src="/img/history-banner.jpg"
          alt="Tariximiz"
          style={heroImageStyle}
        />
      </div>

      <div style={contentColumnStyle}>
        <h3 style={introSubheadingStyle}>Rey Krokun hekayəsi</h3>
        <p style={paragraphStyle}>
          52 yaşında yeni restoran biznesi quraraq qısa müddətdə böyük uğur
          qazanmağın mümkünlüyündən bəhs edən Rey Krok bu nailiyyətin arxasında
          30 illik davamlı zəhmətin dayandığını vurğulayırdı.
        </p>

        <h2 style={sectionHeadingStyle}>Hər şey necə başladı</h2>
        <p style={paragraphStyle}>
          1917-ci ildə gənc yaşlarında Qırmızı Xaça qoşulan Rey Krok sonrakı
          illərdə piano ifaçısı, kağız stəkan və multimikser satıcısı kimi
          çalışdı. 1954-cü ildə Kaliforniyanın San-Bernardino şəhərində
          multimikser sifariş edən kiçik bir restoranı ziyarət edərkən Dik və
          Mak Makdonald qardaşlarının məhdud menyu ilə sürətli və keyfiyyətli
          xidmət modelindən təsirləndi.
        </p>
        <p style={paragraphStyle}>
          Françayzinq agentliyi ilə başlayan əməkdaşlıq nəticəsində 1955-ci ildə
          yeni şirkət təsis olundu, bir neçə il sonra marka və sistem üzrə
          bütün hüquqlar alındı və 1958-ci ildə 100 milyonuncu burger təqdim
          edildi.
        </p>

        <h2 style={sectionHeadingStyle}>Mükəmməl yanaşma</h2>
        <p style={paragraphStyle}>
          Məqsəd bütün restoranlarda eyni yüksək keyfiyyət və vahid hazırlanma
          standartları yaratmaq idi ki, müxtəlif bölgələrdə dad və xidmət
          səviyyəsi dəyişməsin.
        </p>
        <p style={paragraphStyle}>
          Bu model françayzerlər, təchizatçılar və əməkdaşlardan ibarət üç
          əsas dayağın qarşılıqlı tərəfdaşlığı üzərində qurulmuşdu.
        </p>

        <blockquote style={quoteStyle}>
          &ldquo;Keyfiyyət, xidmət, təmizlik və dəyər prinsiplərini hər dəfə
          təkrarlayanda bir kərpic qoysaydım, okean üzərindən körpü tikmiş
          olardım.&rdquo; &ndash; Rey Krok
        </blockquote>

        <h2 style={sectionHeadingStyle}>İlk növbədə sistem</h2>
        <p style={paragraphStyle}>
          Məşhur menyu yenilikləri françayzerlərin təşəbbüsü ilə yaransa da,
          bütün şəbəkənin keyfiyyət, xidmət, təmizlik və dəyər standartlarına
          vahid sistem kimi əməl etməsi əsas şərt idi.
        </p>

        <h2 style={sectionHeadingStyle}>Keyfiyyətin əsasları</h2>
        <p style={paragraphStyle}>
          Ərzaqların ciddi nəzarət altında sınaqdan keçirilməsi və təchizat
          zəncirinin səmərəli qurulması restoranların sürətli böyüməsinə imkan
          verdi.
        </p>
        <p style={paragraphStyle}>
          İlk təchizatçılarla qurulan uzunmüddətli tərəfdaşlıqlar ictimai iaşə
          sahəsində müasir təchizat sisteminin formalaşmasına gətirib çıxardı.
        </p>

        <h2 style={sectionHeadingStyle}>Hamburger Universiteti</h2>
        <p style={paragraphStyle}>
          1961-ci ildə İllinoys ştatında restoran idarəçiliyi üzrə xüsusi
          təlim mərkəzi yaradıldı və yaxınlıqdakı laboratoriyada qida hazırlığı
          texnologiyaları təkmilləşdirildi. Bu proqramdan indiyədək 275.000-dən
          çox mütəxəssis məzun olub.
        </p>

        <h2 style={sectionHeadingStyle}>Əfsanə yaşayır</h2>
        <p style={paragraphStyle}>
          1984-cü ilə qədər fəaliyyətini davam etdirən Rey Krokun qurduğu iş
          prinsipləri bu gün də qonaqlara keyfiyyətli menyu, əməkdaşlara və
          tərəfdaşlara isə inkişaf imkanları təqdim edir.
        </p>
        <p style={paragraphStyle}>
          İnnovasiya, səmərəlilik, davamlı keyfiyyət və sosial təşəbbüslər
          brendin əsas dəyərləri olaraq qalır.
        </p>

        <h2 style={sectionHeadingStyle}>Bir an kimi keçən böyük dövr</h2>
        <p style={paragraphStyle}>
          1999-cu ildə Fəvvarələr meydanında ilk restoranın açılmasından bəri
          Azərbaycanda şəbəkə 35-dən çox restorana və 3.000-dən artıq
          əməkdaşa çataraq fəaliyyətini genişləndirməyə davam edir.
        </p>
      </div>
    </section>
  );
}

export default OurHistory;