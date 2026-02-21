import React, { useState } from 'react';

const IdentityVerification = ({ onNext }) => {
  const [form, setForm] = useState({
    idType: '',
    idNumber: '',
    idDocument: null,
  });

  const isValid = form.idType && form.idNumber && form.idDocument;

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Identity Verification</h2>
      <div className="mb-4">
        <label className="block mb-1">ID Type*</label>
        <input name="idType" onChange={handleChange} value={form.idType} className="w-full border px-3 py-2 rounded" placeholder="e.g., Driver's License" />
      </div>
      <div className="mb-4">
        <label className="block mb-1">ID Number*</label>
        <input name="idNumber" onChange={handleChange} value={form.idNumber} className="w-full border px-3 py-2 rounded" placeholder="Enter your ID number" />
      </div>
      <div className="mb-6">
        <label className="block mb-1">Upload ID Document*</label>
        <input type="file" name="idDocument" onChange={handleChange} className="w-full" />
      </div>
      <button
        onClick={() => onNext({ identityDetails: form })}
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

export default IdentityVerification;