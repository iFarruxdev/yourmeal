import { NavLink } from 'react-router-dom'
import './Filters.css'

const Filters = () => {
  return (
    <section className='site-filters'>
      <div className="container">
        <ul className='site-filters__list'>
          <NavLink to='' className='site-filters__item'>
            {/* Item img */}
            <img loading='lazy' className='site-filters__icon' src="filters-burger-icon.svg" alt="burger icon"
            width={24} height={24} />
            {/* Item content */}
            <span className='site-filters__text'>Burger</span>
          </NavLink>
          <NavLink to='appetizers' className='site-filters__item'>
            {/* Item img */}
            <img loading='lazy' className='site-filters__icon' src="icon-appetizers.svg" alt="burger icon"
            width={24} height={24} />
            {/* Item content */}
            <span className='site-filters__text'>Appetizers</span>
          </NavLink>
          <NavLink to='hotdog' className='site-filters__item'>
            {/* Item img */}
            <img loading='lazy' className='site-filters__icon' src="icon-hotdog.svg" alt="burger icon"
            width={24} height={24} />
            {/* Item content */}
            <span className='site-filters__text'>Hot-Dog</span>
          </NavLink>
          <NavLink to='combo' className='site-filters__item'>
            {/* Item img */}
            <img loading='lazy' className='site-filters__icon' src="icon-combo.svg" alt="burger icon"
            width={24} height={24} />
            {/* Item content */}
            <span className='site-filters__text'>Combo</span>
          </NavLink>
          <NavLink to='shawarma' className='site-filters__item'>
            {/* Item img */}
            <img loading='lazy' className='site-filters__icon' src="icon-shawarama.svg" alt="burger icon"
            width={24} height={24} />
            {/* Item content */}
            <span className='site-filters__text'>Shawarma</span>
          </NavLink>
          <NavLink to='pizza' className='site-filters__item'>
            {/* Item img */}
            <img loading='lazy' className='site-filters__icon' src="icon-pizza.svg" alt="burger icon"
            width={24} height={24} />
            {/* Item content */}
            <span className='site-filters__text'>Pizza</span>
          </NavLink>
          <NavLink to='wok' className='site-filters__item'>
            {/* Item img */}
            <img loading='lazy' className='site-filters__icon' src="icon-wok.svg" alt="burger icon"
            width={24} height={24} />
            {/* Item content */}
            <span className='site-filters__text'>Wok</span>
          </NavLink>
          <NavLink to='desserts' className='site-filters__item'>
            {/* Item img */}
            <img loading='lazy' className='site-filters__icon' src="icon-desserts.svg" alt="burger icon"
            width={24} height={24} />
            {/* Item content */}
            <span className='site-filters__text'>Desserts</span>
          </NavLink>
          <NavLink to='souse' className='site-filters__item'>
            {/* Item img */}
            <img loading='lazy' className='site-filters__icon' src="icon-souse.svg" alt="burger icon"
            width={24} height={24} />
            {/* Item content */}
            <span className='site-filters__text'>Souse</span>
          </NavLink>
        </ul>
      </div>
    </section>
  )
}

export default Filters