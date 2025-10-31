import React, { useState } from 'react'
import ProgressIndicator from './ProgressIndicator'
import Step1PersonalInfo from './Step1PersonalInfo'
import Step2AccountDetails from './Step2AccountDetails'
import Step3Review from './Step3Review'
import SuccessScreen from './SuccessScreen'

const SignupForm = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1: Personal Information
    fullName: '',
    email: '',
    phone: '',
    // Step 2: Account Details
    username: '',
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateStep1 = () => {
    const newErrors = {}
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep2 = () => {
    const newErrors = {}
    
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required'
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters'
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2)
    } else if (currentStep === 2 && validateStep2()) {
      setCurrentStep(3)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleEdit = (step) => {
    setCurrentStep(step)
  }

  const handleSubmit = () => {
    setIsSubmitted(true)
  }

  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  if (isSubmitted) {
    return <SuccessScreen />
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 animate-fade-in">
      <ProgressIndicator currentStep={currentStep} />
      
      <div className="mt-8">
        {currentStep === 1 && (
          <Step1PersonalInfo
            formData={formData}
            errors={errors}
            updateFormData={updateFormData}
          />
        )}
        
        {currentStep === 2 && (
          <Step2AccountDetails
            formData={formData}
            errors={errors}
            updateFormData={updateFormData}
          />
        )}
        
        {currentStep === 3 && (
          <Step3Review
            formData={formData}
            onEdit={handleEdit}
          />
        )}
      </div>
      
      <div className="flex justify-between mt-8">
        {currentStep > 1 && (
          <button
            onClick={handleBack}
            className="px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors duration-200 font-medium"
          >
            ← Back
          </button>
        )}
        
        <div className="ml-auto">
          {currentStep < 3 ? (
            <button
              onClick={handleNext}
              className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Complete Signup
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default SignupForm
