import {useProfile} from "../context/ProfileContext";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HeartPulse,
  UserRound,
  MapPin,
  Flower2,
  Activity,
  Bell,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Check,
  AlertCircle,
  ShieldCheck,
  LayoutDashboard,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import PersonalInfo from "../components/health-profile/PersonalInfo";
import LocationInfo from "../components/health-profile/LocationInfo";
import MedicalConditions from "../components/health-profile/MedicalConditions";
import Allergies from "../components/health-profile/Allergies";
import Lifestyle from "../components/health-profile/Lifestyle";
import AlertPreferences from "../components/health-profile/AlertPreferences";

const steps = [
  {
    title: "Personal Information",
    shortTitle: "Personal",
    icon: UserRound,
    component: PersonalInfo,
  },
  {
    title: "Location Information",
    shortTitle: "Location",
    icon: MapPin,
    component: LocationInfo,
  },
  {
    title: "Medical Conditions",
    shortTitle: "Medical",
    icon: HeartPulse,
    component: MedicalConditions,
  },
  {
    title: "Allergies",
    shortTitle: "Allergies",
    icon: Flower2,
    component: Allergies,
  },
  {
    title: "Lifestyle Information",
    shortTitle: "Lifestyle",
    icon: Activity,
    component: Lifestyle,
  },
  {
    title: "Alert Preferences",
    shortTitle: "Alerts",
    icon: Bell,
    component: AlertPreferences,
  },
];

