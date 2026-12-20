"use client";

import { useState } from "react";

import Navbar from "../components/Navbar";

import { useCart } from "../context/CartContext";

import { useRouter } from "next/navigation";

export default function CartPage() {
  const {
  cartItems,
  loading,
  error,
  removeFromCart,
  updateQuantity,
  totalPrice,
  clearCart,
} = useCart();
  const router = useRouter();

  // SHOW PAYMENT FORM
  const [showPaymentForm, setShowPaymentForm] = useState(false);

  // SUCCESS POPUP
  const [showSuccess, setShowSuccess] = useState(false);

  // USER DATA
  const [userData, setUserData] = useState({
    name: "",
    address: "",
    phone: "",
  });

  // PAYMENT METHOD
  const [paymentMethod, setPaymentMethod] = useState("");

  // HANDLE INPUT
  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    });
  };

  // PLACE ORDER
  const handlePlaceOrder = () => {
    if (!userData.name || !userData.address || !userData.phone) {
      alert("Please fill all details");

      return;
    }

    if (!paymentMethod) {
      alert("Select payment method");

      return;
    }

    setShowSuccess(true);

    clearCart();

    setShowPaymentForm(false);

    setUserData({
      name: "",
      address: "",
      phone: "",
    });
  };

  return (
    <>
      <Navbar />

      <div className="cart-page">
        <h1>Your Cart</h1>

        {loading ? (
          <p>Loading cart...</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : cartItems.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.slug} className="cart-item">
                <img src={item.image} alt={item.title} width="100" />

                <div>
                  <h3>{item.title}</h3>

                  <p>{item.price}</p>

                  <div className="quantity-selector">
                    <button
                      disabled={Number(item.quantity) <= 1}
                      onClick={() =>
                        updateQuantity(item.slug, Number(item.quantity) - 1)
                      }
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.slug, Number(item.quantity) + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <button onClick={() => removeFromCart(item.slug)}>
                  Remove
                </button>
              </div>
            ))}

            <h2>Total: ${totalPrice}</h2>

            {/* CHECKOUT BUTTON */}
            {!showPaymentForm && (
              <button
                className="checkout-btn"
                onClick={() => setShowPaymentForm(true)}
              >
                Proceed To Checkout
              </button>
            )}

            {/* PAYMENT FORM */}
            {showPaymentForm && (
              <div className="payment-form">
                <h2>Payment Details</h2>

                <input
                  type="text"
                  placeholder="Enter Name"
                  name="name"
                  value={userData.name}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  placeholder="Enter Address"
                  name="address"
                  value={userData.address}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  placeholder="Enter Phone Number"
                  name="phone"
                  value={userData.phone}
                  onChange={handleChange}
                />

                <h3>Select Payment Method</h3>

                <div className="payment-options">
                  <button
                    className={
                      paymentMethod === "Cash on Delivery"
                        ? "active-payment"
                        : ""
                    }
                    onClick={() => setPaymentMethod("Cash on Delivery")}
                  >
                    Cash on Delivery
                  </button>

                  <button
                    className={
                      paymentMethod === "Card Payment" ? "active-payment" : ""
                    }
                    onClick={() => setPaymentMethod("Card Payment")}
                  >
                    By Card
                  </button>

                  <button
                    className={
                      paymentMethod === "UPI Payment" ? "active-payment" : ""
                    }
                    onClick={() => setPaymentMethod("UPI Payment")}
                  >
                    By UPI
                  </button>
                </div>

                <button className="place-order-btn" onClick={handlePlaceOrder}>
                  Place Order
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="success-popup">
          <div className="success-box">
            <h2>Order Placed Successfully!</h2>

            <p>
              Payment Method: {paymentMethod}
            </p>

            <button
              onClick={() => {
                setShowSuccess(false);

                setPaymentMethod("");

                router.push("/products");
              }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </>
  );
}
