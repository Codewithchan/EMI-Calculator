import './InputField.css';

function InputField({ id, label, value, onChange, error, prefix, suffix, children, ...rest }) {
  return (
    <div className={`input-field ${error ? 'input-field--error' : ''}`}>
      <label htmlFor={id} className="input-field__label">
        {label}
      </label>

      <div className="input-field__control">
        {prefix && <span className="input-field__affix">{prefix}</span>}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          className="input-field__input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...rest}
        />
        {suffix && <span className="input-field__affix">{suffix}</span>}
        {children}
      </div>

      {error && (
        <p id={`${id}-error`} className="input-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default InputField;
