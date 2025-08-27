import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function Bai02() {
  const [pro] = useState<Product>({
    id: 1,
    name: "Coca cola",
    price: 1000,
    quantity: 10,
  });
  return (
    <>
      <h3>Thong tin san pham</h3>
      <div>ID: {pro.id}</div>
      <div>Ten: {pro.name}</div>
      <div>Gia: {pro.price}$</div>
      <div>So luong: {pro.quantity}</div>
    </>
  );
}