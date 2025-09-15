"use client"
import { useForm } from "react-hook-form"
import { Button } from "../ui/buttons"
import { InputField } from "../ui/inputs"

export type ShippingFormValues = {
  fullName: string
  email: string
  phone: string
  address1: string
  address2?: string
  city: string
  state: string
  postalCode: string
  country: string
}

type Props = {
  onSubmit: (data: ShippingFormValues) => Promise<void> | void
  disabled?: boolean
}

export function ShippingForm({ onSubmit, disabled }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ShippingFormValues>()

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="border border-secondary">
      <div className="px-4 py-3 border-b border-secondary">
        <h2 className="text-base font-semibold">Shipping Information</h2>
      </div>

      <div className="p-4 space-y-4">
        {/* Row: Full Name / Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm">Full Name</label>
            <InputField {...register("fullName", { required: true })} className="w-full" placeholder="John Doe" />
            {errors.fullName && <p className="text-xs text-red-500 mt-1">Required</p>}
          </div>
          <div>
            <label className="text-sm">Email</label>
            <InputField
              type="email"
              {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
              className="w-full"
              placeholder="john@example.com"
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">Valid email required</p>}
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="text-sm">Phone</label>
          <InputField
            type="tel"
            {...register("phone", { required: true, minLength: 7 })}
            className="w-full"
            placeholder="+92 300 1234567"
          />
          {errors.phone && <p className="text-xs text-red-500 mt-1">Valid phone required</p>}
        </div>

        {/* Address Line 1 */}
        <div>
          <label className="text-sm">Address Line 1</label>
          <InputField {...register("address1", { required: true })} className="w-full" placeholder="Street address" />
          {errors.address1 && <p className="text-xs text-red-500 mt-1">Required</p>}
        </div>

        {/* Address Line 2 */}
        <div>
          <label className="text-sm">Address Line 2 (optional)</label>
          <InputField {...register("address2")} className="w-full" placeholder="Apartment, suite, etc." />
        </div>

        {/* Row: City / State / Postal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm">City</label>
            <InputField {...register("city", { required: true })} className="w-full" placeholder="Karachi" />
            {errors.city && <p className="text-xs text-red-500 mt-1">Required</p>}
          </div>
          <div>
            <label className="text-sm">State / Province</label>
            <InputField {...register("state", { required: true })} className="w-full" placeholder="Sindh" />
            {errors.state && <p className="text-xs text-red-500 mt-1">Required</p>}
          </div>
          <div>
            <label className="text-sm">Postal Code</label>
            <InputField
              {...register("postalCode", { required: true })}
              className="w-full"
              placeholder="74000"
            />
            {errors.postalCode && <p className="text-xs text-red-500 mt-1">Required</p>}
          </div>
        </div>

        {/* Country */}
        <div>
          <label className="text-sm">Country</label>
          <InputField {...register("country", { required: true })} className="w-full" placeholder="Pakistan" />
          {errors.country && <p className="text-xs text-red-500 mt-1">Required</p>}
        </div>
      </div>

      <div className="p-4">
        <Button
          type="submit"
          variant="solid"
          size="xl"
          className="whitespace-nowrap"
          disabled={isSubmitting || disabled}
          label={isSubmitting ? "Placing Order..." : "Place Order"}
        />
      </div>
    </form>
  )
}
