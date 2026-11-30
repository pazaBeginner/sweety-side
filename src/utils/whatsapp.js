const DEFAULT_WHATSAPP_NUMBER = '6289613727096';

export const getWhatsAppNumber = () => {
  const raw = import.meta.env.VITE_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER;
  const digitsOnly = String(raw).replace(/\D/g, '');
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
  const lines = ['Hi MELLO! I would like to place an order:', ''];

  if (orderNumber) {
    lines.push(`Order Ref: #${orderNumber}`);
    lines.push('');
  }

  lines.push('Items:');
  cartItems.forEach(({ product, quantity }) => {
    const lineTotal = (product.price * quantity).toFixed(2);
    lines.push(
      `- ${quantity}x ${product.displayName} ($${product.price.toFixed(2)} each) = $${lineTotal}`
    );
  });

  lines.push('');
  lines.push(`Subtotal: $${subtotal.toFixed(2)}`);

  if (discount > 0 && appliedPromo) {
    lines.push(`Promo (${appliedPromo}): -$${discount.toFixed(2)}`);
  }

  lines.push(`Shipping: ${shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}`);
  lines.push(`Total: $${total.toFixed(2)}`);

  if (customer && (customer.name || customer.email || customer.address)) {
    lines.push('');
    lines.push('Delivery Details:');
    if (customer.name) lines.push(`Name: ${customer.name}`);
    if (customer.email) lines.push(`Email: ${customer.email}`);
    if (customer.address) lines.push(`Address: ${customer.address}`);
  }

  return lines.join('\n');
};

export const buildWhatsAppUrl = (message) => {
  const phone = getWhatsAppNumber();
  const encoded = encodeURIComponent(message || 'Hi MELLO! I have a question about your chocolates.');
  return `https://wa.me/${phone}?text=${encoded}`;
};

export const buildWhatsAppOrderUrl = (orderPayload) => {
  const message = buildWhatsAppOrderMessage(orderPayload);
  return buildWhatsAppUrl(message);
};
