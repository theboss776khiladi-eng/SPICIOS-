import { Routes, Route } from "react-router";
import Home from "./components/home.jsx";
import { RegisterProduct, RegisterUser } from "./components/registerForm.jsx";
const App = () => {
  return (
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="form" element={<RegisterProduct />} />
    <Route path="signup" element={<RegisterUser />} />
   </Routes>
  );
};
export default App;
