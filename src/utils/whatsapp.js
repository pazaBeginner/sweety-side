const DEFAULT_WHATSAPP_NUMBER = "6287765081022";

export const getWhatsAppNumber = () => {
  const raw = import.meta.env.VITE_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER;
  const digitsOnly = String(raw).replace(/\D/g, "");
  return digitsOnly || DEFAULT_WHATSAPP_NUMBER;
};

export const buildWhatsAppOrderMessage = ({
  cartItems,
  subtotal,
  discount = 0,
  appliedPromo = null,
  shipping = 0,
  total,
  orderNumber,
  customer,
}) => {
  const lines = ["Hai minty! saya mau pesan:", ""];

  if (orderNumber) {
    lines.push(`Order Ref: #${orderNumber}`);
    lines.push("");
  }

  lines.push("Item:");
  cartItems.forEach(({ product, quantity }) => {
    const lineTotal = (product.price * quantity).toLocaleString('id-ID', { style: 'currency', currency: 'IDR' });
    lines.push(
      `- ${quantity}x ${product.displayName} (${(product.price).toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })} each) = ${lineTotal}`,
    );
  });

  lines.push("");
  lines.push(`Harga total item: ${subtotal.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}`);

  if (discount > 0 && appliedPromo) {
    lines.push(`Promo (${appliedPromo}): -${discount.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}`);
  }

  lines.push(
    `Ongkir: ${shipping === 0 ? "Free" : `${shipping.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}`}`,
  );
  lines.push(`Total + ongkir: ${total.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}`);

  if (customer && (customer.name || customer.email || customer.address)) {
    lines.push("");
    lines.push("Alamat pengantaran:");
    if (customer.name) lines.push(`Nama: ${customer.name}`);
    if (customer.email) lines.push(`Email: ${customer.email}`);
    if (customer.address) lines.push(`Alamat: ${customer.address}`);
  }

  return lines.join("\n");
};

export const buildWhatsAppUrl = (message) => {
  const phone = getWhatsAppNumber();
  const encoded = encodeURIComponent(
    message || "Hai minty! saya mau bertanya tentang Gabin.",
  );
  return `https://wa.me/${phone}?text=${encoded}`;
};

export const buildWhatsAppOrderUrl = (orderPayload) => {
  const message = buildWhatsAppOrderMessage(orderPayload);
  return buildWhatsAppUrl(message);
};
