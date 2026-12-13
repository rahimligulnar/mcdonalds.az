import { createContext, useContext, useEffect, useState } from "react";

const MENU_API_URL = "https://mcdonalds-az-api.vercel.app/api/menu";

const MenuContext = createContext(null);

export function MenuProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadMenu() {
      try {
        setLoading(true);
        const res = await fetch(MENU_API_URL);
        if (!res.ok) {
          throw new Error("Menyu məlumatı yüklənə bilmədi");
        }
        const data = await res.json();
        if (!ignore) {
          setCategories(data.categories || []);
          setProducts(data.products || []);
          setError(null);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadMenu();
    return () => {
      ignore = true;
    };
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const value = {
    categories,
    products,
    selectedCategory,
    setSelectedCategory,
    cart,
    addToCart,
    loading,
    error,
  };

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export function useMenu() {
  const ctx = useContext(MenuContext);
  if (!ctx) {
    throw new Error("useMenu must be used inside MenuProvider");
  }
  return ctx;
}