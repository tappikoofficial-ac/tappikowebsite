export type StepKey =
  | "BASIC_INFO"
  | "COMPANY_LOCATION"
  | "TAX_DETAILS"
  | "WAREHOUSES"
  | "BANK_DETAILS";

export type OnboardingStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "UNDER_REVIEW"
  | "APPROVED"
  | "CORRECTION_REQUIRED"
  | "REJECTED";

export type VerificationState = "PENDING" | "IN_REVIEW" | "APPROVED" | "REJECTED";

export interface ContactPerson {
  id: string;
  name: string;
  designation: string;
  phone: string;
  email: string;
}

export interface CompanyData {
  companyName: string;
  legalBusinessName: string;
  tradeName: string;
  businessType: "MANUFACTURER" | "WHOLESALER" | "";
  primaryPhone: string;
  altPhones: string[];
  businessEmail: string;
  website: string;
  logoName: string;
  primaryContact: ContactPerson;
  additionalContacts: ContactPerson[];
}

export interface AddressFields {
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface AddressData extends AddressFields {
  latitude: string;
  longitude: string;
  billingSameAsRegistered: boolean;
  billing: AddressFields;
}

export interface UploadedDoc {
  id: string;
  name: string;
  type: string;
  sizeLabel: string;
  progress: number;
  status: VerificationState;
}

export interface TaxData {
  gstRegistered: boolean;
  gstNumber: string;
  panNumber: string;
  legalBusinessName: string;
  tradeName: string;
  documents: UploadedDoc[];
}

export interface Warehouse {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  openingTime: string;
  closingTime: string;
  isPrimary: boolean;
}

export interface BankData {
  accountHolderName: string;
  accountNumber: string;
  ifsc: string;
  bankName: string;
  branch: string;
  paymentMethod: string;
  currency: string;
  creditDays: string;
  minOrderValue: string;
  taxInclusivePricing: boolean;
  verification: VerificationState;
}

export interface OnboardingState {
  currentStep: number;
  completedSteps: number[];
  companyData: CompanyData;
  addressData: AddressData;
  taxData: TaxData;
  warehouses: Warehouse[];
  bankData: BankData;
  phase: "FORM" | "REVIEW" | "SUBMITTED";
  status: OnboardingStatus;
}

export const STEPS: { key: StepKey; title: string; description: string }[] = [
  {
    key: "BASIC_INFO",
    title: "Basic Company Information",
    description: "Tell us about your business and who we should talk to.",
  },
  {
    key: "COMPANY_LOCATION",
    title: "Business Address",
    description: "Your registered and billing address details.",
  },
  {
    key: "TAX_DETAILS",
    title: "Tax Registration",
    description: "GST, PAN and compliance documents.",
  },
  {
    key: "WAREHOUSES",
    title: "Warehouse Locations",
    description: "Where inventory is stored and orders are fulfilled.",
  },
  {
    key: "BANK_DETAILS",
    title: "Bank Account Details",
    description: "Settlement account and trade terms.",
  },
];
