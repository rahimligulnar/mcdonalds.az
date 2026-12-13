import { Link } from "react-router-dom";

const menuCategories = [
  { id: 19, slug: "breakfast", name: "Səhər yeməyi", icon: "/img/breakfast.png" },
  { id: 10, slug: "burgers", name: "Burgerlər", icon: "/img/burgers.png" },
  { id: 11, slug: "happy-meal", name: "Happy Meal®", icon: "/img/happy-meal.png" },
  { id: 12, slug: "snacks", name: "Qəlyanaltılar", icon: "/img/snacks.png" },
  { id: 13, slug: "salads", name: "Salatlar", icon: "/img/salads.png" },
  { id: 14, slug: "drinks", name: "İçkilər", icon: "/img/drinks.png" },
  { id: 15, slug: "mccafe", name: "McCafé®", icon: "/img/mccafe.png" },
  { id: 16, slug: "desserts", name: "Şirniyyat və kokteyllər", icon: "/img/desserts.png" },
  { id: 17, slug: "sauces", name: "Souslar", icon: "/img/sauces.png" },
];

function MenuDropdown({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: "100%",
        left: 0,
        right: 0,
        backgroundColor: "#ffffff",
        boxShadow: "0 14px 32px rgba(0, 0, 0, 0.14)",
        borderTop: "1px solid #efefef",
        padding: "48px 24px 44px",
        zIndex: 999,
      }}
    >
      <div
        style={{
          maxWidth: "1040px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            columnGap: "64px",
            rowGap: "32px",
            marginBottom: "44px",
          }}
        >
          {menuCategories.map((cat) => (
            <Link
              key={cat.id}
              to={`/menu?category=${encodeURIComponent(cat.name)}`}
              onClick={onClose}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "22px",
                textDecoration: "none",
                color: "#292929",
              }}
            >
              <img
                src={cat.icon}
                alt={cat.name}
                style={{
                  width: "84px",
                  height: "66px",
                  objectFit: "contain",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: "17px",
                  fontWeight: "400",
                  color: "#292929",
                  lineHeight: "1.35",
                }}
              >
                {cat.name}
              </span>
            </Link>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <Link
            to="/menu"
            onClick={onClose}
            style={{
              display: "inline-block",
              padding: "13px 32px",
              border: "1px solid #cfcfcf",
              borderRadius: "4px",
              backgroundColor: "#ffffff",
              color: "#292929",
              fontSize: "15px",
              fontWeight: "500",
              textDecoration: "none",
            }}
          >
            View Full Menu
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MenuDropdown;