// import { useState, useEffect } from "react";
// import MainLink from "../constants.js";
// import Navbar from "./sub_components/navbar.jsx";
// import Hero from "./sub_components/hero.jsx";
// import ProductsGrid from "./sub_components/productsGrid.jsx";
// const Home = () => {
//   const [products, setProducts] = useState([]);
//   const [showError,setShowError] = useState([]);
//   return (
//     <>
//       <Navbar />
//       <Hero />
//       <ProductsGrid />
//     </>
//   );
// };

// export default Home;
import { useState, useEffect } from "react";
import axios from "axios";
import MainLink from "../constants.js";
import Navbar from "./sub_components/navbar.jsx";
import Hero from "./sub_components/hero.jsx";
import ProductsGrid from "./sub_components/productsGrid.jsx";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [showError, setShowError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const fetchHomeData = async () => {
      try {
        const { data } = await axios.get(`${MainLink}/products`);

        const { success, products: items } = data;
        if (success === false) {
          setShowError("Could not load Shop.");
          return;
        }

        const list = items ?? legacyItems ?? (Array.isArray(data) ? data : []);
        setProducts(Array.isArray(list) ? list : []);
      } catch (err) {
        if (axios.isCancel(err)) return;
        setShowError(
          err.response?.data?.message || err.message || "Failed to load shop.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();

    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <div
        id="loader"
        className="h-[100dvh] overflow-hidden w-full flex justify-center items-center bg-[url('https://noirkitchen.in/Home/www3.png')] bg-cover bg-center bg-no-repeat"
      >
        <div className="h-[60%] w-[60%] flex flex-col gap-[30px] justify-center items-center">
          <h3 className="font-serif text-3xl text-forest-dark tracking-tight">
            Spicios'
          </h3>
          <h4 className="font-serif text-xl italic text-forest-light tracking-wide">
            {" "}
            is loading....{" "}
          </h4>
        </div>
      </div>
    );
  }

  if (showError) {
    return (
      <div
        id="loader"
        className="h-[100dvh] overflow-hidden w-full flex justify-center items-center bg-[url('https://noirkitchen.in/Home/www3.png')] bg-cover position-center bg-no-repeat"
      >
        <div className="h-[60%] w-[60%] flex flex-col gap-[30px] justify-center items-center">
          <span className="flex flex-col items-center gap-[15px]">
            <h3 className="font-serif text-3xl text-forest-dark tracking-tight">
            Sorry
          </h3>
          <h4 className="font-serif text-xl italic text-forest-light tracking-wide">
            For Inconvenience
          </h4>
          </span>
          <span className="absolute border border-cream bottom-[20%] left-[10%] px-4 py-3 bg-less-white backdrop-blur-sm md:backdrop-blur-xs rounded-lg shadow-md">
          <p className="text-spice-red text-xs md:text-base italic">
           Reason: | something unexpected happen  |
          </p>
          </span>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <Hero />
      <ProductsGrid products={products} />
    </>
  );
};

export default Home;
