export interface FormValues {
  name: string;
  mobile: string;
  email: string;
  address: string;
  accountType: string;
  accountRelatedTo: string;

  accountNo: string;
  branchEmail: string;
  acknowledgement: string;
  openingYear: string;

  businessDescription: string;
  businessDocs: File | null;

  reason: string;
  bankStatement: File | null;

  identityType: string;
  proof: File | null;

  noc: File | null;
}