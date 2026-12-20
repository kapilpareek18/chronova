// "use client";

// import React, { useState } from "react";
// import { useCart } from "../context/CartContext";

// const ProductCard = ({
//   slug,
//   title,
//   image,
//   price,
//   description,
// }) => {
//   const [quantity, setQuantity] = useState(1);

//   const { addToCart } = useCart();

//   const increaseQuantity = () => {
//     setQuantity(quantity + 1);
//   };

//   const decreaseQuantity = () => {
//     if (quantity > 1) {
//       setQuantity(quantity - 1);
//     }
//   };

//   const priceValue = parseInt(
//     price.replace(/[$,]/g, "")
//   );

//   const totalPrice = priceValue * quantity;

//  const handleAddToCart = () => {
//   addToCart(
//     {
//       slug,
//       title,
//       image,
//       price,
//     },
//     quantity
//   );
// };

//   return (
//     <div className="product-card">
//       <img
//         src={image}
//         alt={title}
//         className="product-image"
//       />

//       <h3 className="product-title">
//         {title}
//       </h3>

//       <p className="product-description">
//         {description}
//       </p>

//       <p className="product-price">
//         {price}
//       </p>

//       <div className="quantity-selector">
//         <button
//           className="qty-btn"
//           onClick={decreaseQuantity}
//         >
//           -
//         </button>

//         <span className="quantity-display">
//           {quantity}
//         </span>

//         <button
//           className="qty-btn"
//           onClick={increaseQuantity}
//         >
//           +
//         </button>
//       </div>

//       <p className="total-price">
//         Total: ${totalPrice}
//       </p>

//       <button
//         className="buy-button"
//         onClick={handleAddToCart}
//       >
//         Add To Cart
//       </button>
//     </div>
//   );
// };

// export default ProductCard;
"use client";

import React, { useState } from "react";
import { useCart } from "../context/CartContext";

const ProductCard = ({
  slug,
  title,
  image,
  price,
  description,
}) => {
  const [quantity, setQuantity] =
    useState(1);

  const [isAdding, setIsAdding] =
    useState(false);

  const { addToCart } = useCart();

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const priceValue = parseInt(
    price.replace(/[$,]/g, "")
  );

  const totalPrice =
    priceValue * quantity;

  const handleAddToCart =
    async () => {
      if (isAdding) return;

      setIsAdding(true);

      await addToCart(
        {
          slug,
          title,
          image,
          price,
        },
        quantity
      );

      setIsAdding(false);
    };

  return (
    <div className="product-card">
      <img
        src={image}
        alt={title}
        className="product-image"
      />

      <h3 className="product-title">
        {title}
      </h3>

      <p className="product-description">
        {description}
      </p>

      <p className="product-price">
        {price}
      </p>

      <div className="quantity-selector">
        <button
          className="qty-btn"
          onClick={decreaseQuantity}
        >
          -
        </button>

        <span className="quantity-display">
          {quantity}
        </span>

        <button
          className="qty-btn"
          onClick={increaseQuantity}
        >
          +
        </button>
      </div>

      <p className="total-price">
        Total: ${totalPrice}
      </p>

      <button
        className="buy-button"
        onClick={handleAddToCart}
        disabled={isAdding}
      >
        {isAdding
          ? "Adding..."
          : "Add To Cart"}
      </button>
    </div>
  );
};

export default ProductCard;