import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import MenuDropdown from "./MenuDropdown";

const MENU_API_URL = "https://mcdonalds-az-api.vercel.app/api/menu";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileMenuExpanded, setMobileMenuExpanded] = useState(true);
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadCategories() {
      try {
        setLoadingCategories(true);
        const res = await fetch(MENU_API_URL);
        const data = await res.json();

        const rawItems = Array.isArray(data?.categories)
          ? data.categories
          : Array.isArray(data)
          ? data
          : [];

        const seen = new Set();
        const normalized = [];

        rawItems.forEach((item, index) => {
          const title = item?.name || item?.title || item?.category || "";
          const slugOrId = item?.slug || item?.id || index;
          const key = String(title || slugOrId).toLowerCase().trim();

          if (!title || seen.has(key)) return;
          seen.add(key);

          normalized.push({
            id: slugOrId,
            title,
            image: item?.image || "/img/mcdonalds-logo.jpg",
            to: `/menu?category=${encodeURIComponent(title)}`,
          });
        });

        if (active) {
          setCategories(normalized);
        }
      } catch {
        if (active) {
          setCategories([]);
        }
      } finally {
        if (active) {
          setLoadingCategories(false);
        }
      }
    }

    loadCategories();

    return () => {
      active = false;
    };
  }, []);

  const closeAllMenus = () => {
    setMenuOpen(false);
    setMobileDrawerOpen(false);
  };

  const navLinkStyle = {
    fontSize: "15px",
    fontWeight: "500",
    color: "#292929",
    textDecoration: "none",
    paddingBottom: "6px",
  };

  return (
    <header className="mc-header">
      <div className="mc-header-inner">
        <Link
          to="/"
          className="mcd-logo-link"
          onClick={closeAllMenus}
        >
          <img
            src="/img/mcdonalds-logo.jpg"
            alt="McDonald's"
            className="mcd-logo"
          />
        </Link>

        <div className="mc-desktop-col">
          <div className="mc-top-row">
            <span className="mc-top-item">Dil ∨</span>
            <NavLink
              to="/subscribe"
              onClick={closeAllMenus}
              className="mc-top-link"
            >
              E-məktublara abunəlik
            </NavLink>
            <NavLink
              to="/careers"
              onClick={closeAllMenus}
              className="mc-top-link"
            >
              Karyera
            </NavLink>
          </div>

          <nav className="mc-main-nav" aria-label="Əsas menyu">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              style={{
                ...navLinkStyle,
                background: "none",
                border: "none",
                borderBottom: menuOpen
                  ? "3px solid #da291c"
                  : "3px solid transparent",
                padding: "0 0 6px",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <span>Menyumuz</span>
              <span style={{ fontSize: "11px" }}>{menuOpen ? "∧" : "∨"}</span>
            </button>

            <NavLink
              to="/about-our-food"
              onClick={closeAllMenus}
              style={({ isActive }) => ({
                ...navLinkStyle,
                borderBottom: isActive
                  ? "3px solid #da291c"
                  : "3px solid transparent",
              })}
            >
              Yeməklərimiz haqqında
            </NavLink>

            <NavLink
              to="/restaurant-locations"
              onClick={closeAllMenus}
              style={({ isActive }) => ({
                ...navLinkStyle,
                borderBottom: isActive
                  ? "3px solid #da291c"
                  : "3px solid transparent",
              })}
            >
              Ünvanlarımız
            </NavLink>

            <NavLink
              to="/open-doors"
              onClick={closeAllMenus}
              style={({ isActive }) => ({
                ...navLinkStyle,
                borderBottom: isActive
                  ? "3px solid #da291c"
                  : "3px solid transparent",
              })}
            >
              &ldquo;Açıq Mətbəx&rdquo; proqramı
            </NavLink>
          </nav>
        </div>

        <button
          type="button"
          className="mc-burger-btn"
          aria-label={mobileDrawerOpen ? "Menyunu bağla" : "Menyunu aç"}
          aria-expanded={mobileDrawerOpen}
          onClick={() => setMobileDrawerOpen((prev) => !prev)}
        >
          {mobileDrawerOpen ? "✕" : "☰"}
        </button>
      </div>

      <MenuDropdown isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      {mobileDrawerOpen && (
        <nav className="mc-mobile-nav" aria-label="Mobil menyu">
          <Link
            to="/"
            className="mc-mobile-home"
            onClick={closeAllMenus}
          >
            Ana səhifə
          </Link>

          <div className="mc-mobile-accordion">
            <button
              type="button"
              className="mc-mobile-accordion-btn"
              aria-expanded={mobileMenuExpanded}
              onClick={() => setMobileMenuExpanded((prev) => !prev)}
            >
              <span className="mc-mobile-accordion-label">Menyumuz</span>
              <span className="mc-mobile-accordion-sign">
                {mobileMenuExpanded ? "−" : "+"}
              </span>
            </button>

            {mobileMenuExpanded && (
              <div className="mc-mobile-accordion-content">
                <Link
                  to="/menu"
                  className="mc-mobile-full-menu-btn"
                  onClick={closeAllMenus}
                >
                  View Full Menu
                </Link>

                {loadingCategories ? (
                  <p className="mc-mobile-status">Yüklənir...</p>
                ) : (
                  <ul className="mc-mobile-cat-list">
                    {categories.map((cat) => (
                      <li key={cat.id}>
                        <Link
                          to={cat.to}
                          className="mc-mobile-cat-link"
                          onClick={closeAllMenus}
                        >
                          <img
                            src={cat.image}
                            alt={cat.title}
                            className="mc-mobile-cat-img"
                          />
                          <span className="mc-mobile-cat-title">{cat.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="mc-mobile-extra-links">
            <NavLink to="/about-our-food" onClick={closeAllMenus}>
              Yeməklərimiz haqqında
            </NavLink>
            <NavLink to="/restaurant-locations" onClick={closeAllMenus}>
              Ünvanlarımız
            </NavLink>
            <NavLink to="/open-doors" onClick={closeAllMenus}>
              &ldquo;Açıq Mətbəx&rdquo; proqramı
            </NavLink>
            <NavLink to="/subscribe" onClick={closeAllMenus}>
              E-məktublara abunəlik
            </NavLink>
            <NavLink to="/careers" onClick={closeAllMenus}>
              Karyera
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;