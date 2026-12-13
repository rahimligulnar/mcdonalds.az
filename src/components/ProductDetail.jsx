import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

const MENU_API_URL = "https://mcdonalds-az-api.vercel.app/api/menu";

const NUTRITION_FIELDS = [
  { key: "calories_kcal", label: "Enerji dəyəri (kkal)" },
  { key: "protein_g", label: "Zülal (q)" },
  { key: "carbs_g", label: "Karbohidratlar (q)" },
  { key: "fat_g", label: "Yağlar (q)" },
  { key: "salt_g", label: "Duz (q)" },
  { key: "sugar_g", label: "Şəkər (q)" },
];

function ProductDetail() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [relatedPage, setRelatedPage] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    setRelatedPage(0);

    fetch(MENU_API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`API xətası (${res.status})`);
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        const apiProducts = Array.isArray(data?.products) ? data.products : [];
        const apiCategories = Array.isArray(data?.categories) ? data.categories : [];

        setProducts(apiProducts);
        setCategories(apiCategories);

        const current = apiProducts.find((p) => String(p.id) === String(id));
        if (current) {
          setSelectedSize(
            current.defaultSize || current.nutritionBySize?.[0]?.size || ""
          );
        }
      })
      .catch((err) => {
        if (!active) return;
        setError(err?.message || "Məlumat yüklənmədi");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const product = useMemo(
    () => products.find((p) => String(p.id) === String(id)) || null,
    [products, id]
  );

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    const firstCatId = product.categories?.[0]?.id;
    const categoryObj =
      categories.find((c) => c.id === firstCatId) ||
      categories.find((c) => c.productIds?.includes(product.id));

    if (categoryObj?.productIds?.length) {
      return categoryObj.productIds
        .filter((pid) => pid !== product.id)
        .map((pid) => products.find((p) => p.id === pid))
        .filter(Boolean);
    }

    return products.filter((p) => p.id !== product.id).slice(0, 8);
  }, [product, products, categories]);

  const perPage = 4;
  const totalPages = Math.max(1, Math.ceil(relatedProducts.length / perPage));
  const visibleRelated = relatedProducts.slice(
    relatedPage * perPage,
    relatedPage * perPage + perPage
  );

  if (loading) {
    return (
      <main className="mc-detail-page">
        <p className="mc-menu-status">Yüklənir...</p>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="mc-detail-page">
        <p className="mc-menu-status mc-menu-status--error">
          {error || "Məhsul tapılmadı."}
        </p>
      </main>
    );
  }

  const sizeNutrition =
    product.nutritionBySize?.find(
      (item) => item.size.toLowerCase() === selectedSize.toLowerCase()
    ) ||
    product.nutritionBySize?.[0] ||
    null;

  const nutritionData = sizeNutrition || product.nutrition;

  const nutritionRows = nutritionData
    ? NUTRITION_FIELDS.filter(
        (f) => nutritionData[f.key] !== undefined && nutritionData[f.key] !== null
      )
    : [];

  return (
    <main className="mc-detail-page">
      <div className="mc-detail-top">
        <div className="mc-detail-img-box">
          <img
            src={product.image}
            alt={product.name}
            className="mc-detail-img"
          />
        </div>

        <div className="mc-detail-info">
          <h1 className="mc-detail-title">{product.name}</h1>

          {product.description && (
            <p className="mc-detail-desc">{product.description}</p>
          )}

          {Array.isArray(product.details) && product.details.length > 0 && (
            <ul className="mc-detail-details-list">
              {product.details.map((text, idx) => (
                <li key={idx}>{text}</li>
              ))}
            </ul>
          )}

          {Array.isArray(product.nutritionBySize) &&
            product.nutritionBySize.length > 0 && (
              <div className="mc-detail-sizes">
                {product.nutritionBySize.map((item) => (
                  <button
                    key={item.size}
                    type="button"
                    onClick={() => setSelectedSize(item.size)}
                    className={`mc-detail-size-btn ${
                      sizeNutrition?.size === item.size ? "is-active" : ""
                    }`}
                  >
                    {item.size}
                  </button>
                ))}
              </div>
            )}

          {product.allergens?.contains?.length > 0 && (
            <p className="mc-detail-meta">
              <strong>Tərkibində olan allergenlər:</strong>{" "}
              {product.allergens.contains.join(", ")}
            </p>
          )}

          {product.allergens?.mayContain?.length > 0 && (
            <p className="mc-detail-meta">
              <strong>Tərkibində ola bilər:</strong>{" "}
              {product.allergens.mayContain.join(", ")}
            </p>
          )}

          {nutritionRows.length > 0 && (
            <div className="mc-detail-nutrition">
              <h2 className="mc-detail-nutrition-heading">
                Qidalanma haqqında məlumat:
              </h2>
              <ul className="mc-detail-nutrition-list">
                {nutritionRows.map((row) => (
                  <li key={row.key}>
                    {row.label} - {nutritionData[row.key]}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mc-related-section">
          <h2 className="mc-related-heading">Əlaqədar məhsullar</h2>

          <div className="mc-related-grid">
            {visibleRelated.map((rel) => (
              <Link
                key={rel.id}
                to={`/products/${rel.id}`}
                className="mc-related-card"
              >
                <div className="mc-related-img-wrap">
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="mc-related-img"
                  />
                </div>
                <p className="mc-related-title">{rel.name}</p>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mc-related-pagination">
              <button
                type="button"
                className="mc-related-arrow"
                aria-label="Əvvəlki məhsullar"
                onClick={() =>
                  setRelatedPage((prev) => (prev - 1 + totalPages) % totalPages)
                }
              >
                &lt;
              </button>

              <div className="mc-related-dots">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Səhifə ${idx + 1}`}
                    onClick={() => setRelatedPage(idx)}
                    className={`mc-related-dot ${
                      idx === relatedPage ? "is-active" : ""
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                className="mc-related-arrow"
                aria-label="Növbəti məhsullar"
                onClick={() =>
                  setRelatedPage((prev) => (prev + 1) % totalPages)
                }
              >
                &gt;
              </button>
            </div>
          )}
        </section>
      )}
    </main>
  );
}

export default ProductDetail;