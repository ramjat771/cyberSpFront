

type Props = {
  label: string;
  name: string;
  value: string; // ✅ ADD THIS
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
};
const TextArea = ({ label, name, value, onChange }: Props) => {
  return (
    <div className="form-group">
      <label>{label}</label>
      <textarea name={name} value={value} onChange={onChange} />
    </div>
  );
};

export default TextArea;