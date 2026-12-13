import { useState } from "react";
import { CATEGORIES, questionsData } from "../Data/QuestionsData";

function Questions() {
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
    setVisibleCount(6);
  };

  const resetCategories = (e) => {
    e.preventDefault();
    setSelectedCategories([]);
    setVisibleCount(6);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSubmittedSearch(searchTerm.trim());
    setVisibleCount(6);
  };

  const activeQuery = (submittedSearch || searchTerm).trim().toLowerCase();

  const filteredQuestions = questionsData.filter((item) => {
    const matchesSearch =
      !activeQuery ||
      item.question.toLowerCase().includes(activeQuery) ||
      item.answer.toLowerCase().includes(activeQuery) ||
      item.category.toLowerCase().includes(activeQuery);

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(item.category);

    return matchesSearch && matchesCategory;
  });

  const visibleQuestions = filteredQuestions.slice(0, visibleCount);

  return (
    <section
      style={{
        maxWidth: "1060px",
        margin: "0 auto",
        padding: "48px 20px 72px",
        color: "#292929",
        textAlign: "left",
      }}
    >
      <h1
        style={{
          fontSize: "48px",
          fontWeight: "700",
          margin: "0 0 36px",
          color: "#222222",
          letterSpacing: "-0.5px",
          textAlign: "left",
        }}
      >
        Siz soruşursunuz. Biz cavablandırırıq
      </h1>

      <div style={{ marginBottom: "56px" }}>
        <img
          src="/img/questions-hero.jpg"
          alt="Siz soruşursunuz. Biz cavablandırırıq"
          style={{
            width: "100%",
            height: "auto",
            maxHeight: "560px",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>

      <form
        onSubmit={handleSearchSubmit}
        style={{ marginBottom: "44px", textAlign: "left" }}
      >
        <h2
          style={{
            fontSize: "34px",
            fontWeight: "700",
            margin: "0 0 18px",
            color: "#222222",
            textAlign: "left",
          }}
        >
          Sualı axtarın
        </h2>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #4a4a4a",
            paddingBottom: "8px",
            gap: "12px",
          }}
        >
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setSubmittedSearch("");
              setVisibleCount(6);
            }}
            placeholder="Açar söz daxil edin..."
            aria-label="Sualı axtarın"
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              fontSize: "16px",
              color: "#222222",
              backgroundColor: "transparent",
              textAlign: "left",
            }}
          />

          <button
            type="submit"
            aria-label="Axtar"
            style={{
              width: "40px",
              height: "40px",
              backgroundColor: "#ffbc0d",
              border: "none",
              borderRadius: "4px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: "16px",
              color: "#222222",
              flexShrink: 0,
            }}
          >
            🔍
          </button>
        </div>
      </form>

      <div style={{ marginBottom: "32px", textAlign: "left" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: "18px",
              fontWeight: "700",
              color: "#222222",
            }}
          >
            {filteredQuestions.length} Nəticə tapıldı
          </div>

          <button
            type="button"
            onClick={() => setIsCategoryOpen((prev) => !prev)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "none",
              border: "none",
              padding: "4px 0",
              fontSize: "14px",
              color: "#4a4a4a",
              cursor: "pointer",
            }}
          >
            <span>☰</span>
            <span style={{ textDecoration: "underline" }}>
              Kateqoriyaya görə çeşidləmək
            </span>
            <span>{isCategoryOpen ? "∧" : "∨"}</span>
          </button>
        </div>

        {isCategoryOpen && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "20px",
              marginTop: "22px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "24px",
              }}
            >
              {CATEGORIES.map((category) => {
                const checked = selectedCategories.includes(category);
                return (
                  <label
                    key={category}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "14px",
                      color: "#4a4a4a",
                      cursor: "pointer",
                      userSelect: "none",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCategory(category)}
                      style={{
                        width: "15px",
                        height: "15px",
                        cursor: "pointer",
                        accentColor: "#222222",
                      }}
                    />
                    <span>{category}</span>
                  </label>
                );
              })}
            </div>

            <a
              href="#reset-categories"
              onClick={resetCategories}
              style={{
                fontSize: "14px",
                color: "#4a90e2",
                textDecoration: "underline",
                cursor: "pointer",
              }}
            >
              Sıfırlamaq
            </a>
          </div>
        )}
      </div>

      {filteredQuestions.length === 0 ? (
        <p style={{ textAlign: "left", color: "#4a4a4a", fontSize: "15px" }}>
          Axtarışa uyğun sual tapılmadı.
        </p>
      ) : (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "24px",
            }}
          >
            {visibleQuestions.map((item) => (
              <article
                key={item.id}
                style={{
                  border: "1px solid #e6e6e6",
                  borderRadius: "4px",
                  padding: "28px 24px",
                  backgroundColor: "#ffffff",
                  textAlign: "left",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  minHeight: "230px",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "20px",
                      fontWeight: "700",
                      lineHeight: 1.35,
                      margin: "0 0 14px",
                      color: "#222222",
                      textAlign: "left",
                    }}
                  >
                    {item.question}
                  </h3>

                  <p
                    style={{
                      fontSize: "14px",
                      color: "#4a4a4a",
                      lineHeight: 1.6,
                      margin: "0 0 18px",
                      textAlign: "left",
                    }}
                  >
                    {item.answer}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      color: "#4a90e2",
                      fontSize: "14px",
                      textDecoration: "underline",
                      cursor: "pointer",
                    }}
                  >
                    Daha ətraflı
                  </button>
                </div>
              </article>
            ))}
          </div>

          {visibleCount < filteredQuestions.length && (
            <div style={{ textAlign: "center", marginTop: "44px" }}>
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                style={{
                  backgroundColor: "#ffffff",
                  color: "#292929",
                  border: "1px solid #d0d0d0",
                  borderRadius: "4px",
                  padding: "12px 28px",
                  fontSize: "14px",
                  cursor: "pointer",
                }}
              >
                Daha çox yüklə
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Questions;