import type { FormValues } from "../../types/formTypes";

type Props = {
  label: string;
  name: keyof FormValues;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const FileUpload = ({ label, name, onChange }: Props) => {
  return (
    <div className="field full">
      <label>{label}</label>
      <input type="file" name={name} onChange={onChange} />
    </div>
  );
};

export default FileUpload;