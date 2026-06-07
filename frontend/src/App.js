import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div>
      <h1>Products List</h1>

      {products.map((product) => (
        <ProductCard
          key={product._id}
          name={product.name}
          price={product.price}
        />
      ))}
    </div>
  );
}

export default App;