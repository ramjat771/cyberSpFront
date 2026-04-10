

type Props = {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const Input = ({ label, name, value, onChange }: Props) => {
  return (
    <div className="field">
      <label>{label}</label>
      <input name={name} value={value} onChange={onChange} />
    </div>
  );
};

export default Input;