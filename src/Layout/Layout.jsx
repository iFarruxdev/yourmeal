import Filters from "../components/Filters/Filters";
import Header from "../components/Header/Header";
import "./Layout.css";
import Shipping from "../components/Shipping/Shipping";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer/Footer";

const Layout = ({ elements, setElements, setDisabledItems }) => {
  return (
    <div>
      <Header />
      <main className="main-content">
        <Filters />
        <section className="articles-wrapper">
          <div className="articles-wrapper__container container">
            <Shipping
              elements={elements}
              setElements={setElements}
              setDisabledItems={setDisabledItems}
            />
            <Outlet />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
