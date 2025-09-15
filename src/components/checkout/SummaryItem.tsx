export function SummaryItem({ item }: { item: any }) {
    return (
      <div className="flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.image} alt={item.name} className="w-12 h-12 object-cover border" />
          <div>
            <p className="font-medium">{item.name}</p>
            <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
          </div>
        </div>
        <div className="font-semibold">${(item.price * item.quantity).toFixed(2)}</div>
      </div>
    )
  }
  