export const ChocoLogoMark = ({ className = 'w-6 h-6', tone = 'milk' }) => {
  const fill = tone === 'dark' ? '#3B2316' : tone === 'caramel' ? '#8D5231' : '#854B2B';
  const inner = tone === 'dark' ? '#513120' : tone === 'caramel' ? '#A46540' : '#9B5E3A';

  return (
    // <svg
    //   viewBox="0 0 32 32"
    //   fill="none"
    //   xmlns="http://www.w3.org/2000/svg"
    //   className={className}
    //   aria-hidden="true"
    // >
    //   {/* Chocolate square with top-right bite */}
    //   <path
    //     d="M5 4C5 3.44772 5.44772 3 6 3H19.4C19.6 3 19.75 3.18 19.7 3.38C19.48 4.25 19.82 5.2 20.55 5.75C21.02 6.1 21.62 6.22 22.18 6.08C22.42 6.02 22.64 6.24 22.58 6.48C22.4 7.18 22.62 7.95 23.18 8.42C23.72 8.88 24.48 9.02 25.15 8.78C25.38 8.7 25.62 8.88 25.62 9.12V26C25.62 27.1046 24.7246 28 23.62 28H6C4.89543 28 4 27.1046 4 26V5C4 4.44772 4.44772 4 5 4Z"
    //     fill={fill}
    //     stroke="#372116"
    //     strokeWidth="1.2"
    //     strokeLinejoin="round"
    //   />
    //   <rect
    //     x="7.5"
    //     y="7.5"
    //     width="14.5"
    //     height="16.5"
    //     rx="2"
    //     fill={inner}
    //     opacity="0.7"
    //   />
    //   <path
    //     d="M14.8 7.5V24M7.5 15.8H22"
    //     stroke={fill}
    //     strokeWidth="1.4"
    //     strokeLinecap="round"
    //     opacity="0.55"
    //   />
    // </svg>
        <img
      src="/public/assets/sweety-side/sweety-side.webp"
      alt="Logo Sweety Side"
      aria-hidden="true"
      className={className}
    />
  );
};

export const ChocoMiniIcon = ({ className = 'w-4 h-4' }) => (
  // <svg
  //   viewBox="0 0 24 24"
  //   fill="none"
  //   xmlns="http://www.w3.org/2000/svg"
  //   className={className}
  //   aria-hidden="true"
  // >
  //   <path
  //     d="M4 3.5C4 2.94772 4.44772 2.5 5 2.5H14.6C14.78 3.6 15.65 4.48 16.75 4.65C16.92 5.75 17.8 6.62 18.9 6.8C19.08 7.75 19.72 8.48 20.5 8.8V19.5C20.5 20.6046 19.6046 21.5 18.5 21.5H5C4.44772 21.5 4 21.0523 4 20.5V3.5Z"
  //     fill="#8A4F2E"
  //     stroke="#5C321B"
  //     strokeWidth="1"
  //   />
  //   <rect x="6.8" y="6.5" width="10.8" height="11.5" rx="1.2" fill="#A0603C" opacity="0.6" />
  // </svg>
    <img
      src="/public/assets/sweety-side/sweety-side.webp"
      alt="Logo Sweety Side"
      aria-hidden="true"
      className={className}
    />
);

export const ArrowRightIcon = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M3.5 10H16M16 10L11.5 5.5M16 10L11.5 14.5"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SearchIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.75" />
    <path d="M16 16L20.5 20.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

export const UserIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.75" />
    <path
      d="M5.5 19.5C5.5 16.4624 8.41015 14 12 14C15.5899 14 18.5 16.4624 18.5 19.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

export const BagIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M6.5 8.5H17.5L18.5 20H5.5L6.5 8.5Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path
      d="M9 8.5V7C9 5.34315 10.3431 4 12 4C13.6569 4 15 5.34315 15 7V8.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

export const CloseIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M6 6L18 18M18 6L6 18"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const WhatsAppIcon = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 2.5C6.75329 2.5 2.5 6.75329 2.5 12C2.5 13.788 2.99422 15.4606 3.85426 16.8878L2.7 21.3L7.23234 20.1726C8.61341 20.9619 10.2518 21.5 12 21.5C17.2467 21.5 21.5 17.2467 21.5 12C21.5 6.75329 17.2467 2.5 12 2.5Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path
      d="M9.4 8.8C9.2 8.35 8.98 8.34 8.78 8.33C8.62 8.32 8.43 8.32 8.24 8.32C8.05 8.32 7.75 8.39 7.49 8.67C7.23 8.95 6.5 9.64 6.5 11.03C6.5 12.42 7.51 13.76 7.65 13.95C7.79 14.14 9.6 17.07 12.47 18.2C14.86 19.14 15.34 18.96 15.86 18.91C16.38 18.86 17.53 18.22 17.77 17.56C18.01 16.9 18.01 16.34 17.94 16.22C17.87 16.1 17.68 16.03 17.39 15.89C17.1 15.75 15.7 15.06 15.44 14.96C15.18 14.87 14.99 14.82 14.8 15.1C14.61 15.38 14.07 16.03 13.9 16.22C13.73 16.41 13.57 16.43 13.28 16.29C12.99 16.15 12.06 15.84 10.96 14.86C10.1 14.1 9.52 13.16 9.36 12.88C9.19 12.6 9.34 12.45 9.48 12.31C9.61 12.18 9.77 11.98 9.91 11.81C10.05 11.64 10.1 11.52 10.19 11.33C10.29 11.14 10.24 10.97 10.17 10.83C10.1 10.69 9.54 9.29 9.4 8.8Z"
      fill="currentColor"
    />
  </svg>
);
