import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Layout from "./Layout/Layout";
import Burger from "./pages/Burger/Burger";
import Hotdog from "./pages/HotDog/Hotdog";
import Appetizers from "./pages/Appetizers/Appetizers";
import Combo from "./pages/Combo/Combo";
import Shawarma from "./pages/Shawarma/Shawarma";
import Wok from "./pages/Wok/Wok";
import Desserts from "./pages/Desserts/Desserts";
import Souse from "./pages/Souse/Souse";
import Pizza from "./pages/Pizza/Pizza";
import { useState } from "react";

function App() {
  const [elements, setElements] = useState([]);
  const [disabledItems, setDisabledItems] = useState([]);
  
  const routes = createBrowserRouter([
    {
      path: "",
      element: (
        <Layout
          elements={elements}
          setElements={setElements}
          setDisabledItems={setDisabledItems}
        />
      ),
      children: [
        {
          index: true,
          element: (
            <Burger
              elements={elements}
              setElements={setElements}
              disabledItems={disabledItems}
              setDisabledItems={setDisabledItems}
            />
          ),
        },
        {
          path: "appetizers",
          element: (
            <Appetizers
              elements={elements}
              setElements={setElements}
              disabledItems={disabledItems}
              setDisabledItems={setDisabledItems}
            />
          ),
        },
        {
          path: "hotdog",
          element: (
            <Hotdog
              elements={elements}
              setElements={setElements}
              disabledItems={disabledItems}
              setDisabledItems={setDisabledItems}
            />
          ),
        },
        {
          path: "combo",
          element: (
            <Combo
              elements={elements}
              setElements={setElements}
              disabledItems={disabledItems}
              setDisabledItems={setDisabledItems}
            />
          ),
        },
        {
          path: "shawarma",
          element: (
            <Shawarma
              elements={elements}
              setElements={setElements}
              disabledItems={disabledItems}
              setDisabledItems={setDisabledItems}
            />
          ),
        },
        {
          path: "pizza",
          element: (
            <Pizza
              elements={elements}
              setElements={setElements}
              disabledItems={disabledItems}
              setDisabledItems={setDisabledItems}
            />
          ),
        },
        {
          path: "wok",
          element: (
            <Wok
              elements={elements}
              setElements={setElements}
              disabledItems={disabledItems}
              setDisabledItems={setDisabledItems}
            />
          ),
        },
        {
          path: "desserts",
          element: (
            <Desserts
              elements={elements}
              setElements={setElements}
              disabledItems={disabledItems}
              setDisabledItems={setDisabledItems}
            />
          ),
        },
        {
          path: "souse",
          element: (
            <Souse
              elements={elements}
              setElements={setElements}
              disabledItems={disabledItems}
              setDisabledItems={setDisabledItems}
            />
          ),
        },
      ],
    },
  ]);
  return <RouterProvider router={routes} />;
}

export default App;
