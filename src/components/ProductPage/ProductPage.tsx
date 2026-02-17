import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

// Тип для товара
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!id) return;

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data: Product) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Ошибка при загрузке товара:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Загрузка товара...</p>;
  if (!product) return <p>Товар не найден</p>;

  return (
    <div>
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} width={200} />
      <p>{product.description}</p>
      <h3>{product.price} $</h3>
    </div>
  );
}