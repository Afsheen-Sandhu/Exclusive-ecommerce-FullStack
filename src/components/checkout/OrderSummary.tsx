import { SummaryItem } from "./SummaryItem"

type Props = {
  cartItems: any[]
  subtotal: number
  shipping: number
  total: number
}

export function OrderSummary({ cartItems, subtotal, shipping, total }: Props) {
  return (
    <div className="border border-secondary">
      <div className="px-4 py-3 border-b border-secondary">
        <h2 className="text-base font-semibold">Summary</h2>
      </div>
      <div className="p-4 space-y-2">
        <div className="divide-y">
          {cartItems.map((item) => (
            <SummaryItem key={item.id} item={item} />
          ))}
        </div>
        <div className="flex justify-between text-sm pt-2">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span>Shipping</span>
          <span>${shipping.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-semibold border-t border-secondary pt-3 mt-2">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}
