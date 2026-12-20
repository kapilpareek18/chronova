import mongoose from "mongoose";

const CartSchema =
  new mongoose.Schema({
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: String,

    image: String,

    price: String,

    quantity: Number,

    slug: String,
  });

CartSchema.index({ userId: 1, slug: 1 });

export default
  mongoose.models.Cart ||
  mongoose.model(
    "Cart",
    CartSchema
  );