import Input from "../components/form/Input";
import Select from "../components/form/Select";
import TextArea from "../components/form/TextArea";
import FileUpload from "../components/form/FileUpload";
import { useForm } from "../hooks/useForm";
import type { FormValues } from "../types/formTypes";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string>("");

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData();

    Object.entries(values).forEach(([key, value]) => {
      if (value instanceof File) {
        formData.append(key, value);
      } else if (value !== null) {
        formData.append(key, value as string);
      }
    });

    try {
      setLoading(true);
      setError("");

      const res = await fetch("https://cyberrajasthan.online/api/api/request", {
        method: "POST",
        body: formData,
      });

      const data: { message?: string } = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to submit request");
      }

      setSuccess(true);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  // ✅ Success UI
  if (success) {
    return (
      <div className="success-container">
        <div className="success-card">
          <h2>✅ Request Submitted</h2>
          <p>Your request has been successfully submitted.</p>

          <button onClick={() => navigate("/")} className="ok-btn">
            OK
          </button>
        </div>
      </div>
    );
  }

  // ❌ Error UI
  if (error) {
    return (
      <div className="error-container">
        <div className="error-card">
          <h2>❌ Submission Failed</h2>
          <p>{error}</p>

          <button onClick={() => setError("")} className="retry-btn">
            Try Again
          </button>

          <button onClick={() => navigate("/")} className="home-btn">
            Home
          </button>
        </div>
      </div>
    );
  }

  // 📝 Form UI
  return (
    <div className="container">
      <h2 className="title">Raise Request</h2>
      <p className="subtitle">Enter details to raise request</p>

      <form className="form" onSubmit={handleSubmit}>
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

        <Input label="Account No" name="accountNo" value={values.accountNo} onChange={handleChange} />
        <Input label="Bank Branch Email" name="branchEmail" value={values.branchEmail} onChange={handleChange} />
        <Input label="Acknowledgement Number" name="acknowledgement" value={values.acknowledgement} onChange={handleChange} />
        <Input label="Account Opening Year" name="openingYear" value={values.openingYear} onChange={handleChange} />

        <TextArea
          label="Business Description"
          name="businessDescription"
          value={values.businessDescription}
          onChange={handleChange}
        />

        <FileUpload label="Business Documents" name="businessDocs" onChange={handleChange} />

        <TextArea
          label="Reason"
          name="reason"
          value={values.reason}
          onChange={handleChange}
        />

        <FileUpload label="Bank Statement" name="bankStatement" onChange={handleChange} />

        <Select
          label="Identity Proof"
          name="identityType"
          value={values.identityType}
          options={["Aadhar", "PAN", "Passport", "Driving License"]}
          onChange={handleChange}
        />

        <FileUpload label="Upload Proof" name="proof" onChange={handleChange} />

        <FileUpload label="NOC" name="noc" onChange={handleChange} />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>

      {/* 🔄 Loader */}
      {loading && (
        <div className="loader-overlay">
          <div className="spinner"></div>
        </div>
      )}
    </div>
  );
};

export default RaiseRequest;