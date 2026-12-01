import { Search } from 'lucide-react';

export default function SearchField({ id, label, value, onChange, placeholder }) {
  return (
    <div className="search-field">
      <label className="visually-hidden" htmlFor={id}>
        {label}
      </label>
      <Search size={17} aria-hidden="true" />
      <input
        id={id}
        className="input"
        type="search"
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
