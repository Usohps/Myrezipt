// 2. kycSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  step: 0,
  formData: {
    fullName: '',
    phoneNumber: '',
    emailAddress: '',
    profileImage: null,
    identityDetails: {},
    businessDetails: {},
  },
  completed: false,
};
// deep merge function to merge nested objects properly.
// if you update only part of a nested object, earlier values get lost (since they're not deeply merged).
const deepMerge = (target, source) => {
  const output = { ...target };
  for (const key in source) {
    if (
      source[key] &&
      typeof source[key] === 'object' &&
      !Array.isArray(source[key])
    ) {
      output[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      output[key] = source[key];
    }
  }
  return output;
};

const kycSlice = createSlice({
  name: 'kyc',
  initialState,
  reducers: {
    updateFormData: (state, action) => {
      state.formData = deepMerge(state.formData, action.payload);
    },
    nextStep: (state) => {
      if (state.step < 3) state.step += 1;
    },
    previousStep: (state) => {
      if (state.step > 0) state.step -= 1;
    },
    goToStep: (state, action) => {
      state.step = action.payload;
    },
    markCompleted: (state) => {
      state.completed = true;
    },
    resetKyc: () => initialState,
  },
});

export const {
  updateFormData,
  nextStep,
  previousStep,
  goToStep,
  markCompleted,
  resetKyc,
} = kycSlice.actions;

export default kycSlice.reducer;
