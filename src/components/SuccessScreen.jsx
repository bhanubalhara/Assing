import React from 'react'

const SuccessScreen = () => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 text-center animate-fade-in">
      <div className="mb-6">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Signup Successful! 🎉</h2>
        <p className="text-gray-600 text-lg">
          Welcome aboard! Your account has been created successfully.
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">What's Next?</h3>
        <div className="space-y-3 text-left">
          <div className="flex items-center">
            <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-primary-600 text-sm font-semibold">1</span>
            </div>
            <span className="text-gray-700">Check your email for a verification link</span>
          </div>
          <div className="flex items-center">
            <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-primary-600 text-sm font-semibold">2</span>
            </div>
            <span className="text-gray-700">Complete your profile setup</span>
          </div>
          <div className="flex items-center">
            <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-primary-600 text-sm font-semibold">3</span>
            </div>
            <span className="text-gray-700">Start exploring our platform</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors duration-200 shadow-md hover:shadow-lg">
          Go to Dashboard
        </button>
        <button className="px-6 py-3 border border-gray-300 hover:border-gray-400 text-gray-700 rounded-lg font-medium transition-colors duration-200">
          Create Another Account
        </button>
      </div>
    </div>
  )
}

export default SuccessScreen
