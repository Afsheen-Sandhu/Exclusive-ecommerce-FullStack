import mongoose, { Schema, Document, Model } from "mongoose";

type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

export interface ICart extends Document {
  userId: string;
  items: CartItem[];
}

const cartSchema = new Schema<ICart>(
  {
    userId: { type: String, required: true, index: true, unique: true },
    items: [
      {
        id: Number,
        name: String,
        price: Number,
        image: String,
        quantity: Number,
      },
    ],
  },
  { timestamps: true }
);

const Cart: Model<ICart> = mongoose.models.Cart || mongoose.model<ICart>("Cart", cartSchema);
export default Cart;


