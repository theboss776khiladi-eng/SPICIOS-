import { useState } from "react";

const ProductsGrid = (PRO_D) => {
  const [productsData, setProductsData] = useState([
    {
      name: "Aadhunik Mirch",
      price: "10",
    },
  ]);
  return (
    <div className="min-h-24 w-full border-black bg-green-600">
      {productsData.map((data, idx) => {
        return (
          <div
            key={idx}
            className="min-h-8 w-[clamp(100px,25%,150px)] bg-blue-500"
          >
            <h1>{data.name}</h1>
            <p className="p-2 h-3 text-xs text-saffron">{data.price}</p>
          </div>
        );
      })}
    </div>
  );
};
export default ProductsGrid;
