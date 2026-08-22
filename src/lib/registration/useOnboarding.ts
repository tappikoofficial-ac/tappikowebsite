import { useCallback, useEffect, useMemo, useState } from "react";
import type {
  AddressData,
  BankData,
  CompanyData,
  OnboardingState,
  TaxData,
  Warehouse,
} from "./types";
import { STEPS } from "./types";

const STORAGE_KEY = "tappiko-vendor-onboarding";

export const emptyCompany: CompanyData = {
  companyName: "",
  legalBusinessName: "",
  tradeName: "",
  businessType: "",
  primaryPhone: "",
  altPhones: [],
  businessEmail: "",
  website: "",
  logoName: "",
  primaryContact: { id: "primary", name: "", designation: "", phone: "", email: "" },
  additionalContacts: [],
};

export const emptyAddress: AddressData = {
  address: "",
  city: "",
  state: "",
  zip: "",
  country: "India",
  latitude: "19.0760",
  longitude: "72.8777",
  billingSameAsRegistered: true,
  billing: { address: "", city: "", state: "", zip: "", country: "India" },
};

export const emptyTax: TaxData = {
  gstRegistered: true,
  gstNumber: "",
  panNumber: "",
  legalBusinessName: "",
  tradeName: "",
  documents: [],
};

export const emptyBank: BankData = {
  accountHolderName: "",
  accountNumber: "",
  ifsc: "",
  bankName: "",
  branch: "",
  paymentMethod: "Bank Transfer (NEFT / RTGS)",
  currency: "INR",
  creditDays: "30",
  minOrderValue: "",
  taxInclusivePricing: false,
  verification: "PENDING",
};

const initialState: OnboardingState = {
  currentStep: 1,
  completedSteps: [],
  companyData: emptyCompany,
  addressData: emptyAddress,
  taxData: emptyTax,
  warehouses: [],
  bankData: emptyBank,
  phase: "FORM",
  status: "NOT_STARTED",
};

export function useOnboarding() {
  const [state, setState] = useState<OnboardingState>(initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setState({ ...initialState, ...(JSON.parse(raw) as OnboardingState) });
    } catch {
      /* ignore corrupt local state */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable */
    }
  }, [state, hydrated]);

  const patch = useCallback((next: Partial<OnboardingState>) => {
    setState((prev) => ({ ...prev, ...next }));
  }, []);

  const setCompanyData = useCallback(
    (updater: (prev: CompanyData) => CompanyData) =>
      setState((p) => ({ ...p, companyData: updater(p.companyData), status: "IN_PROGRESS" })),
    [],
  );
  const setAddressData = useCallback(
    (updater: (prev: AddressData) => AddressData) =>
      setState((p) => ({ ...p, addressData: updater(p.addressData), status: "IN_PROGRESS" })),
    [],
  );
  const setTaxData = useCallback(
    (updater: (prev: TaxData) => TaxData) =>
      setState((p) => ({ ...p, taxData: updater(p.taxData), status: "IN_PROGRESS" })),
    [],
  );
  const setBankData = useCallback(
    (updater: (prev: BankData) => BankData) =>
      setState((p) => ({ ...p, bankData: updater(p.bankData), status: "IN_PROGRESS" })),
    [],
  );
  const setWarehouses = useCallback(
    (updater: (prev: Warehouse[]) => Warehouse[]) =>
      setState((p) => ({ ...p, warehouses: updater(p.warehouses), status: "IN_PROGRESS" })),
    [],
  );

  const goToStep = useCallback((step: number) => {
    setState((p) => ({ ...p, currentStep: step, phase: "FORM" }));
    if (typeof window !== "undefined") {
      document.getElementById("onboarding")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const completeStep = useCallback((step: number) => {
    setState((p) => {
      const completedSteps = p.completedSteps.includes(step)
        ? p.completedSteps
        : [...p.completedSteps, step].sort((a, b) => a - b);
      const isLast = step === STEPS.length;
      return {
        ...p,
        completedSteps,
        status: "IN_PROGRESS",
        phase: isLast ? "REVIEW" : "FORM",
        currentStep: isLast ? step : step + 1,
      };
    });
    if (typeof window !== "undefined") {
      document.getElementById("onboarding")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const back = useCallback(() => {
    setState((p) =>
      p.phase === "REVIEW"
        ? { ...p, phase: "FORM", currentStep: STEPS.length }
        : { ...p, currentStep: Math.max(1, p.currentStep - 1) },
    );
  }, []);

  const submit = useCallback(() => {
    setState((p) => ({ ...p, phase: "SUBMITTED", status: "UNDER_REVIEW" }));
  }, []);

  const reset = useCallback(() => setState(initialState), []);

  const progress = useMemo(
    () => Math.round((state.completedSteps.length / STEPS.length) * 100),
    [state.completedSteps.length],
  );

  return {
    state,
    hydrated,
    progress,
    patch,
    setCompanyData,
    setAddressData,
    setTaxData,
    setBankData,
    setWarehouses,
    goToStep,
    completeStep,
    back,
    submit,
    reset,
  };
}

export type OnboardingApi = ReturnType<typeof useOnboarding>;