function HealthProfileForm() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const {profile,save,loading:profileLoading,error:profileError}=useProfile();
  const [saving,setSaving]=useState(false);

  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);

  const [formData, setFormData] = useState({
    // Personal Information
    fullName: currentUser?.displayName || "",
    ageGroup: "",
    gender: "",

    // Location Information
    city: "",
    state: "",
    country: "",
    recentlyRelocated: "",
    previousCity: "",
    previousClimate: "",

    // Medical Conditions
    medicalConditions: [],
    otherMedicalCondition: "",

    // Allergies
    allergies: [],
    otherAllergy: "",

    // Lifestyle Information
    occupation: "",
    outdoorExposure: "",
    activityLevel: "",
    exerciseEnvironment: "",
    waterIntake: "",
    smokeExposure: "",

    // Alert Preferences
    alertTypes: [],
    notificationFrequency: "",
    deliveryMethods: [],
    ...profile,
  });

  // Update individual form fields
  const updateFormData = (field, value) => {
    setFormData((previousData) => ({
      ...previousData,
      [field]: value,
    }));

    setError("");
  };

  // Validate each step
  const validateStep = (step) => {
    switch (step) {
      case 0:
        if (!formData.fullName.trim()) {
          return "Please enter your full name.";
        }

        if (!formData.ageGroup) {
          return "Please select your age group.";
        }

        return "";

      case 1:
        if (!formData.city.trim()) {
          return "Please enter your current city.";
        }

        if (!formData.country.trim()) {
          return "Please enter your country.";
        }

        return "";

      case 5:
        if (formData.alertTypes.length > 0) {
          if (!formData.notificationFrequency) {
            return "Please select a notification frequency.";
          }

          if (formData.deliveryMethods.length === 0) {
            return "Please select at least one notification method.";
          }
        }

        return "";

      default:
        return "";
    }
  };

  // Move to the next step
  const handleNext = () => {
    const validationError = validateStep(currentStep);

    if (validationError) {
      setError(validationError);
      return;
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep((previous) => previous + 1);
      setError("");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  // Move to the previous step
  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((previous) => previous - 1);
      setError("");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  // Navigate to a previously visited step
  const handleStepClick = (index) => {
    if (index < currentStep) {
      setCurrentStep(index);
      setError("");
    }
  };

  // Complete the profile
  const handleSubmit = async () => {
    for (let index = 0; index < steps.length; index++) {
      const validationError = validateStep(index);

      if (validationError) {
        setCurrentStep(index);
        setError(validationError);
        return;
      }
    }

    // Temporary frontend completion.
    // Secure database storage will be added later.

    setSaving(true);
    try { await save(formData); } catch(e) { setError(e.message); return; } finally {setSaving(false);}
    setCompleted(true);
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if(profileLoading) return <p className="p-8">Loading profile…</p>;
  const progress =
    ((currentStep + 1) / steps.length) * 100;

  const CurrentComponent =
    steps[currentStep].component;

  // Profile Completion Screen
  if (completed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-6">
        <div className="w-full max-w-lg rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-xl sm:p-10">

          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle
              size={52}
              className="text-emerald-600"
            />
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Health Profile Completed!
          </h1>

          <p className="mt-4 leading-relaxed text-gray-500">
            Great job, {formData.fullName.trim().split(/\s+/)[0]}!
            You have completed your health profile form.
          </p>

          <div className="my-6 rounded-2xl bg-emerald-50 p-5 text-left">
            <h2 className="mb-4 font-semibold text-emerald-800">
              Profile Summary
            </h2>

            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex justify-between gap-4">
                <span>Full Name</span>
                <span className="text-right font-medium">
                  {formData.fullName}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Location</span>
                <span className="text-right font-medium">
                  {formData.city}, {formData.country}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Profile Sections</span>
                <span className="font-medium text-emerald-600">
                  6 / 6 Completed
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Alert Preferences</span>
                <span className="font-medium">
                  {formData.alertTypes.length} Selected
                </span>
              </div>
            </div>
          </div>

          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-left text-sm text-amber-800">
            Your profile has been saved. Use sample health information only.
          </div>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 font-semibold text-white transition hover:bg-emerald-700"
          >
            <LayoutDashboard size={20} />
            Go to Dashboard
          </button>

          <button
            type="button"
            onClick={() => {
              setCompleted(false);
              setCurrentStep(0);
            }}
            className="mt-4 text-sm font-medium text-emerald-600 hover:text-emerald-700"
          >
            Review Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">

      {/* Header */}
      <header className="border-b border-emerald-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">

          <Link
            to="/"
            className="flex items-center gap-3"
          >
            <div className="rounded-xl bg-emerald-600 p-2.5">
              <HeartPulse
                size={25}
                className="text-white"
              />
            </div>

            <span className="text-xl font-bold text-gray-900">
              Airsense{" "}
              <span className="text-emerald-600">
                Health
              </span>
            </span>
          </Link>

          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-emerald-600"
          >
            <ArrowLeft size={17} />
            <span className="hidden sm:inline">
              Back to Dashboard
            </span>
            <span className="sm:hidden">
              Dashboard
            </span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">

        {/* Page Heading */}
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700">
            <ShieldCheck size={17} />
            Personalized Health Setup
          </div>

          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Complete Your Health Profile
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-gray-500">
            Help us understand your environment and
            lifestyle to personalize your climate
            health insights.
          </p>
        </div>

        {/* Development Notice */}
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Prototype: use dummy health information only. Saving requires the local backend and database service.
        </div>

        {/* Progress Card */}
        <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">
              Step {currentStep + 1} of {steps.length}
            </span>

            <span className="text-sm font-semibold text-emerald-600">
              {Math.round(progress)}%
            </span>
          </div>

          {/* Progress Bar */}
          <div
            role="progressbar"
            aria-label="Profile form progress"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mb-7 h-2.5 overflow-hidden rounded-full bg-gray-100"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Step Indicators */}
          <div className="grid grid-cols-6 gap-2">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index < currentStep;
              const isCurrent = index === currentStep;

              return (
                <button
                  key={step.title}
                  type="button"
                  disabled={index >= currentStep}
                  aria-current={isCurrent ? "step" : undefined}
                  aria-label={step.title}
                  onClick={() => handleStepClick(index)}
                  className="flex flex-col items-center gap-2"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full transition sm:h-12 sm:w-12 ${
                      isCompleted
                        ? "bg-emerald-100 text-emerald-600"
                        : isCurrent
                        ? "bg-emerald-600 text-white shadow-md"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {isCompleted ? (
                      <Check size={21} />
                    ) : (
                      <Icon size={20} />
                    )}
                  </div>

                  <span
                    className={`hidden text-center text-xs font-medium sm:block ${
                      isCurrent
                        ? "text-emerald-600"
                        : isCompleted
                        ? "text-gray-700"
                        : "text-gray-400"
                    }`}
                  >
                    {step.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Form Card */}
        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-lg sm:p-10">

          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();

              if (currentStep === steps.length - 1) {
                handleSubmit();
              } else {
                handleNext();
              }
            }}
          >
            {/* Render Current Component */}
            <CurrentComponent
              formData={formData}
              updateFormData={updateFormData}
            />

            {/* Validation Error */}
            {error && (
              <div
                role="alert"
                className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                <AlertCircle
                  size={20}
                  className="shrink-0"
                />

                <span>{error}</span>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-gray-100 pt-6">

              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft size={18} />
                Previous
              </button>

              <button
                type="submit"
                disabled={saving || profileLoading}
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                {currentStep === steps.length - 1 ? (
                  <>
                    Complete Profile
                    <CheckCircle size={19} />
                  </>
                ) : (
                  <>
                    Next Step
                    <ArrowRight size={19} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Privacy Footer */}
        <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-gray-500">
          <ShieldCheck
            size={17}
            className="shrink-0 text-emerald-600"
          />

          Your health information is optional.
          Use sample information during development.
        </div>
      </main>
    </div>
  );
}

export default function HealthProfile(){const {loading,profile,error}=useProfile(); if(loading)return <p className="p-8">Loading profile…</p>; return <><p className="text-center text-sm text-red-600">{error}</p><HealthProfileForm /></>;}
