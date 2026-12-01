
function Input({
  label,
  name,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  required = false,
  disabled = false,
  className = "",
  ...props
}) {
  const inputId = id || name;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-portlify-text"
        >
          {label}
          {required && <span className="ml-1 text-red-400">*</span>}
        </label>
      )}

      <input
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`
          w-full rounded-xl border bg-white px-4 py-3 text-sm
          text-portlify-text placeholder:text-portlify-muted
          outline-none transition-all duration-200
          focus:border-portlify-aqua focus:ring-2 focus:ring-portlify-blue
          disabled:cursor-not-allowed disabled:bg-gray-50
          ${error ? "border-red-400" : "border-portlify-border"}
          ${className}
        `}
        {...props}
      />

      {error && (
        <p id={`${inputId}-error`} className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
