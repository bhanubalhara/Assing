import React from 'react'

const Step3Review = ({ formData, onEdit }) => {
  const formatPhoneNumber = (phone) => {
    // Simple phone formatting for display
    const cleaned = phone.replace(/\D/g, '')
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`
    }
    return phone
  }

  const maskPassword = (password) => {
    return '•'.repeat(password.length)
  }

  return (
    <div className="animate-slide-in">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Review Your Information</h2>
      
      <div className="bg-gray-50 rounded-lg p-6 space-y-6">
        <div className="border-b border-gray-200 pb-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Personal Information</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Full Name:</span>
                  <span className="font-medium text-gray-900">{formData.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-medium text-gray-900">{formData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Phone:</span>
                  <span className="font-medium text-gray-900">{formatPhoneNumber(formData.phone)}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => onEdit(1)}
              className="text-primary-600 hover:text-primary-700 font-medium text-sm transition-colors duration-200"
            >
              Edit
            </button>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Account Details</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Username:</span>
                  <span className="font-medium text-gray-900">{formData.username}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Password:</span>
                  <span className="font-medium text-gray-900">{maskPassword(formData.password)}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => onEdit(2)}
              className="text-primary-600 hover:text-primary-700 font-medium text-sm transition-colors duration-200"
            >
              Edit
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <div className="flex items-start">
          <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <div>
            <h4 className="text-sm font-medium text-blue-800">Ready to create your account?</h4>
            <p className="text-sm text-blue-700 mt-1">
              Please review all the information above. You can edit any section by clicking the "Edit" button.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Step3Review
