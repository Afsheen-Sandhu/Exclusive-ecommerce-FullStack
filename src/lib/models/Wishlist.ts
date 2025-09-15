import mongoose, { Schema, Document, Model } from "mongoose";

type WishlistItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

export interface IWishlist extends Document {
  userId: string;
  items: WishlistItem[];
}

const wishlistSchema = new Schema<IWishlist>(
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

const Wishlist: Model<IWishlist> = mongoose.models.Wishlist || mongoose.model<IWishlist>("Wishlist", wishlistSchema);
export default Wishlist;


