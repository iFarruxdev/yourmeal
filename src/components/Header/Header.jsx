import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <header className="site-header">
      <div className="site-header__container container">
        {/* site logo light */}
        <Link className="site-header__logo-link" to="">
          <img
            loading="lazy"
            className="site-header__logo-img"
            src="light-logo.svg"
            alt="site header logo image"
            width={150}
            height={30}
          />
        </Link>
        <div className="site-header__content">
          <h2 className="site-header__title">Only The <br /><span className="site-header__spanistan">juiciest burgers!</span></h2>
          <p className="site-header__description">Free shipping from 10$</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
