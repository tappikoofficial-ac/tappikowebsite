import { useState } from "react";
import { STEPS } from "@/lib/registration/types";
import { useOnboarding } from "@/lib/registration/useOnboarding";
import {
  validateAddress,
  validateBank,
  validateCompany,
  validateTax,
  validateWarehouses,
  type Errors,
} from "@/lib/registration/validation";
import { RegistrationHeader } from "./RegistrationHeader";
import { RegistrationFooter } from "./RegistrationFooter";
import { RegistrationHero } from "./RegistrationHero";
import { OnboardingSidebar } from "./OnboardingSidebar";
import { OnboardingProgress } from "./OnboardingProgress";
import { FormActions } from "./FormActions";
import { BasicInformationStep } from "./steps/BasicInformationStep";
import { BusinessAddressStep } from "./steps/BusinessAddressStep";
import { TaxDetailsStep } from "./steps/TaxDetailsStep";
import { WarehousesStep } from "./steps/WarehousesStep";
import { BankDetailsStep } from "./steps/BankDetailsStep";
import { ReviewStep } from "./steps/ReviewStep";
import { CompletionStep } from "./steps/CompletionStep";

export function RegistrationLayout() {
  const api = useOnboarding();
  const { state, progress } = api;
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);

  const validateCurrent = (): Errors => {
    switch (state.currentStep) {
      case 1:
        return validateCompany(state.companyData);
      case 2:
        return validateAddress(state.addressData);
      case 3:
        return validateTax(state.taxData);
      case 4:
        return validateWarehouses(state.warehouses);
      case 5:
        return validateBank(state.bankData);
      default:
        return {};
    }
  };

  const handleNext = () => {
    const found = validateCurrent();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById("onboarding")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setErrors({});
      api.completeStep(state.currentStep);
    }, 550);
  };

  const goToStep = (step: number) => {
    setErrors({});
    api.goToStep(step);
  };

  const renderStep = () => {
    switch (state.currentStep) {
      case 1:
        return (
          <BasicInformationStep
            data={state.companyData}
            setData={api.setCompanyData}
            errors={errors}
          />
        );
      case 2:
        return (
          <BusinessAddressStep
            data={state.addressData}
            setData={api.setAddressData}
            errors={errors}
          />
        );
      case 3:
        return <TaxDetailsStep data={state.taxData} setData={api.setTaxData} errors={errors} />;
      case 4:
        return (
          <WarehousesStep
            warehouses={state.warehouses}
            setWarehouses={api.setWarehouses}
            errors={errors}
          />
        );
      default:
        return <BankDetailsStep data={state.bankData} setData={api.setBankData} errors={errors} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <RegistrationHeader />
      <main className="flex-1">
        <RegistrationHero />

        <section
          id="onboarding"
          className="relative z-10 mx-auto -mt-10 max-w-[1400px] scroll-mt-24 px-4 pb-20 sm:px-6 lg:-mt-16 lg:px-8"
        >
          <div className="grid gap-6 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-8">
            <OnboardingSidebar
              currentStep={state.currentStep}
              completedSteps={state.completedSteps}
              progress={progress}
              status={state.status}
              phase={state.phase}
              onSelect={goToStep}
            />

            <div className="min-w-0 space-y-6">
              {state.phase === "FORM" ? (
                <OnboardingProgress
                  currentStep={state.currentStep}
                  completedSteps={state.completedSteps}
                  progress={progress}
                  onSelect={goToStep}
                />
              ) : null}

              <div className="rounded-3xl border border-border bg-card p-5 shadow-lift sm:p-8">
                {state.phase === "FORM" ? (
                  <>
                    <div className="mb-8 border-b border-border pb-6">
                      <h2 className="font-display text-2xl font-semibold text-foreground">
                        Create your company account
                      </h2>
                      <p className="mt-1.5 text-sm text-muted-foreground">
                        Complete your business profile to start selling on Tappiko.
                      </p>
                    </div>
                    {renderStep()}
                    <FormActions
                      onBack={api.back}
                      onNext={handleNext}
                      saving={saving}
                      backDisabled={state.currentStep === 1}
                      nextLabel={
                        state.currentStep === STEPS.length ? "Review Application" : "Save & Continue"
                      }
                    />
                  </>
                ) : state.phase === "REVIEW" ? (
                  <ReviewStep
                    state={state}
                    onEdit={goToStep}
                    onBack={api.back}
                    onSubmit={api.submit}
                  />
                ) : (
                  <CompletionStep onReset={api.reset} />
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <RegistrationFooter />
    </div>
  );
}
