import "./globals.css";
import { CartProvider } from "./context/CartContext";

export const metadata = {
  title: "Chronova",
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}