
import { connectDB } from "../../lib/db.js";
import { getSessionUserId } from "../../lib/session.js";
import { getProductBySlug } from "../../lib/products.js";
import Cart from "../../models/Cart.js";
import User from "../../models/User.js";

export const runtime = "nodejs";

async function authenticatedUserId() {
  const userId = await getSessionUserId();
  if (!userId) return null;

  await connectDB();
  const user = await User.findById(userId).select("_id").lean();
  return user ? String(user._id) : null;
}

// ADD TO CART
export async function POST(req) {
  try {
    const userId = await authenticatedUserId();
    if (!userId) {
      return Response.json(
        { message: "Please log in to use the cart." },
        { status: 401 }
      );
    }

    let body;
    try {
      body = await req.json();
    } catch {
      return Response.json(
        { message: "Request body must contain valid JSON." },
        { status: 400 }
      );
    }

    const { slug, quantity } = body;
    const product = getProductBySlug(slug);

    if (!product) {
      return Response.json(
        { message: "Product not found." },
        { status: 404 }
      );
    }

    if (
      typeof quantity !== "number" ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return Response.json(
        { message: "Quantity must be a positive integer." },
        { status: 400 }
      );
    }

    const { title, image, price } = product;

    const existingProduct = await Cart.findOne({ slug, userId });

    if (existingProduct) {
      existingProduct.quantity += quantity;
      await existingProduct.save();

      return Response.json({
        message: "Cart updated",
      });
    }

    await Cart.create({
      title,
      image,
      price,
      quantity,
      slug,
      userId,
    });

    return Response.json(
      { message: "Added to cart" },
      { status: 201 }
    );

  } catch (error) {
    console.error("POST CART ERROR:", error);

    return Response.json(
      {
        message: "Unable to add item to cart right now."
      },
      { status: 503 }
    );
  }
}

// FETCH CART
export async function GET() {
  try {
    const userId = await authenticatedUserId();
    if (!userId) {
      return Response.json(
        { message: "Please log in to view the cart." },
        { status: 401 }
      );
    }

    const cartItems = await Cart.find({ userId }).lean();

    return Response.json(
      Array.isArray(cartItems) ? cartItems : []
    );

  } catch (error) {
    console.error("GET CART ERROR:", error);

    return Response.json(
      {
        message: "Cart service is temporarily unavailable."
      },
      { status: 503 }
    );
  }
}
