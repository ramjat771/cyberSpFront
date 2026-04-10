

type Props = {
  label: string;
  name: string;
  value: string; // ✅ ADD THIS
  options: string[];
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
};

const Select = ({ label, name, options, onChange }: Props) => {
  return (
    <div className="field">
      <label>{label}</label>
      <select name={name} onChange={onChange}>
        <option value="">Choose...</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;