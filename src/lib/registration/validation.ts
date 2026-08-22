import type { AddressData, BankData, CompanyData, TaxData, Warehouse } from "./types";

export type Errors = Record<string, string>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^[+]?[0-9\s-]{8,15}$/;
const gstRe = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[0-9A-Z]{3}$/;
const panRe = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

export function validateCompany(d: CompanyData): Errors {
  const e: Errors = {};
  if (!d.companyName.trim()) e["companyName"] = "Company name is required";
  if (!d.legalBusinessName.trim()) e["legalBusinessName"] = "Legal business name is required";
  if (!d.businessType) e["businessType"] = "Select your business type";
  if (!d.primaryPhone.trim()) e["primaryPhone"] = "Primary phone is required";
  else if (!phoneRe.test(d.primaryPhone)) e["primaryPhone"] = "Enter a valid phone number";
  if (!d.businessEmail.trim()) e["businessEmail"] = "Business email is required";
  else if (!emailRe.test(d.businessEmail)) e["businessEmail"] = "Enter a valid email address";
  if (d.website && !/^https?:\/\/.+\..+/.test(d.website))
    e["website"] = "Include https:// and a valid domain";
  if (!d.primaryContact.name.trim()) e["primaryContact.name"] = "Contact name is required";
  if (!d.primaryContact.phone.trim()) e["primaryContact.phone"] = "Contact phone is required";
  else if (!phoneRe.test(d.primaryContact.phone))
    e["primaryContact.phone"] = "Enter a valid phone number";
  if (!d.primaryContact.email.trim()) e["primaryContact.email"] = "Contact email is required";
  else if (!emailRe.test(d.primaryContact.email))
    e["primaryContact.email"] = "Enter a valid email address";
  return e;
}

export function validateAddress(d: AddressData): Errors {
  const e: Errors = {};
  if (!d.address.trim()) e["address"] = "Registered address is required";
  if (!d.city.trim()) e["city"] = "City is required";
  if (!d.state.trim()) e["state"] = "State is required";
  if (!d.zip.trim()) e["zip"] = "ZIP / Pincode is required";
  else if (!/^[0-9]{4,10}$/.test(d.zip)) e["zip"] = "Enter a valid ZIP / Pincode";
  if (!d.country.trim()) e["country"] = "Country is required";
  if (!d.billingSameAsRegistered) {
    if (!d.billing.address.trim()) e["billing.address"] = "Billing address is required";
    if (!d.billing.city.trim()) e["billing.city"] = "City is required";
    if (!d.billing.state.trim()) e["billing.state"] = "State is required";
    if (!d.billing.zip.trim()) e["billing.zip"] = "ZIP / Pincode is required";
  }
  return e;
}

export function validateTax(d: TaxData): Errors {
  const e: Errors = {};
  if (d.gstRegistered) {
    if (!d.gstNumber.trim()) e["gstNumber"] = "GST number is required";
    else if (!gstRe.test(d.gstNumber.toUpperCase()))
      e["gstNumber"] = "Format: 22AAAAA0000A1Z5";
  }
  if (!d.panNumber.trim()) e["panNumber"] = "PAN number is required";
  else if (!panRe.test(d.panNumber.toUpperCase())) e["panNumber"] = "Format: ABCDE1234F";
  if (!d.legalBusinessName.trim()) e["legalBusinessName"] = "Legal business name is required";
  return e;
}

export function validateWarehouses(list: Warehouse[]): Errors {
  const e: Errors = {};
  if (list.length === 0) e["warehouses"] = "Add at least one warehouse to continue";
  else if (!list.some((w) => w.isPrimary)) e["warehouses"] = "Mark one warehouse as primary";
  return e;
}

export function validateWarehouseDraft(w: Warehouse): Errors {
  const e: Errors = {};
  if (!w.name.trim()) e["name"] = "Warehouse name is required";
  if (!w.address.trim()) e["address"] = "Address is required";
  if (!w.city.trim()) e["city"] = "City is required";
  if (!w.state.trim()) e["state"] = "State is required";
  if (!w.pincode.trim()) e["pincode"] = "Pincode is required";
  else if (!/^[0-9]{4,10}$/.test(w.pincode)) e["pincode"] = "Enter a valid pincode";
  return e;
}

export function validateBank(d: BankData): Errors {
  const e: Errors = {};
  if (!d.accountHolderName.trim()) e["accountHolderName"] = "Account holder name is required";
  if (!d.accountNumber.trim()) e["accountNumber"] = "Account number is required";
  else if (!/^[0-9]{6,18}$/.test(d.accountNumber)) e["accountNumber"] = "Enter a valid account number";
  if (!d.ifsc.trim()) e["ifsc"] = "IFSC code is required";
  else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(d.ifsc.toUpperCase())) e["ifsc"] = "Format: HDFC0001234";
  if (!d.bankName.trim()) e["bankName"] = "Bank name is required";
  if (!d.branch.trim()) e["branch"] = "Branch is required";
  return e;
}
