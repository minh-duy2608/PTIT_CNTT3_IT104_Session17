import { useState } from "react";

export default function Bai01() {
  const [name] = useState("Nguyen Van A");

  return <div>Ho va ten: {name}</div>;
}