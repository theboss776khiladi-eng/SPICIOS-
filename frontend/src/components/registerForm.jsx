import { useState } from "react";
import axios from "axios";

export const RegisterUser = () => {
  const [formData, setFormData] = useState({
    username: "",
    phone: "",
    email: "",
    password: "",
  });
  const [isSubmittingUser, setIsSubmittingUser] = useState(false);
  const [successMessage, setSuccessMessage] = useState("")
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmittingUser(true);
    setError("");
    setSuccess(false);

    const UserDetails = { ...formData };
    const API_URL =
      "https://upgraded-space-carnival-97rw76xr755v3xx4v-3000.app.github.dev/auth/register";

    const EMPTY_FORM = {
      username: "",
      phone: "",
      email: "",
      password: "",
    };

    try {
      const payload = {
        username: UserDetails.username,
        phone: UserDetails.phone,
        email: UserDetails.email,
        password: UserDetails.password,
      };

       const {data: {success, message}} =  await axios.post(API_URL, payload);
      setSuccess(success);
      setSuccessMessage(message);

      setFormData(EMPTY_FORM);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          (error.response?.status
            ? `${error.response.data.message} (HTTP ${error.response.status}).`
            : "Unable to register product. Please try again."),
      );
    } finally {
      setIsSubmittingUser(false);
    }
  };

  return (
    <form
      className="w-full min-h-[450px] px-10 py-4 flex flex-col justify-center items-center gap-[10px]"
      onSubmit={handleSubmit}
    >
      {error && <p role="alert">{error}</p>}
      {success && <p role="status">{successMessage}</p>}
      <h2 className=" mt-3 mb-5 text-forest-light text-xl md:text-2xl lg:text-3xl">
        User Registration | sign UP |
      </h2>
      <label htmlFor="username">Name</label>
      <input
        id="username"
        name="username"
        type="text"
        value={formData.username}
        onChange={handleChange}
        required
        className="bg-white p-2 outline outline-forest-dark rounded-md"
      />

      <label htmlFor="phone">Contacts</label>
      <input
        type="text"
        id="phone"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        required
        className="bg-white p-2 outline outline-forest-dark rounded-md"
      />

      <label htmlFor="email">Email addresss:- </label>
      <input
        id="email"
        name="email"
        type="text"
        value={formData.email}
        onChange={handleChange}
        required
        className="bg-white p-2 outline outline-forest-dark rounded-md"
      />

      <label htmlFor="password">Password</label>
      <input
        id="password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        required
        className="bg-white p-2 outline outline-forest-dark rounded-md"
      />
      <button
        type="submit"
        disabled={isSubmittingUser}
        className="bg-white px-4 py-3 outline outline-forest-dark rounded-md hover:text-forest hover:bg-saffron-light hover:cursor-pointer transition-colors duration-300 shadow-md"
      >
        {isSubmittingUser ? "Registering…" : "Register User"}
      </button>
    </form>
  );
};

export function RegisterProduct() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    tags: "",
    price: "",
    expiryDate: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");
    setSuccess(false);

    const product = { ...formData };
    const API_URL =
      "https://upgraded-space-carnival-97rw76xr755v3xx4v-3000.app.github.dev/auth/products/register";

    const EMPTY_FORM = {
      name: "",
      description: "",
      tags: "",
      price: "",
      expiryDate: "",
    };

    try {
      const payload = {
        name: product.name.trim(),
        description: product.description.trim(),
        tags: Array.isArray(product.tags)
          ? product.tags
          : product.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean),

        price: String(product.price),
        ExpiryDate: product.expiryDate,
      };

      await axios.post(API_URL, payload);

      setSuccess(true);
      setFormData(EMPTY_FORM);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          (error.response?.status
            ? `Unable to register product (HTTP ${error.response.status}).`
            : "Unable to register product. Please try again."),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="w-full min-h-[450px] px-10 py-4 flex flex-col justify-center items-center gap-[10px]"
      onSubmit={handleSubmit}
    >
      {error && <p role="alert">{error}</p>}
      {success && <p role="status">Product registered successfully.</p>}
      <h2 className=" mt-3 mb-5 text-forest-light text-xl md:text-2xl lg:text-3xl">
        {" "}
        Register Products{" "}
      </h2>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        name="name"
        type="text"
        value={formData.name}
        onChange={handleChange}
        required
        className="bg-white p-2 outline outline-forest-dark rounded-md"
      />

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        required
        className="bg-white p-2 outline outline-forest-dark rounded-md"
      />

      <label htmlFor="tags">Tags</label>
      <input
        id="tags"
        name="tags"
        type="text"
        value={formData.tags}
        onChange={handleChange}
        className="bg-white p-2 outline outline-forest-dark rounded-md"
      />

      <label htmlFor="price">Price</label>
      <input
        id="price"
        name="price"
        type="number"
        min="0"
        step="0.01"
        value={formData.price}
        onChange={handleChange}
        required
        className="bg-white p-2 outline outline-forest-dark rounded-md"
      />

      <label htmlFor="expiryDate">Expiry date</label>
      <input
        id="expiryDate"
        name="expiryDate"
        type="text"
        value={formData.expiryDate}
        onChange={handleChange}
        required
        placeholder="DD/MM/YYYY"
        className="bg-white p-2 outline outline-forest-dark rounded-md"
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-white px-4 py-3 outline outline-forest-dark rounded-md hover:text-forest hover:bg-saffron-light hover:cursor-pointer transition-colors duration-300 shadow-md"
      >
        {isSubmitting ? "Registering…" : "Register product"}
      </button>
    </form>
  );
}
