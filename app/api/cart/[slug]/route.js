
import { connectDB } from "../../../lib/db.js";
import { getSessionUserId } from "../../../lib/session.js";
import Cart from "../../../models/Cart.js";
import User from "../../../models/User.js";

export const runtime = "nodejs";

async function authenticatedUserId() {
  const userId = await getSessionUserId();
  if (!userId) return null;

  await connectDB();
  const user = await User.findById(userId).select("_id").lean();
  return user ? String(user._id) : null;
}

export async function PATCH(req, { params }) {
  try {
    const userId = await authenticatedUserId();
    if (!userId) {
      return Response.json(
        { message: "Please log in to update the cart." },
        { status: 401 }
      );
    }

    const { slug } = await params;
    let body;
    try {
      body = await req.json();
    } catch {
      return Response.json(
        { message: "Request body must contain valid JSON." },
        { status: 400 }
      );
    }
    const quantity = body.quantity;

    if (
      !slug ||
      typeof quantity !== "number" ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return Response.json(
        { message: "A valid item and quantity are required." },
        { status: 400 }
      );
    }

    const item = await Cart.findOneAndUpdate(
      { slug, userId },
      { $set: { quantity } },
      { returnDocument: "after", runValidators: true }
    );

    if (!item) {
      return Response.json(
        { message: "Cart item not found." },
        { status: 404 }
      );
    }

    return Response.json({ message: "Cart quantity updated" });
  } catch (error) {
    console.error("Update cart API error:", error);
    return Response.json(
      { message: "Cart service is temporarily unavailable." },
      { status: 503 }
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    const userId = await authenticatedUserId();
    if (!userId) {
      return Response.json(
        { message: "Please log in to update the cart." },
        { status: 401 }
      );
    }

    const { slug } = await params;

    const deletedItem = await Cart.findOneAndDelete({ slug, userId });

    if (!deletedItem) {
      return Response.json(
        { message: "Cart item not found." },
        { status: 404 }
      );
    }

    return Response.json({
      message: "Item removed",
    });

  } catch (error) {
    console.error("Delete cart API error:", error);
    return Response.json(
      {
        message: "Cart service is temporarily unavailable."
      },
      { status: 503 }
    );
  }
}
