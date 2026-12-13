import { Outlet } from "react-router-dom";
import { MenuProvider } from "../provider/context";
import Header from "./Header";
import Footer from "./Footer";

export default function App() {
  return (
    <MenuProvider>
      <div className="mc-page">
        <Header />
        <main className="mc-main">
          <Outlet />
        </main>
        <Footer />
      </div>
    </MenuProvider>
  );
}