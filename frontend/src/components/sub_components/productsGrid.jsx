import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";

const ProductsGrid = (PRO_D) => {
  const [productsData, setProductsData] = useState([
    {
      name: "Aadhunik Mirch",
      price: "10",
      image: "https://i.ibb.co/wNCgJ4YP/81h-V1hv-M4-LL-SL1500.png",
    },
    {
      name: "Aadhunik Mirch",
      price: "10",
      image: "https://i.ibb.co/wNCgJ4YP/81h-V1hv-M4-LL-SL1500.png",
    },
    {
      name: "Aadhunik Mirch",
      price: "10",
      image: "https://i.ibb.co/wNCgJ4YP/81h-V1hv-M4-LL-SL1500.png",
    },
    {
      name: "Aadhunik Mirch",
      price: "10",
      image: "https://i.ibb.co/wNCgJ4YP/81h-V1hv-M4-LL-SL1500.png",
    },
  ]);
  return (
    <div className="mb-4 flex flex-col min-h-24 w-full border-black bg-cream">
      <div className="px-5 py-4 flex flex-row justify-between items-center">
        <h1
          id="featured"
          className="text-2xl font-nunito font-extrabold text-spice-red"
        >
          Featured Products
        </h1>
        <button className="text-forest-dark bg-white p-2 border rounded-full hover:bg-forest-dark hover:text-white cursor-pointer transition-colors duration-450 ease-in-out">
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
      <div
        id="featured_products"
        className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3"
      >
        {productsData.map((data, idx) => {
          return (
            <div
              key={idx}
              className="mx-3 px-10 py-15 relative z-[1] h-[clamp(70px,25vh,240px)] w-[clamp(150px,89%,500px)] bg-white rounded-md hover:outline-[2px] hover:outline-forest-light transition-outline duration-500 ease-in-out shadow-md"
              id="spice-card"
            >
              <img
                id="card-img"
                className="absolute w-[80%] h-[65%] top-[8%] left-[10%] z-[-10] object-cover position-center bg-sand rounded-lg"
                src={data.image}
              ></img>
              <div className="absolute flex flex-row justify-between items-end px-3 py-2 bottom-[2%] left-0 w-full h-[clamp(20px,10%, 150px)]">
                <span className="w-max">
                  <h2 className="text-xs text-spice-red font-semibold">
                    {data.name}
                  </h2>
                  <p className="text-xs text-saffron">{data.price}</p>
                </span>
                <button
                  id="add-btn"
                  className="text-saffron-dark bg-white p-2 border rounded-full hover:bg-saffron-dark hover:text-white cursor-pointer transition-colors duration-450 ease-in-out"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default ProductsGrid;
