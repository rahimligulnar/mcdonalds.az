function McDelivery() {
  const cardBtnStyle = {
    display: "inline-block",
    backgroundColor: "#ffbc0d",
    color: "#292929",
    fontSize: "14px",
    fontWeight: "600",
    padding: "13px 26px",
    borderRadius: "4px",
    textDecoration: "none",
    marginTop: "auto",
  };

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
        McDelivery
      </h1>

      <div style={{ marginBottom: "56px" }}>
        <img
          src="/img/mcdelivery-banner.jpg"
          alt="McDelivery"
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
          margin: "0 auto 64px",
          textAlign: "left",
        }}
      >
        <h2
          style={{
            fontSize: "34px",
            fontWeight: "700",
            margin: "0 0 24px",
          }}
        >
          &ldquo;McDonald&apos;s&rdquo;dan yemək sifarişlərinin çatdırılması.
        </h2>

        <div
          style={{
            fontSize: "15px",
            lineHeight: "1.65",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <p style={{ margin: 0 }}>
            Sevdiyiniz yeməkləri çatdırılma ilə sifariş vermək imkanı
            &ldquo;McDonald&apos;s&rdquo;ı sevmək üçün daha bir səbəbdir.
          </p>

          <p style={{ margin: 0 }}>
            Promo-qiymətlər çatdırılma üçün keçərli deyil. Çatdırılma şirkəti
            çatdırılma, xidmət və kiçik sifariş haqqı tətbiq edir. Ətraflı
            məlumatı &ldquo;Wolt&rdquo; və ya &ldquo;Bolt Food&rdquo;
            tətbiqlərindən əldə edə bilərsiniz.
          </p>

          <p style={{ margin: 0, paddingTop: "14px", fontWeight: "500" }}>
            &ldquo;Wolt&rdquo; və ya &ldquo;Bolt Food&rdquo; ilə McDelivery
            çatdırılmasını indi sifariş verin
          </p>

          <p style={{ margin: 0 }}>
            Sevdiyiniz &ldquo;McDonald&apos;s&rdquo; yeməklərini istədiyiniz
            yerdə, istədiyiniz zaman əldə etmək üçün &ldquo;Wolt&rdquo; və ya
            &ldquo;Bolt Food&rdquo; ilə &ldquo;McDelivery&rdquo; çatdırılmasını
            sifariş verin.
          </p>
        </div>
      </section>

      <section
        style={{
          maxWidth: "1020px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "40px",
          textAlign: "left",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <img
            src="/img/wolt.png"
            alt="Wolt"
            style={{
              width: "100%",
              height: "280px",
              objectFit: "cover",
              borderRadius: "4px",
              marginBottom: "28px",
            }}
          />
          <h3
            style={{
              fontSize: "28px",
              fontWeight: "700",
              lineHeight: "1.3",
              margin: "0 0 16px",
            }}
          >
            &ldquo;Wolt&rdquo; ilə McDelivery çatdırılmasını indi sifariş verin
          </h3>
          <p
            style={{
              fontSize: "15px",
              lineHeight: "1.6",
              margin: "0 0 28px",
            }}
          >
            Sevdiyiniz &ldquo;McDonald&apos;s&rdquo; yeməklərini istədiyiniz
            yerdə, istədiyiniz zaman əldə etmək üçün &ldquo;Wolt&rdquo; ilə
            &ldquo;McDelivery&rdquo; çatdırılmasını sifariş verin.
          </p>
          <a
            href="https://wolt.com"
            target="_blank"
            rel="noreferrer"
            style={cardBtnStyle}
          >
            Sifariş vermək üçün &ldquo;Wolt&rdquo;dan istifadə edin
          </a>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <img
            src="/img/bolt-food.png"
            alt="Bolt Food"
            style={{
              width: "100%",
              height: "280px",
              objectFit: "cover",
              borderRadius: "4px",
              marginBottom: "28px",
            }}
          />
          <h3
            style={{
              fontSize: "28px",
              fontWeight: "700",
              lineHeight: "1.3",
              margin: "0 0 16px",
            }}
          >
            &ldquo;Bolt Food&rdquo; ilə McDelivery çatdırılmasını indi sifariş
            verin
          </h3>
          <p
            style={{
              fontSize: "15px",
              lineHeight: "1.6",
              margin: "0 0 28px",
            }}
          >
            Sevdiyiniz &ldquo;McDonald&apos;s&rdquo; yeməklərini istədiyiniz
            yerdə, istədiyiniz zaman əldə etmək üçün &ldquo;Bolt Food&rdquo;
            ilə &ldquo;McDelivery&rdquo; çatdırılmasını sifariş verin.
          </p>
          <a
            href="https://food.bolt.eu"
            target="_blank"
            rel="noreferrer"
            style={cardBtnStyle}
          >
            Sifariş vermək üçün &ldquo;Bolt Food&rdquo;dan istifadə edin
          </a>
        </div>
      </section>
    </main>
  );
}

export default McDelivery;