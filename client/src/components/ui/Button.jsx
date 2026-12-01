
const variants = {
  primary:
    "bg-portlify-aqua hover:bg-portlify-aqua-hover text-portlify-text shadow-sm",

  secondary:
    "bg-white border border-portlify-border hover:bg-portlify-cyan text-portlify-text",

  outline:
    "border border-portlify-aqua bg-white hover:bg-portlify-cyan text-portlify-text",

  ghost:
    "bg-transparent hover:bg-portlify-cyan text-portlify-text",
};

const sizes = {
  sm: "px-3 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-xl font-medium
        transition-all duration-200
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-portlify-aqua
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
