import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Тип для товара
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data: Product[]) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Ошибка при загрузке товаров:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Загрузка товаров...</p>;

  return (
    <div>
      <h1>Products</h1>
      {products.map((product) => (
        <div key={product.id} style={{ marginBottom: "10px" }}>
          <Link to={`/products/${product.id}`}>{product.title}</Link>
        </div>
      ))}
    </div>
  );
}