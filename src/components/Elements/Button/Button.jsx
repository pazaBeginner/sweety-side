import { ArrowRightIcon } from '../MelloIcons';

const Button = ({
  children,
  onClick,
  type = 'button',
  form,
  href,
  target,
  rel,
  fullWidth = false,
  className = '',
  showArrow = true,
  underlineText = true,
  ariaLabel,
  disabled = false,
  icon = null,
}) => {
  const sharedClasses = `group relative inline-flex items-center justify-center gap-2 sm:gap-2.5 max-w-full rounded-[50%/50%] border-[1.25px] border-[#372116] bg-[#FFE265] px-5 sm:px-7 py-3 text-[11.5px] sm:text-[12px] font-extrabold tracking-[0.04em] uppercase text-[#372116] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#F5D042] hover:shadow-[0_3px_0_#372116] active:translate-y-0 active:scale-[0.98] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#372116] cursor-pointer select-none whitespace-nowrap shrink-0 disabled:opacity-50 disabled:pointer-events-none ${
    fullWidth ? 'w-full' : ''
  } ${className}`;

  const content = (
    <>
      {icon}
      <span className={underlineText ? 'underline decoration-[1.25px] underline-offset-[3px]' : ''}>
        {children}
      </span>
      {showArrow && (
        <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        className={sharedClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      form={form}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={sharedClasses}
    >
      {content}
    </button>
  );
};

export default Button;