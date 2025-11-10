import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import "./Souse.css";

const Souse = ({elements , setElements , disabledItems , setDisabledItems}) => {

  const [sause, setSause] = useState([]);

  const handlePush = (item) => {
    setDisabledItems([...disabledItems, item.id]);
    setElements([...elements , item])
  }

  useEffect(() => {
    const data = [];
    const documents = async () => {
      const querySnapshot = await getDocs(collection(db, "souse"));
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setSause(data);
    };
    documents();
  }, []);

  return (
    <section className="index-products">
      <h1 className="index-products__title">Souses</h1>
      <ul className="index-products__list">
        {sause.map((item) => {
          return (
            <li className="index-products__item" key={item.id}>
              <img
                loading="lazy"
                className="index-products__image"
                src={item.image}
                alt="burger oils image"
                width={276}
                height={220}
              />
              <h2 className="index-products__price">{item.price}$</h2>
              <h3 className="index-products__name">{item.name}</h3>
              <h4 className="index-products__weight">{item.weight}г</h4>
              <button disabled={disabledItems.includes(item.id)} onClick={() => handlePush(item)} className="index-products__btn" type="button">
                Add to basket
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Souse;
