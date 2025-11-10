import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react';
import { Instagram } from 'lucide-react';
import TelegramIcon from '@mui/icons-material/Telegram';
import './Footer.css'

const Footer = () => {
  return (
    <footer className='site-footer'>
      <div className="site-footer__container container">
        <div className="site-footer__left-box">
          {/* Site logo img */}
          <Link className="site-footer__logo-link">
            <img loading='lazy' className='site-footer__logo-img' src="/dark-logo.svg" alt="site footer logo image" width={350} height={58} />
          </Link>
          <p className='site-footer__description'>© YouMeal, 2025 <br /> Developer: Farrux Djalilov</p>
        </div>
        <div className="site-footer__rights-box">
          <h3 className='site-footer__box-title'>Author's number</h3>
          <div className='site-footer__elements'>
            <Phone className='site-footer__phone-icon' />
            <p>+998 (91) 737-33-35</p>
          </div>
        </div>
        <div className="site-footer__rights-box">
          <h3 className='site-footer__box-title'>Our social networks</h3>
          <ul className='site-footer__elements'>
            <li className='site-footer__icon-wrapper'>
              <Link to='https://www.instagram.com/djalilovv.74/' target='_blank'>
              <Instagram />
              </Link>
            </li>
            <li className='site-footer__icon-wrapper'>
            <Link to='https://t.me/djalilovfarrux' target='_blank'>
              <TelegramIcon className="icon-telegram" />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer