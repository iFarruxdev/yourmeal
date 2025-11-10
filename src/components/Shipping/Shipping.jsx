import "./Shipping.css";
import { Plus, Minus, Trash2 } from "lucide-react";

const Shipping = ({ elements, setElements , setDisabledItems }) => {
  const total = elements.reduce(
    (sum, item) => sum + item.price * item.count,
    0
  );

  const handleBuy = () => {
    alert('Thank you for your purchase.');
    setElements([]);
    setDisabledItems([]);
  }
  const handleClear = () => {
    setElements([])
    setDisabledItems([]);
  };

  const handlePlus = (id) => {
    const updated = elements.map((item) =>
      item.id === id ? { ...item, count: item.count + 1 } : item
    );
    setElements(updated);
  };

  const handleMinus = (id) => {
    const updated = elements.map((item) =>
      item.id === id && item.count > 1
        ? { ...item, count: item.count - 1 }
        : item
    );
    setElements(updated);
  };

  return (
    <div className="articles-wrapper__calculation calculation">
      <div className="calculation__box-headings calculation-item">
        <h3 className="calculation__title">Basket</h3>
        <div className="calculation__badge">
          {elements.length > 0 && <Trash2 onClick={handleClear} className="calculation__delete" />}
          <span className="calculation__all-value">{elements.length}</span>
        </div>
      </div>
      {elements.length > 0 &&
        elements.map((item) => {
          return (
            <div
              className="calculation__box-headings calculation-item"
              key={item.id}
            >
              <div className="calculation-content">
                <img
                  loading="lazy"
                  className="calculation-content__image"
                  src={item.image}
                  alt="calculation image cart"
                  width={64}
                  height={52}
                />
                <span className="calculation-content__texts">
                  <h4 className="calculation-content__heading">{item.name}</h4>
                  <h4 className="calculation-content__weight">
                    {item.weight}g
                  </h4>
                  <h4 className="calculation-content__heading">
                    {(item.price * item.count).toFixed(2)}$
                  </h4>
                </span>
              </div>
              <div className="calculation__values">
                <Minus
                  onClick={() => handleMinus(item.id)}
                  className="calculation__valid-invalid"
                />
                {item.count}
                <Plus
                  onClick={() => handlePlus(item.id)}
                  className="calculation__valid-invalid"
                />
              </div>
            </div>
          );
        })}
      {/* Total amout */}
      {elements.length > 0 && (
        <div className="total-amout">
          <span className="total-amout__price">
            <p className="total-amout__price-heading">Total</p>
            <p className="total-amout__price-heading">{total.toFixed(2)} $</p>
          </span>
          <button onClick={handleBuy} className="total-amout__button" type="button">
            Place an order
          </button>
          <span className="total-amout__free-shipping">
            <img
              loading="lazy"
              className="total-amout__shipping-icon"
              src="icon-shipping.svg"
              alt="icon shipping img"
              width={24}
              height={24}
            />
            <p>Free shipping</p>
          </span>
        </div>
      )}
      {elements.length < 1 && (
        <p className="total-amout">It's empty here for now :(</p>
      )}
    </div>
  );
};

export default Shipping;
