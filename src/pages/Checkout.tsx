import { useMutation, useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { routes } from "../constants/routes";
import { useCartStore } from "../features/cart/store";
import { CheckoutDeliveryForm } from "../features/checkout/components/CheckoutDeliveryForm";
import type { CheckoutFormValues } from "../features/checkout/components/CheckoutDeliveryForm";
import { CheckoutLayout } from "../features/checkout/components/CheckoutLayout";
import { CheckoutMobileBar } from "../features/checkout/components/CheckoutMobileBar";
import { CheckoutOrderSection } from "../features/checkout/components/CheckoutOrderSection";
import { CheckoutPaymentSection } from "../features/checkout/components/CheckoutPaymentSection";
import { CheckoutSummaryCard } from "../features/checkout/components/CheckoutSummaryCard";
import { createOrder, getPaymentMethods } from "../features/checkout/api";

const Checkout = () => {
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalItems = useCartStore((state) => state.totalItems());
  const totalPrice = useCartStore((state) => state.totalPrice());

  const [form, setForm] = useState<CheckoutFormValues>({
    alamat: "",
    catatan: "",
    nama_pelanggan: "",
    no_telepon: "",
  });

  const { data: paymentMethods = [] } = useQuery({
    queryFn: getPaymentMethods,
    queryKey: ["payment-methods"],
  });

  const [selectedMethodId, setSelectedMethodId] = useState<number | null>(null);
  const selectedPaymentId = selectedMethodId ?? paymentMethods[0]?.id ?? 0;
  const selectedPaymentMethod = paymentMethods.find(
    (method) => method.id === selectedPaymentId,
  );

  const grandTotal = totalPrice;

  const createOrderMutation = useMutation({
    mutationFn: createOrder,
    onError: (error) => toast.error(error.message),
    onSuccess: (order) => {
      localStorage.setItem("SEBLAK_LAST_ORDER", JSON.stringify(order));
      localStorage.setItem("SEBLAK_LAST_CUSTOMER", JSON.stringify(form));
      if (selectedPaymentMethod)
        localStorage.setItem(
          "SEBLAK_LAST_PAYMENT_METHOD",
          JSON.stringify(selectedPaymentMethod),
        );
      clearCart();
      toast.success("Pesanan berhasil dibuat");
      navigate(routes.success, { state: order });
    },
  });

  const canSubmit = useMemo(
    () =>
      Boolean(
        items.length &&
          form.nama_pelanggan &&
          form.no_telepon &&
          form.alamat &&
          selectedPaymentId,
      ),
    [
      form.alamat,
      form.nama_pelanggan,
      form.no_telepon,
      items.length,
      selectedPaymentId,
    ],
  );

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit() {
    if (!canSubmit) {
      toast.error("Lengkapi data checkout dan pilih metode pembayaran");
      return;
    }

    createOrderMutation.mutate({
      ...form,
      catatan: form.catatan.trim() ? form.catatan.trim() : null,
      metode_pembayaran_id: selectedPaymentId,
      items: items.map((item) => ({
        jumlah: item.quantity,
        produk_id: item.product.id,
      })),
    });
  }

  return (
    <>
      <CheckoutLayout
        left={
          <>
            <CheckoutOrderSection
              items={items}
              totalItems={totalItems}
              onRemoveItem={removeItem}
              onSetQuantity={setQuantity}
            />

            <CheckoutDeliveryForm form={form} onUpdateField={updateField} />
          </>
        }
        right={
          <>
            <CheckoutPaymentSection
              paymentMethods={paymentMethods}
              selectedMethodId={selectedMethodId}
              selectedPaymentId={selectedPaymentId}
              onSelectMethod={setSelectedMethodId}
            />

            <CheckoutSummaryCard
              totalItems={totalItems}
              totalPrice={totalPrice}
              grandTotal={grandTotal}
              isPending={createOrderMutation.isPending}
              onSubmit={handleSubmit}
            />
          </>
        }
      />

      <CheckoutMobileBar
        totalItems={totalItems}
        grandTotal={grandTotal}
        isPending={createOrderMutation.isPending}
        onSubmit={handleSubmit}
      />
    </>
  );
};

export default Checkout;
