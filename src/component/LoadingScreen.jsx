import React from 'react'
import Logo from './Logo'

function LoadingScreen({ message = "Loading...", submessage = "Please wait while we prepare everything for you" }) {
  return (
    <div className="flex h-screen justify-center items-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse-slow" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 flex flex-col items-center space-y-6 animate-scaleIn">
        {/* Logo with animated ring */}
        <div className="relative">
          <div className="w-20 h-20 bg-gradient-modern rounded-2xl flex items-center justify-center shadow-lg mb-4 animate-float">
            <Logo width="40" className="text-white" />
          </div>
          
          {/* Animated rings */}
          <div className="absolute inset-0 w-20 h-20 border-4 border-indigo-200 rounded-2xl animate-spin"></div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-indigo-600 rounded-2xl animate-spin border-t-transparent" style={{animationDuration: '1.5s'}}></div>
        </div>
        
        {/* Text content */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-gray-800">{message}</h2>
          <p className="text-gray-600 max-w-md">{submessage}</p>
        </div>

        {/* Progress dots */}
        <div className="flex space-x-2">
          <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
          <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen