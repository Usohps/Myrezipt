import React, { useState } from 'react';

const BusinessDetails = ({ onNext }) => {
  const [form, setForm] = useState({
    businessName: '',
    businessAddress: '',
    registrationNumber: '',
  });

  const isValid = form.businessName && form.businessAddress && form.registrationNumber;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Business Details</h2>
      <div className="mb-4">
        <label className="block mb-1">Business Name*</label>
        <input name="businessName" onChange={handleChange} value={form.businessName} className="w-full border px-3 py-2 rounded" placeholder="Enter registered business name" />
      </div>
      <div className="mb-4">
        <label className="block mb-1">Business Address*</label>
        <input name="businessAddress" onChange={handleChange} value={form.businessAddress} className="w-full border px-3 py-2 rounded" placeholder="Enter address" />
      </div>
      <div className="mb-6">
        <label className="block mb-1">Registration Number*</label>
        <input name="registrationNumber" onChange={handleChange} value={form.registrationNumber} className="w-full border px-3 py-2 rounded" placeholder="Enter registration number" />
      </div>
      <button
        onClick={() => onNext({ businessDetails: form })}
        disabled={!isValid}
        className={`px-6 py-2 rounded text-white ${
          isValid ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'
        }`}
      >
        Proceed
      </button>
    </div>
  );
};

export default BusinessDetails;