import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import MenuLoading from "./MenuLoading";

const MENU_API_URL = "https://mcdonalds-az-api.vercel.app/api/menu";

const fallbackCategories = [
  { id: 19, slug: "breakfast", name: "Səhər yeməyi", image: "/img/breakfast.png", productIds: [] },
  { id: 10, slug: "burgers", name: "Burgerlər", image: "/img/burgers.png", productIds: [] },
  { id: 12, slug: "happy-meal", name: "Happy Meal®", image: "/img/happy-meal.png", productIds: [] },
  { id: 13, slug: "snacks", name: "Qəlyanaltılar", image: "/img/snacks.png", productIds: [] },
  { id: 17, slug: "salads", name: "Salatlar", image: "/img/salads.png", productIds: [] },
  { id: 11, slug: "drinks", name: "İçkilər", image: "/img/drinks.png", productIds: [] },
  { id: 18, slug: "mccafe", name: "McCafé®", image: "/img/mccafe.png", productIds: [] },
  { id: 15, slug: "desserts-shakes", name: "Şirniyyat və kokteyllər", image: "/img/desserts.png", productIds: [] },
  { id: 14, slug: "sauces", name: "Souslar", image: "/img/sauces.png", productIds: [] },
];

function normalize(value) {
  return String(value ?? "")
    .replace(/\+/g, " ")
    .toLocaleLowerCase("az")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get("category") || "";
  const queryCategory = rawCategory.replace(/\+/g, " ").trim();

  const [categories, setCategories] = useState(fallbackCategories);
  const [products, setProducts] = useState([]);
  const [selectedKey, setSelectedKey] = useState(queryCategory || "Səhər yeməyi");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (queryCategory) {
      setSelectedKey(queryCategory);
    }
  }, [queryCategory]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    fetch(MENU_API_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`API xətası (${res.status})`);
        }
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        const apiCats =
          Array.isArray(data?.categories) && data.categories.length
            ? data.categories
            : fallbackCategories;
        const apiProducts = Array.isArray(data?.products) ? data.products : [];

        setCategories(apiCats);
        setProducts(apiProducts);
      })
      .catch((err) => {
        if (!active) return;
        setError(err?.message || "Failed to fetch");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const activeCategoryObj = useMemo(() => {
    const target = normalize(queryCategory || selectedKey);
    return (
      categories.find(
        (c) =>
          normalize(c.name) === target ||
          normalize(c.slug) === target ||
          String(c.id) === target
      ) || categories[0]
    );
  }, [categories, queryCategory, selectedKey]);

  const filteredProducts = useMemo(() => {
    if (!activeCategoryObj) return products;
    const idSet = new Set(activeCategoryObj.productIds || []);
    if (idSet.size === 0) return [];
    return products.filter((p) => idSet.has(p.id));
  }, [products, activeCategoryObj]);

  const handleSelectCategory = (cat) => {
    setSelectedKey(cat.name);
    setSearchParams({ category: cat.name });
  };

  return (
    <main className="mc-menu-page">
      <div className="mc-menu-layout">
        <aside className="mc-menu-sidebar">
          {categories.map((cat) => {
            const isActive = activeCategoryObj && cat.id === activeCategoryObj.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(cat)}
                className={`mc-menu-cat-btn ${isActive ? "is-active" : ""}`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="mc-menu-cat-img"
                />
                <span className="mc-menu-cat-name">{cat.name}</span>
              </button>
            );
          })}
        </aside>

        <section className="mc-menu-content">
          {loading && (
            <div className="mc-menu-grid">
              {Array.from({ length: 6 }).map((_, index) => (
                <MenuLoading key={index} />
              ))}
            </div>
          )}

          {!loading && error && (
            <p className="mc-menu-status mc-menu-status--error">{error}</p>
          )}

          {!loading && !error && filteredProducts.length === 0 && (
            <p className="mc-menu-status">Bu kateqoriyada məhsul tapılmadı.</p>
          )}

          {!loading && !error && filteredProducts.length > 0 && (
            <div className="mc-menu-grid">
              {filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="mc-menu-card"
                >
                  <div className="mc-menu-card-img-wrap">
                    {product.image && (
                      <img
                        src={product.image}
                        alt={product.name}
                        onError={(e) => {
                          if (
                            activeCategoryObj?.image &&
                            e.currentTarget.src !== activeCategoryObj.image
                          ) {
                            e.currentTarget.src = activeCategoryObj.image;
                          } else {
                            e.currentTarget.style.display = "none";
                          }
                        }}
                        className="mc-menu-card-img"
                      />
                    )}
                  </div>

                  <h2 className="mc-menu-card-title">{product.name}</h2>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Menu;