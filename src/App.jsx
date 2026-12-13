import { useEffect, useState } from "react";

const MENU_URL = "https://mcdonalds-az-api.vercel.app/api/menu";

export default function App() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(MENU_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Menü məlumatı yüklənmədi");
        return res.json();
      })
      .then((data) => {
        setCategories(data.categories || []);
        setProducts(data.products || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((item) => {
          const activeCat = categories.find((c) => c.slug === selectedCategory);
          if (activeCat?.productIds) {
            return activeCat.productIds.includes(item.id);
          }
          return item.category === selectedCategory;
        });

  if (loading) return <p style={{ padding: "20px" }}>Yüklənir...</p>;
  if (error) return <p style={{ padding: "20px" }}>Xəta: {error}</p>;

  return (
    <div style={{ padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1>McDonald&apos;s Azərbaycan Menyusu</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          marginBottom: "24px",
        }}
      >
        <button
          onClick={() => setSelectedCategory("all")}
          style={{
            padding: "8px 14px",
            cursor: "pointer",
            fontWeight: selectedCategory === "all" ? "700" : "400",
          }}
        >
          Hamısı ({products.length})
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id || cat.slug}
            onClick={() => setSelectedCategory(cat.slug)}
            style={{
              padding: "8px 14px",
              cursor: "pointer",
              fontWeight: selectedCategory === cat.slug ? "700" : "400",
            }}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        {filteredProducts.map((item, idx) => (
          <div
            key={item.id || item.slug || idx}
            style={{
              border: "1px solid #e0e0e0",
              borderRadius: "12px",
              padding: "14px",
            }}
          >
            {item.image && (
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "140px",
                  objectFit: "contain",
                  marginBottom: "10px",
                }}
              />
            )}
            <h3 style={{ margin: "0 0 6px" }}>{item.name}</h3>
            {item.nutrition?.calories !== undefined && (
              <p style={{ margin: 0, color: "#555" }}>
                {item.nutrition.calories} kkal
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}