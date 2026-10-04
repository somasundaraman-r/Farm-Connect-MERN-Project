import React from 'react';
import imageError from '../assets/alert.png';

function ErrorPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-6">
      <h1 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
        Oops! Something Went Wrong!
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        Please try again later.
      </p>
      <img
        src={imageError}
        alt="Error"
        className="w-64 h-auto md:w-80"
      />
    </div>
  );
}

export default ErrorPage;