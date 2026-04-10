import Input from "../components/form/Input";
import Select from "../components/form/Select";
import TextArea from "../components/form/TextArea";
import FileUpload from "../components/form/FileUpload";
import { useForm } from "../hooks/useForm";
import type { FormValues } from "../types/formTypes";
import "./RaiseRequest.css";

const initialValues: FormValues = {
  name: "",
  mobile: "",
  email: "",
  address: "",
  accountType: "",
  accountRelatedTo: "",

  accountNo: "",
  branchEmail: "",
  acknowledgement: "",
  openingYear: "",

  businessDescription: "",
  businessDocs: null,

  reason: "",
  bankStatement: null,

  identityType: "",
  proof: null,

  noc: null,
};

const RaiseRequest = () => {
  const { values, handleChange } = useForm(initialValues);


const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const formData = new FormData();

  // ✅ Append all fields
  Object.entries(values).forEach(([key, value]) => {
    if (value instanceof File) {
      formData.append(key, value);
    } else if (value !== null) {
      formData.append(key, value as string);
    }
  });

  try {
    const res = await fetch("http://localhost:3009/api/request", {
      method: "POST",
      body: formData, // ❗ no JSON.stringify
    });

    const data = await res.json();
    console.log("✅ Success:", data);
  } catch (err) {
    console.error("❌ Error:", err);
  }
};



  return (
    <div className="container">
      <h2 className="title">Raise Request</h2>
      <p className="subtitle">Enter details to raise request</p>

      <form className="form" onSubmit={handleSubmit}>
        {/* PERSONAL DETAILS */}
        <Input label="Full Name" name="name" value={values.name} onChange={handleChange} />
        <Input label="Mobile No" name="mobile" value={values.mobile} onChange={handleChange} />
        <Input label="Email" name="email" value={values.email} onChange={handleChange} />

        <TextArea label="Address" name="address" value={values.address} onChange={handleChange} />

        <Select
          label="Account Type"
          name="accountType"
          value={values.accountType}
          options={["Saving", "Current"]}
          onChange={handleChange}
        />

        <Select
          label="Account Related To"
          name="accountRelatedTo"
          value={values.accountRelatedTo}
          options={["Self", "Company", "Other"]}
          onChange={handleChange}
        />

        {/* ACCOUNT DETAILS */}
        <Input label="Account No" name="accountNo" value={values.accountNo} onChange={handleChange} />
        <Input label="Bank Branch Email" name="branchEmail" value={values.branchEmail} onChange={handleChange} />
        <Input label="Acknowledgement Number" name="acknowledgement" value={values.acknowledgement} onChange={handleChange} />
        <Input label="Account Opening Year" name="openingYear" value={values.openingYear} onChange={handleChange} />

        {/* BUSINESS DETAILS */}
        <TextArea
          label="Business / Job Description"
          name="businessDescription"
          value={values.businessDescription}
          onChange={handleChange}
        />

        <FileUpload
          label="Upload Business/Job Documents"
          name="businessDocs"
          onChange={handleChange}
        />

        {/* FRAUD DETAILS */}
        <TextArea
          label="Reason behind transaction and fraudulent money credited"
          name="reason"
          value={values.reason}
          onChange={handleChange}
        />

        <FileUpload
          label="Upload Bank Statement"
          name="bankStatement"
          onChange={handleChange}
        />

        {/* IDENTITY */}
        <Select
          label="Select Type of Identity Proof"
          name="identityType"
          value={values.identityType}
          options={["Aadhar", "PAN", "Passport", "Driving License"]}
          onChange={handleChange}
        />

        <FileUpload label="Upload Proof" name="proof" onChange={handleChange} />

        {/* NOC */}
        <FileUpload
          label="Police Station NOC (if available)"
          name="noc"
          onChange={handleChange}
        />

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>
    </div>
  );
};

export default RaiseRequest;