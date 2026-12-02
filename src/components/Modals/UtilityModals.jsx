<<<<<<< HEAD
import { useState } from "react";
import { PRODUCTS } from "../../data/melloData";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import Button from "../Elements/Button/Button";
import { CloseIcon, WhatsAppIcon } from "../Elements/MelloIcons";
=======
import { useState } from 'react';
import { PRODUCTS } from '../../data/melloData';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import Button from '../Elements/Button/Button';
import { CloseIcon, WhatsAppIcon } from '../Elements/MelloIcons';
>>>>>>> eb062439ab442098f0b7c539ea6de7e6efe01229

const MOOD_OPTIONS = [
  {
    id: "smooth",
    label: "Smooth, creamy, and crisp bite",
    productId: "cookies-and-cream",
  },
  {
    id: "crunch",
    label: "chocolatey with a crunch",
    productId: "choco-thunder",
  },
  {
    id: "fruity",
    label: "sweet and fruity with a hint of tanginess",
    productId: "red-velvet",
  },
  {
    id: "bold",
    label: "matcha with a bold, earthy flavor",
    productId: "matcha",
  },
];

export const FlavorFinderModal = ({
  isOpen,
  onClose,
  onAddToCart,
  onSelectProduct,
}) => {
  const [selectedMood, setSelectedMood] = useState(MOOD_OPTIONS[0]);

  if (!isOpen) return null;

  const matchedProduct =
    PRODUCTS.find((p) => p.id === selectedMood.productId) || PRODUCTS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#372116]/45 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Find your flavor"
    >
      <div
        className="animate-modal-in w-full max-w-[540px] max-h-[90dvh] overflow-y-auto rounded-[24px] border-[1.5px] border-[#372116] bg-[#FFF6E8] p-5 sm:p-6 md:p-8 shadow-[0_20px_50px_rgba(55,33,22,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#965B38]">
              Flavor Finder
            </p>
            <h3 className="text-[21px] sm:text-[24px] font-extrabold tracking-[-0.025em] text-[#372116] mt-1">
              What is your break craving?
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close flavor finder"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F8E6CA] cursor-pointer shrink-0"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-2.5">
          {MOOD_OPTIONS.map((option) => {
            const active = selectedMood.id === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedMood(option)}
                className={`w-full text-left px-4 py-3 rounded-[14px] border text-[13.5px] font-bold transition-all duration-150 cursor-pointer ${
                  active
                    ? "bg-[#FFE265] border-[#372116] shadow-[3px_3px_0_#372116]"
                    : "bg-[#FFFDF9] border-[#372116]/25 hover:border-[#372116]"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-[18px] border border-[#372116] bg-[#FFFDF9] p-4 flex items-center gap-4">
          <img
            src={matchedProduct.image}
            alt={matchedProduct.displayName}
            referrerPolicy="no-referrer"
            className="w-18 h-18 rounded-[12px] object-cover shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#965B38]">
              Your Match
            </p>
            <h4 className="text-[17px] font-extrabold text-[#372116]">
              {matchedProduct.displayName}
            </h4>
            <p className="text-[12.5px] text-[#5C4334] line-clamp-2">
              {matchedProduct.description}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onSelectProduct(matchedProduct);
            }}
            className="text-[13px] font-semibold underline text-[#372116] hover:text-[#965B38] cursor-pointer text-center sm:text-left"
          >
            View details
          </button>
          <Button
            onClick={() => {
              onAddToCart(matchedProduct, 1);
              onClose();
            }}
          >
            {`ADD ${matchedProduct.name} (${(matchedProduct.price).toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })})`}
          </Button>
        </div>
      </div>
    </div>
  );
};

export const AccountModal = ({
  isOpen,
  onClose,
  favorites,
  orders,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  const favoriteProducts = PRODUCTS.filter((p) => favorites.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#372116]/45 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Mello Member Account"
    >
      <div
        className="animate-modal-in w-full max-w-[500px] max-h-[90dvh] overflow-y-auto rounded-[24px] border-[1.5px] border-[#372116] bg-[#FFF6E8] p-5 sm:p-6 md:p-7 shadow-[0_20px_50px_rgba(55,33,22,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#965B38]">
               Sweety Side Member
            </p>
            <h3 className="text-[20px] sm:text-[22px] font-extrabold tracking-[-0.02em] text-[#372116]">
              Rasa Favorit & Pesanan
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F8E6CA] cursor-pointer shrink-0"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5">
          <h4 className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#372116] mb-2.5">
            Rasa Favorit ({favoriteProducts.length})
          </h4>
          {favoriteProducts.length === 0 ? (
            <p className="text-[13px] text-[#5C4334] rounded-[14px] border border-[#372116]/15 bg-[#FFFDF9] p-3.5">
              Tap &ldquo;Save&rdquo; on any flavor card to keep your favorites
              handy here.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {favoriteProducts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(p);
                  }}
                  className="flex items-center gap-2.5 rounded-[14px] border border-[#372116]/25 bg-[#FFFDF9] p-2.5 text-left hover:border-[#372116] transition-colors cursor-pointer"
                >
                  <img
                    src={p.image}
                    alt={p.displayName}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-[8px] object-cover"
                  />
                  <span className="text-[13px] font-bold text-[#372116]">
                    {p.displayName}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5">
          <h4 className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#372116] mb-2.5">
            Riwayat Pesanan ({orders.length})
          </h4>
          {orders.length === 0 ? (
            <p className="text-[13px] text-[#5C4334] rounded-[14px] border border-[#372116]/15 bg-[#FFFDF9] p-3.5">
              No orders placed yet. Try code <strong>MELLO10</strong> at
              checkout!
            </p>
          ) : (
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {orders.map((ord) => (
                <div
                  key={ord.orderNumber}
                  className="rounded-[14px] border border-[#372116]/20 bg-[#FFFDF9] px-3.5 py-2.5 flex items-center justify-between text-[13px]"
                >
                  <div>
                    <span className="font-extrabold text-[#372116]">
                      #{ord.orderNumber}
                    </span>
                    <span className="text-[#5C4334] ml-2">
                      {ord.itemCount} item(s) · {ord.createdAt}
                    </span>
                  </div>
                  <span className="font-bold text-[#372116] tabular-nums">
                    {(ord.total).toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const ShareMomentModal = ({ isOpen, onClose }) => {
  const [caption, setCaption] = useState("");
  const [flavor, setFlavor] = useState(PRODUCTS[0].displayName);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setCaption("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#372116]/45 backdrop-blur-xs p-4"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-label="Share your Mello moment"
    >
      <div
        className="animate-modal-in w-full max-w-[460px] max-h-[90dvh] overflow-y-auto rounded-[24px] border-[1.5px] border-[#372116] bg-[#FFF6E8] p-5 sm:p-6 md:p-7 shadow-[0_20px_50px_rgba(55,33,22,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#965B38]">
              #SweetyMoment
            </p>
            <h3 className="text-[20px] sm:text-[22px] font-extrabold tracking-[-0.02em] text-[#372116]">
              Share where you unwrap Sweety Side Member.
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F8E6CA] cursor-pointer shrink-0"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-5 rounded-[16px] border border-[#372116] bg-[#FFE265] p-5 text-center">
            <p className="text-[16px] font-extrabold text-[#372116]">
              Moment shared!
            </p>
            <p className="text-[13px] text-[#372116]/85 mt-1">
              Thanks for sharing your {flavor} break: &ldquo;{caption}&rdquo;
            </p>
            <div className="mt-4">
              <Button onClick={resetAndClose}>DONE</Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-[12px] font-bold text-[#372116] mb-1.5">
                Which flavor?
              </label>
              <select
                value={flavor}
                onChange={(e) => setFlavor(e.target.value)}
                className="w-full rounded-[12px] border border-[#372116] bg-[#FFFDF9] px-3.5 py-2.5 text-[14px] text-[#372116]"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.displayName}>
                    {p.displayName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-bold text-[#372116] mb-1.5">
                Your moment
              </label>
              <textarea
                required
                rows={3}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="3pm espresso & two squares of Midnight Salt..."
                className="w-full rounded-[12px] border border-[#372116] bg-[#FFFDF9] px-3.5 py-2.5 text-[14px] text-[#372116]"
              />
            </div>
            <Button type="submit" fullWidth>
              POST #SweetyMoment
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};

export const InfoModal = ({ topic, onClose }) => {
  if (!topic) return null;

  const contentMap = {
    story: {
      eyebrow: "OUR CRAFT",
      title: "Small-batch joy in every square.",
      body: "Every MELLO bar starts with ethically sourced single-origin cacao blended slowly for a clean snap and creamy melt. We wrap each flavor in bold, cheerful colors because great chocolate belongs on your desk, in your picnic basket, and at the center of your coffee table.",
    },
    contact: {
      eyebrow: "SAY HELLO",
      title: "Contact Sweety",
      body: "Questions about wholesale, gifting boxes, or allergen details? Write to us anytime at hello@sweety.side — we reply within one business day.",
    },
    instagram: {
      eyebrow: "FOLLOW ALONG",
      title: "@sweety.side",
      body: "Tag #SweetySideMoment on Instagram to share your desk-drawer discoveries and after-dinner squares.",
    },
    privacy: {
      eyebrow: "PRIVACY",
      title: "Your data stays sweet and simple.",
      body: "This portfolio storefront stores your cart and saved flavors locally in your browser so your selections stay intact while you browse.",
    },
    terms: {
      eyebrow: "TERMS",
      title: "Fictional Brand Concept",
      body: "Sweety Side is a portfolio concept chocolate brand created for design and interactive storefront demonstration.",
    },
  };

  const info = contentMap[topic];
  if (!info) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#372116]/45 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={info.title}
    >
      <div
        className="animate-modal-in w-full max-w-[460px] max-h-[90dvh] overflow-y-auto rounded-[24px] border-[1.5px] border-[#372116] bg-[#FFF6E8] p-5 sm:p-6 md:p-7 shadow-[0_20px_50px_rgba(55,33,22,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#965B38]">
              {info.eyebrow}
            </p>
            <h3 className="text-[20px] sm:text-[22px] font-extrabold tracking-[-0.02em] text-[#372116] mt-1">
              {info.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F8E6CA] cursor-pointer shrink-0"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-4 text-[14px] leading-[1.6] text-[#5C4334]">
          {info.body}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
<<<<<<< HEAD
          {topic === "contact" && (
            <Button
              href={buildWhatsAppUrl(
                "Hi MELLO! I have a question about an order.",
              )}
=======
          {topic === 'contact' && (
            <Button
              href={buildWhatsAppUrl('Hi MELLO! I have a question about an order.')}
>>>>>>> eb062439ab442098f0b7c539ea6de7e6efe01229
              target="_blank"
              rel="noopener noreferrer"
              icon={<WhatsAppIcon className="w-4 h-4 shrink-0" />}
            >
              CHAT ON WHATSAPP
            </Button>
          )}
<<<<<<< HEAD
          <Button onClick={onClose} showArrow={topic !== "contact"}>
=======
          <Button onClick={onClose} showArrow={topic !== 'contact'}>
>>>>>>> eb062439ab442098f0b7c539ea6de7e6efe01229
            GOT IT
          </Button>
        </div>
      </div>
    </div>
  );
};
