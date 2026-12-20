
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const CartContext = createContext(null);

function toPriceNumber(price) {
  if (typeof price === "number") {
    return price;
  }

  return (
    Number(
      String(price ?? "0").replace(/[^0-9.-]/g, "")
    ) || 0
  );
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCartItems = useCallback(async () => {
    setLoading(true);
    try {
      const sessionResponse = await fetch("/api/session", {
        cache: "no-store",
      });
      const sessionData = await sessionResponse
        .json()
        .catch(() => null);

      if (!sessionResponse.ok || !sessionData?.authenticated) {
        setCartItems([]);
        setError("");
        return;
      }

      const response = await fetch("/api/cart", {
        cache: "no-store",
      });

      const data = await response.json().catch(() => null);

      if (response.status === 401) {
        setCartItems([]);
        setError("");
        return;
      }

      if (!response.ok) {
        throw new Error(
          data?.message || "Unable to fetch cart."
        );
      }

      setCartItems(
        Array.isArray(data) ? data : []
      );
      setError("");

    } catch (error) {
      setError(error.message || "Unable to fetch cart.");

    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCartItems();
  }, [fetchCartItems]);

  // ADD TO CART
  const addToCart = async (product, quantity = 1) => {
    try {
      const response = await fetch("/api/cart", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          ...product,
          quantity,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || "Unable to add item."
        );
      }

      await fetchCartItems();

      return true;

    } catch (error) {
      console.error("Add to cart error:", error);
      setError(error.message || "Unable to add item.");
      return false;
    }
  };

  const updateQuantity = async (slug, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1) return false;

    try {
      const response = await fetch(
        `/api/cart/${encodeURIComponent(slug)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ quantity }),
        }
      );
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.message || "Unable to update quantity.");
      }
      await fetchCartItems();
      return true;
    } catch (error) {
      console.error("Update cart quantity error:", error);
      setError(error.message || "Unable to update quantity.");
      return false;
    }
  };

  // REMOVE FROM CART
  const removeFromCart = async (slug) => {
    try {
      const response = await fetch(
        `/api/cart/${encodeURIComponent(slug)}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || "Unable to remove item."
        );
      }

      await fetchCartItems();
      return true;

    } catch (error) {
      console.error("Remove from cart error:", error);
      setError(error.message || "Unable to remove item.");
      return false;
    }
  };

  // CLEAR CART
  const clearCart = () => {
    setCartItems([]);
  };

  // TOTAL PRICE
  const totalPrice = useMemo(() => {
    return cartItems.reduce(
      (total, item) =>
        total +
        toPriceNumber(item.price) *
          Number(item.quantity || 1),
      0
    );
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        loading,
        error,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalPrice,
        refreshCart: fetchCartItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider."
    );
  }

  return context;
};
