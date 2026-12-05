export default function FormInput({
  label,
  id,
  error,
  as = 'input',
  children,
  className = '',
  ...props
}) {
  const inputId = id || props.name;
  const controlClass = `form-control ${error ? 'form-control-error' : ''} ${className}`.trim();

  return (
    <div className="form-field">
      {label && (
        <label htmlFor={inputId} className="form-label">
          {label}
        </label>
      )}
      {as === 'textarea' ? (
        <textarea id={inputId} className={controlClass} {...props} />
      ) : as === 'select' ? (
        <select id={inputId} className={controlClass} {...props}>
          {children}
        </select>
      ) : (
        <input id={inputId} className={controlClass} {...props} />
      )}
      {error && <span className="form-error-text">{error}</span>}
    </div>
  );
}
