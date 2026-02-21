import React from 'react';
import { useSelector } from 'react-redux';

const ReviewSubmit = ({ onSubmit }) => {
  const { formData } = useSelector((state) => state.kyc);

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Review & Submit</h2>
      <pre className="bg-gray-100 p-4 rounded mb-4 overflow-x-auto text-sm">{JSON.stringify(formData, null, 2)}</pre>
      <button onClick={onSubmit} className="bg-green-600 text-white px-6 py-2 rounded">
        Submit
      </button>
    </div>
  );
};

export default ReviewSubmit;