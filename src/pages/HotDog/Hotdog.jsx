import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config"
import "./Hotdog.css";

const Hotdog = ({elements , setElements , disabledItems , setDisabledItems}) => {

  const [hotdogs , setHotdogs] = useState([]);

  const handlePush = (item) => {
    setDisabledItems([...disabledItems, item.id]);
    setElements([...elements , item])
  }

    useEffect(() => {
      const data = []
      const documents = async () => {
        const querySnapshot = await getDocs(collection(db, "hotdogs"));
        querySnapshot.forEach((doc) => {
          data.push({id:doc.id , ...doc.data()})
        })
        setHotdogs(data);
      }
      documents()
    } , [])

  return (
    <section className="index-products">
      <h1 className="index-products__title">Hot-Dog</h1>
      <ul className="index-products__list">
      {hotdogs.map((item) => {
        return <li className="index-products__item" key={item.id}>
        <img className="index-products__image" loading="lazy" src={item.image} alt="burger oils image"
        width={276} height={220} />
        <h2 className="index-products__price">{item.price}$</h2>
        <h3 className="index-products__name">{item.name}</h3>
        <h4 className="index-products__weight">{item.weight}г</h4>
        <button disabled={disabledItems.includes(item.id)} onClick={() => handlePush(item)} className="index-products__btn" type="button">Add to basket</button>
      </li>
      })}
    </ul>
    </section>
  );
};

export default Hotdog;
