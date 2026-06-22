function Input({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = true,
  variant = 'default',
}) {
  const isLinkedIn = variant === 'linkedin';

  return (
    <div className={isLinkedIn ? 'mb-3' : 'mb-4'}>
      {label && (
        <label
          htmlFor={id}
          className={
            isLinkedIn
              ? 'block text-sm font-semibold text-gray-900 mb-1'
              : 'block text-sm font-medium text-gray-700 mb-1'
          }
        >
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={
          isLinkedIn
            ? 'w-full px-3 py-3 border border-gray-600 rounded-sm text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:border-[#0a66c2] focus:ring-1 focus:ring-[#0a66c2]'
            : 'w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#0a66c2] focus:border-transparent'
        }
      />
    </div>
  );
}

export default Input;
