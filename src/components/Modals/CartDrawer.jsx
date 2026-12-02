<<<<<<< HEAD
import { useEffect, useState } from "react";
import { MELLO_MIX_PRODUCT } from "../../data/melloData";
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
} from "../../utils/whatsapp";
import Button from "../Elements/Button/Button";
import { CloseIcon, WhatsAppIcon } from "../Elements/MelloIcons";
=======
import { useEffect, useState } from 'react';
import { MELLO_MIX_PRODUCT } from '../../data/melloData';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
} from '../../utils/whatsapp';
import Button from '../Elements/Button/Button';
import { CloseIcon, WhatsAppIcon } from '../Elements/MelloIcons';
>>>>>>> eb062439ab442098f0b7c539ea6de7e6efe01229

const FREE_SHIPPING_THRESHOLD = 50000;

const CartDrawer = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onAddToCart,
  onClearCart,
  onOrderPlaced,
}) => {
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [checkoutStep, setCheckoutStep] = useState("cart"); // 'cart' | 'checkout' | 'confirmed'
  const [orderSummary, setOrderSummary] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
  });

  const handleClose = () => {
    if (checkoutStep === "confirmed") {
      setCheckoutStep("cart");
    }
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (checkoutStep === "confirmed") setCheckoutStep("cart");
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, checkoutStep]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0,
  );
  const discount = appliedPromo === "MELLO10" ? subtotal * 0.1 : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping =
    cartItems.length === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : 7500;
  const total = discountedSubtotal + shipping;
  const amountRemaining = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - discountedSubtotal,
  );
  const progressPct = Math.min(
    100,
    (discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100,
  );
  const hasMelloMix = cartItems.some(
    (item) => item.product.id === MELLO_MIX_PRODUCT.id,
  );

  const hasCustomerDetails = Boolean(
    formData.name.trim() || formData.email.trim() || formData.address.trim(),
  );

  const directWhatsAppMessage = buildWhatsAppOrderMessage({
    cartItems,
    subtotal,
    discount,
    appliedPromo,
    shipping,
    total,
    customer: hasCustomerDetails ? formData : null,
  });
  const directWhatsAppUrl = buildWhatsAppUrl(directWhatsAppMessage);

  const hasCustomerDetails = Boolean(
    formData.name.trim() || formData.email.trim() || formData.address.trim()
  );

  const directWhatsAppMessage = buildWhatsAppOrderMessage({
    cartItems,
    subtotal,
    discount,
    appliedPromo,
    shipping,
    total,
    customer: hasCustomerDetails ? formData : null,
  });
  const directWhatsAppUrl = buildWhatsAppUrl(directWhatsAppMessage);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === "MELLO10") {
      setAppliedPromo("MELLO10");
      setPromoError("");
    } else {
      setPromoError("Try code MELLO10 for 10% off.");
    }
  };

  const finalizeOrder = (customer = null, shouldTriggerNavigation = false) => {
    const orderNumber = `ML-${Math.floor(1000 + Math.random() * 9000)}`;
    const whatsappMessage = buildWhatsAppOrderMessage({
      cartItems,
      subtotal,
      discount,
      appliedPromo,
      shipping,
      total,
      orderNumber,
      customer,
    });
    const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

    if (shouldTriggerNavigation) {
<<<<<<< HEAD
      const link = document.createElement("a");
      link.href = whatsappUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.style.display = "none";
=======
      const link = document.createElement('a');
      link.href = whatsappUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.display = 'none';
>>>>>>> eb062439ab442098f0b7c539ea6de7e6efe01229
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        link.remove();
      }, 150);
    }

    const snapshot = {
      orderNumber,
<<<<<<< HEAD
      customerName: customer?.name || "",
      email: customer?.email || "",
=======
      customerName: customer?.name || '',
      email: customer?.email || '',
>>>>>>> eb062439ab442098f0b7c539ea6de7e6efe01229
      total,
      itemCount: cartItems.reduce((sum, i) => sum + i.quantity, 0),
      createdAt: new Date().toLocaleDateString(),
      whatsappUrl,
      whatsappMessage,
    };
    setOrderSummary(snapshot);
    onOrderPlaced?.(snapshot);
    onClearCart();
    setAppliedPromo(null);
    setPromoInput("");
    setCheckoutStep("confirmed");
  };

  const handleDirectWhatsAppOrder = () => {
    setTimeout(() => {
      finalizeOrder(null, false);
    }, 150);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    finalizeOrder(formData, true);
  };

  const handleDirectWhatsAppOrder = () => {
    setTimeout(() => {
      finalizeOrder(null, false);
    }, 150);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    finalizeOrder(formData, true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#372116]/45 backdrop-blur-xs"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <aside
        className="animate-drawer-in w-full max-w-[440px] h-[100dvh] bg-[#FFF6E8] border-l-[1.5px] border-[#372116] flex flex-col justify-between shadow-[-12px_0_40px_rgba(55,33,22,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-[#FFFDF9] border-b border-[#372116]/15 flex items-center justify-between">
          <div>
            <h2 className="text-[18px] font-extrabold tracking-[-0.02em] text-[#372116]">
              {checkoutStep === "checkout"
                ? "Express Checkout"
                : checkoutStep === "confirmed"
                  ? "Order Confirmed"
                  : "Your Mello Bag"}
            </h2>
            {checkoutStep === "cart" && (
              <p className="text-[12px] text-[#5C4334] mt-0.5 tabular-nums">
                {cartItems.reduce((s, i) => s + i.quantity, 0)} item(s)
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F8E6CA] text-[#372116] transition-colors cursor-pointer"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {checkoutStep === "cart" && cartItems.length > 0 && (
          <div className="px-6 py-3 bg-[#F8E6CA] border-b border-[#372116]/10">
            <p className="text-[12px] font-semibold text-[#372116] tabular-nums">
              {amountRemaining === 0
                ? "You unlocked free shipping!"
                : `Add ${amountRemaining.toLocaleString("id-ID", { style: "currency", currency: "IDR" })} more for free shipping`}
            </p>
            <div className="mt-2 h-2 w-full rounded-full bg-[#FFFDF9] border border-[#372116]/20 overflow-hidden">
              <div
                className="h-full bg-[#372116] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {checkoutStep === "confirmed" && orderSummary ? (
            <div className="rounded-[20px] border-[1.25px] border-[#372116] bg-[#FFE265] p-6 text-center my-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#372116]">
                WhatsApp Order Ready
              </p>
              <h3 className="text-[24px] font-extrabold tracking-[-0.02em] text-[#372116] mt-2">
                Order #{orderSummary.orderNumber} Sent!
              </h3>
              <p className="text-[13.5px] text-[#372116]/85 mt-2">
<<<<<<< HEAD
                Thanks, {orderSummary.customerName || "friend"}! Your{" "}
                {orderSummary.itemCount} Mello treat(s) ($
                {orderSummary.total.toLocaleString("id-ID", {
                  style: "currency",
                  currency: "IDR",
                })}
                ) have been formatted for WhatsApp.
=======
                Thanks, {orderSummary.customerName || 'friend'}! Your{' '}
                {orderSummary.itemCount} Mello treat(s) (${orderSummary.total.toFixed(2)})
                have been formatted for WhatsApp.
>>>>>>> eb062439ab442098f0b7c539ea6de7e6efe01229
              </p>
              {orderSummary.whatsappUrl && (
                <div className="mt-5">
                  <Button
                    href={orderSummary.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    fullWidth
                    icon={<WhatsAppIcon className="w-4 h-4 shrink-0" />}
                  >
                    OPEN WHATSAPP CHAT
                  </Button>
                </div>
              )}
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutStep("cart");
                    onClose();
                  }}
                  className="text-[12.5px] font-bold underline text-[#372116] hover:text-[#965B38] cursor-pointer"
                >
                  Back to shopping
                </button>
              </div>
            </div>
          ) : checkoutStep === "checkout" ? (
            <form
              id="mello-checkout-form"
              onSubmit={handlePlaceOrder}
              className="space-y-4"
            >
              <div className="rounded-[16px] border border-[#372116]/20 bg-[#FFFDF9] p-4 space-y-2 text-[13px]">
                <div className="flex justify-between font-semibold text-[#372116]">
                  <span>
                    Items ({cartItems.reduce((s, i) => s + i.quantity, 0)})
                  </span>
                  <span className="tabular-nums">
                    {discountedSubtotal.toLocaleString("id-ID", {
                      style: "currency",
                      currency: "IDR",
                    })}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C4334]">
                  <span>Shipping</span>
                  <span className="tabular-nums">
                    {shipping === 0
                      ? "Free"
                      : `${shipping.toLocaleString("id-ID", { style: "currency", currency: "IDR" })}`}
                  </span>
                </div>
                <div className="flex justify-between font-extrabold text-[#372116] border-t border-[#372116]/10 pt-2">
                  <span>Total</span>
                  <span className="tabular-nums">
                    {total.toLocaleString("id-ID", {
                      style: "currency",
                      currency: "IDR",
                    })}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-bold text-[#372116] mb-1.5">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Maya Lin"
                  className="w-full rounded-[12px] border border-[#372116] bg-[#FFFDF9] px-3.5 py-2.5 text-[14px] text-[#372116] focus:outline-none focus:ring-2 focus:ring-[#FFE265]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-bold text-[#372116] mb-1.5">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="maya@example.com"
                  className="w-full rounded-[12px] border border-[#372116] bg-[#FFFDF9] px-3.5 py-2.5 text-[14px] text-[#372116] focus:outline-none focus:ring-2 focus:ring-[#FFE265]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-bold text-[#372116] mb-1.5">
                  Delivery Address
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  placeholder="742 Cocoa Lane, Portland, OR 97205"
                  className="w-full rounded-[12px] border border-[#372116] bg-[#FFFDF9] px-3.5 py-2.5 text-[14px] text-[#372116] focus:outline-none focus:ring-2 focus:ring-[#FFE265]"
                />
              </div>

              <button
                type="button"
                onClick={() => setCheckoutStep("cart")}
                className="text-[12.5px] font-semibold underline text-[#5C4334] hover:text-[#372116] cursor-pointer"
              >
                ← Return to bag
              </button>
            </form>
          ) : cartItems.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-[17px] font-extrabold text-[#372116]">
                Your chocolate bag is empty.
              </p>
              <p className="text-[13.5px] text-[#5C4334] mt-1.5 max-w-[260px] mx-auto">
                Add a bar or try the Mello Mix 4-flavor box to start your break.
              </p>
              <div className="mt-6">
                <Button onClick={() => onAddToCart(MELLO_MIX_PRODUCT, 1)}>
                  ADD SWEETY MIX ({MELLO_MIX_PRODUCT.price.toLocaleString("id-ID", { style: "currency", currency: "IDR" })})
                </Button>
              </div>
            </div>
          ) : (
            <>
              {cartItems.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-3.5 rounded-[16px] border border-[#372116]/25 bg-[#FFFDF9] p-3"
                >
                  <img
                    src={product.image}
                    alt={product.displayName}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-[12px] object-cover shrink-0 bg-[#F8E6CA]"
                  />

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-[14px] font-extrabold text-[#372116] truncate">
                          {product.displayName}
                        </h4>
                        <p className="text-[11.5px] text-[#5C4334]">
                          {product.weight}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        className="text-[11.5px] font-semibold text-[#965B38] hover:text-[#372116] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center rounded-full border border-[#372116] bg-[#FFF6E8]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, quantity - 1)}
                          aria-label={`Decrease ${product.displayName} quantity`}
                          className="w-7 h-7 flex items-center justify-center text-[14px] font-bold hover:bg-[#FFE265] rounded-l-full transition-colors cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-2.5 text-[12.5px] font-bold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, quantity + 1)}
                          aria-label={`Increase ${product.displayName} quantity`}
                          className="w-7 h-7 flex items-center justify-center text-[14px] font-bold hover:bg-[#FFE265] rounded-r-full transition-colors cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-[14px] font-extrabold text-[#372116] tabular-nums">
                        {(product.price * quantity).toLocaleString("id-ID", {
                          style: "currency",
                          currency: "IDR",
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Mello Mix Upsell */}
              {!hasMelloMix && (
                <div className="rounded-[16px] border border-dashed border-[#372116]/40 bg-[#C9BCFF]/35 p-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-extrabold text-[#372116]">
                      Add the Mello Mix Box
                    </p>
                    <p className="text-[11.5px] text-[#5C4334]">
                      Pesan paket semua rasa gratis 1 rasa favoritmu. 
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddToCart(MELLO_MIX_PRODUCT, 1)}
                    className="px-3.5 py-1.5 rounded-full border border-[#372116] bg-[#FFE265] text-[11px] font-extrabold uppercase hover:bg-[#F5D042] transition-colors shrink-0 cursor-pointer active:scale-95"
                  >
                    + Add
                  </button>
                </div>
              )}

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="pt-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (try MELLO10)"
                    className="flex-1 rounded-full border border-[#372116]/35 bg-[#FFFDF9] px-4 py-2 text-[12.5px] text-[#372116] focus:outline-none focus:border-[#372116]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full border border-[#372116] bg-[#FFFDF9] text-[12px] font-bold text-[#372116] hover:bg-[#FFE265] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {appliedPromo && (
                  <p className="text-[11.5px] font-semibold text-[#965B38] mt-1.5 px-2">
                    Code {appliedPromo} applied — 10% off!
                  </p>
                )}
                {promoError && (
                  <p className="text-[11.5px] text-[#965B38] mt-1.5 px-2">
                    {promoError}
                  </p>
                )}
              </form>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        {checkoutStep === "cart" && cartItems.length > 0 && (
          <div className="px-6 py-4 bg-[#FFFDF9] border-t border-[#372116]/15 space-y-3">
            <div className="space-y-1 text-[13px]">
              <div className="flex justify-between text-[#5C4334]">
                <span>Subtotal</span>
                <span className="tabular-nums">
                  {subtotal.toLocaleString("id-ID", {
                    style: "currency",
                    currency: "IDR",
                  })}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#965B38] font-semibold">
                  <span>Discount (10%)</span>
                  <span className="tabular-nums">
                    -
                    {discount.toLocaleString("id-ID", {
                      style: "currency",
                      currency: "IDR",
                    })}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#5C4334]">
                <span>Shipping</span>
                <span className="tabular-nums">
                  {shipping === 0
                    ? "Free"
                    : `${shipping.toLocaleString("id-ID", { style: "currency", currency: "IDR" })}`}
                </span>
              </div>
              <div className="flex justify-between text-[15px] font-extrabold text-[#372116] pt-1">
                <span>Total</span>
                <span className="tabular-nums">
                  {total.toLocaleString("id-ID", {
                    style: "currency",
                    currency: "IDR",
                  })}
                </span>
              </div>
            </div>

            <Button
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleDirectWhatsAppOrder}
              fullWidth
              icon={<WhatsAppIcon className="w-4 h-4 shrink-0" />}
            >
<<<<<<< HEAD
              {`ORDER VIA WHATSAPP · ${total.toLocaleString("id-ID", { style: "currency", currency: "IDR" })}`}
=======
              {`ORDER VIA WHATSAPP · $${total.toFixed(2)}`}
>>>>>>> eb062439ab442098f0b7c539ea6de7e6efe01229
            </Button>

            <button
              type="button"
<<<<<<< HEAD
              onClick={() => setCheckoutStep("checkout")}
=======
              onClick={() => setCheckoutStep('checkout')}
>>>>>>> eb062439ab442098f0b7c539ea6de7e6efe01229
              className="w-full text-center text-[12px] font-semibold underline text-[#5C4334] hover:text-[#372116] transition-colors cursor-pointer py-0.5"
            >
              Add delivery details before ordering
            </button>
          </div>
        )}

        {checkoutStep === "checkout" && (
          <div className="px-6 py-4 bg-[#FFFDF9] border-t border-[#372116]/15">
            <Button
              type="submit"
              form="mello-checkout-form"
              fullWidth
              icon={<WhatsAppIcon className="w-4 h-4 shrink-0" />}
            >
<<<<<<< HEAD
              {`SEND ORDER TO WHATSAPP · ${total.toLocaleString("id-ID", { style: "currency", currency: "IDR" })}`}
=======
              {`SEND ORDER TO WHATSAPP · $${total.toFixed(2)}`}
>>>>>>> eb062439ab442098f0b7c539ea6de7e6efe01229
            </Button>
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
