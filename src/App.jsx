import React, { useState } from 'react'
import SignupForm from './components/SignupForm'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome!</h1>
          <p className="text-gray-600">Create your account in just 3 simple steps</p>
        </div>
        <SignupForm />
      </div>
    </div>
  )
}

export default App
