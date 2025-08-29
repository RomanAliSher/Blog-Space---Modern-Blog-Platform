import React, { useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

function Input({
    label,
    type = "text",
    className = "",
    error,
    helperText,
    leftIcon,
    rightIcon,
    showPasswordToggle = false,
    ...props
}, ref) {
    const id = useId()
    const [showPassword, setShowPassword] = useState(false)
    const [isFocused, setIsFocused] = useState(false)

    const inputType = showPasswordToggle && showPassword ? "text" : type

    return (
        <div className='w-full'>
            {label && (
                <label 
                    className='inline-block mb-2 text-sm font-medium text-gray-700' 
                    htmlFor={id}
                >
                    {label}
                </label>
            )}
            
            <div className="relative">
                {/* Left Icon */}
                {leftIcon && (
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        {leftIcon}
                    </div>
                )}
                
                {/* Input Field */}
                <input
                    type={inputType}
                    className={`
                        w-full rounded-xl border transition-all duration-200 focus-ring
                        ${leftIcon ? 'pl-10' : 'pl-4'} 
                        ${(rightIcon || showPasswordToggle) ? 'pr-12' : 'pr-4'} 
                        py-3 text-gray-900 placeholder-gray-500
                        ${error 
                            ? 'border-red-300 focus:border-red-500 focus:ring-red-500 bg-red-50' 
                            : isFocused 
                                ? 'border-indigo-500 bg-white shadow-md' 
                                : 'border-gray-300 bg-white hover:border-gray-400'
                        }
                        ${className}
                    `}
                    ref={ref}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    {...props}
                    id={id}
                />
                
                {/* Right Icon or Password Toggle */}
                {(rightIcon || showPasswordToggle) && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                        {showPasswordToggle ? (
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                                tabIndex={-1}
                            >
                                {showPassword ? (
                                    <EyeOff className="h-5 w-5" />
                                ) : (
                                    <Eye className="h-5 w-5" />
                                )}
                            </button>
                        ) : rightIcon}
                    </div>
                )}
            </div>
            
            {/* Error Message */}
            {error && (
                <p className="mt-1 text-sm text-red-600 animate-slideInUp">
                    {error}
                </p>
            )}
            
            {/* Helper Text */}
            {helperText && !error && (
                <p className="mt-1 text-sm text-gray-500">
                    {helperText}
                </p>
            )}
        </div>
    )
}

export default React.forwardRef(Input)