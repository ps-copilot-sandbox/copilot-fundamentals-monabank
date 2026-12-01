import { ChevronDown } from 'lucide-react';

/** A styled <select>. `options` is a list of strings or { value, label } objects. */
export default function SelectField({ id, label, value, options, onChange }) {
  return (
    <div className="select-field">
      <label className="visually-hidden" htmlFor={id}>
        {label}
      </label>
      <select id={id} className="select" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => {
          const { value: optionValue, label: optionLabel } =
            typeof option === 'string' ? { value: option, label: option } : option;
          return (
            <option key={optionValue} value={optionValue}>
              {optionLabel}
            </option>
          );
        })}
      </select>
      <ChevronDown size={16} aria-hidden="true" />
    </div>
  );
}
