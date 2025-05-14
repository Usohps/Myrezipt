// 4. In your KYC form component (e.g. KYCForm.jsx)
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  updateFormData,
  nextStep,
//   previousStep,
  goToStep,
  markCompleted,
} from '../../../../stores/modules/kycSlice';

import BasicInformation from '../../../../components/dashboard/kyc/BasicInfo';
import IdentityVerification from '../../../../components/dashboard/kyc/IdentityVerification';
import BusinessDetails from '../../../../components/dashboard/kyc/BussinessDetails';
import ReviewSubmit from '../../../../components/dashboard/kyc/ReviewAcceptTerms';


const StepSidebar = ({ currentStep, setStep }) => {
  const steps = [
    'Basic Information',
    'Identity Verification',
    'Business Details',
    'Review & Submit',
  ];

  return (
    <div className="w-full sm:w-1/4 border-r p-4">
      <ul className="space-y-4">
        {steps.map((label, index) => (
          <li
            key={label}
            className={`cursor-pointer flex items-center gap-2 ${
              currentStep === index ? 'text-blue-600 font-bold' : 'text-gray-600'
            }`}
            onClick={() => setStep(index)}
          >
            <span className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center">
              {currentStep > index ? '✓' : index + 1}
            </span>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
};

const KYCForm = () => {
  const dispatch = useDispatch();
  const { step, formData } = useSelector((state) => state.kyc);

  const handleNext = (localStepData) => {
    dispatch(updateFormData(localStepData));
    dispatch(nextStep());
  };

  const handleSubmit = () => {
    fetch('/api/kyc', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then(() => dispatch(markCompleted()));
  };

  const handleSetStep = (index) => {
    dispatch(goToStep(index));
  };

  const renderStepComponent = () => {
    switch (step) {
      case 0:
        return <BasicInformation onNext={handleNext} />;
      case 1:
        return <IdentityVerification onNext={handleNext} />;
      case 2:
        return <BusinessDetails onNext={handleNext} />;
      case 3:
        return <ReviewSubmit onSubmit={handleSubmit} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col sm:flex-row min-h-screen">
      <StepSidebar currentStep={step} setStep={handleSetStep} />
      <div className="flex-1 p-6 overflow-y-auto">
        {renderStepComponent()}
      </div>
    </div>
  );
};

export default KYCForm;