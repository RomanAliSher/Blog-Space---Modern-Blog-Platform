import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import auth from '../appwrite/auth'
import { login } from '../store/authSlice'
import { useDispatch } from 'react-redux'
import { Button, Input, Logo } from './index'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Loader2, Eye, EyeOff, Mail, Lock, User, ArrowRight, CheckCircle } from 'lucide-react'

function SignUp() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const password = watch('password');

    const create = async (data) => {
        setIsLoading(true);
        setError(null);

        try {
            // Show progress toast
            toast.loading('Creating your account...', { id: 'signup' });

            const account = await auth.signUp(data);

            if (account) {
                toast.loading('Setting up your session...', { id: 'signup' });
                
                const session = await auth.login({
                    email: data.email,
                    password: data.password,
                });

                if (session) {
                    const user = await auth.getCurrentUser();

                    if (user) {
                        dispatch(login({ userData: user }));
                        toast.success('🎉 Account created successfully! Welcome to BlogSpace!', { id: 'signup' });
                        navigate("/");
                    }
                }
            }
        } catch (error) {
            console.log('Signup error:', error);
            
            let errorMessage = 'Failed to create account. Please try again.';
            
            if (error?.message) {
                errorMessage = error.message;
            } else if (error?.response?.message) {
                errorMessage = error.response.message;
            }

            // Handle specific signup errors
            if (errorMessage.includes('already exists')) {
                errorMessage = 'An account with this email already exists. Please try logging in instead.';
            } else if (errorMessage.includes('password')) {
                errorMessage = 'Password must be at least 8 characters long.';
            }

            setError(errorMessage);
            toast.error(errorMessage, { id: 'signup' });
        } finally {
            setIsLoading(false);
        }
    };

    const passwordStrength = (password) => {
        if (!password) return { strength: 0, text: '', color: '' };
        
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^a-zA-Z\d]/.test(password)) strength++;

        const levels = [
            { strength: 0, text: '', color: '' },
            { strength: 1, text: 'Very Weak', color: 'text-red-500' },
            { strength: 2, text: 'Weak', color: 'text-orange-500' },
            { strength: 3, text: 'Fair', color: 'text-yellow-500' },
            { strength: 4, text: 'Good', color: 'text-blue-500' },
            { strength: 5, text: 'Strong', color: 'text-green-500' },
        ];

        return levels[strength] || levels[0];
    };

    const currentPasswordStrength = passwordStrength(password);

    return (
        <div className='min-h-screen flex items-center justify-center p-4 animate-fadeIn'>
            <div className="w-full max-w-md relative">
                {/* Background decoration */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 rounded-3xl blur-xl opacity-20 animate-pulse-slow"></div>
                
                {/* Main card */}
                <div className="relative glass backdrop-blur-xl rounded-3xl p-8 shadow-modern-xl border border-white/20">
                    {/* Logo section */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-modern rounded-2xl shadow-lg mb-4 animate-scaleIn">
                            <Logo width="32" className="text-white" />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-800 mb-2">Join BlogSpace</h1>
                        <p className="text-gray-600">Create your account and start sharing your stories</p>
                    </div>

                    {/* Error message */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl animate-slideInUp">
                            <p className="text-red-600 text-sm text-center">{error}</p>
                        </div>
                    )}

                    {/* Signup form */}
                    <form onSubmit={handleSubmit(create)} className="space-y-6">
                        {/* Full Name field */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <User className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 focus-ring"
                                {...register("name", {
                                    required: "Full name is required",
                                    minLength: {
                                        value: 2,
                                        message: "Name must be at least 2 characters"
                                    }
                                })}
                            />
                            {errors.name && (
                                <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                            )}
                        </div>

                        {/* Email field */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 focus-ring"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
                                        message: "Email address must be a valid address"
                                    }
                                })}
                            />
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Password field */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Create a strong password"
                                className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 focus-ring"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 8,
                                        message: "Password must be at least 8 characters"
                                    }
                                })}
                            />
                            <button
                                type="button"
                                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? (
                                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                ) : (
                                    <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                )}
                            </button>
                            
                            {/* Password strength indicator */}
                            {password && (
                                <div className="mt-2">
                                    <div className="flex justify-between items-center text-xs">
                                        <span className={currentPasswordStrength.color}>
                                            {currentPasswordStrength.text}
                                        </span>
                                        <span className="text-gray-500">{password.length}/8+ chars</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
                                        <div 
                                            className={`h-1 rounded-full transition-all duration-300 ${
                                                currentPasswordStrength.strength <= 2 ? 'bg-red-500' :
                                                currentPasswordStrength.strength <= 3 ? 'bg-yellow-500' :
                                                currentPasswordStrength.strength <= 4 ? 'bg-blue-500' : 'bg-green-500'
                                            }`}
                                            style={{ width: `${(currentPasswordStrength.strength / 5) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                            )}
                            
                            {errors.password && (
                                <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
                            )}
                        </div>

                        {/* Confirm Password field */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <CheckCircle className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="Confirm your password"
                                className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 focus-ring"
                                {...register("confirmPassword", {
                                    required: "Please confirm your password",
                                    validate: value => value === password || "Passwords do not match"
                                })}
                            />
                            <button
                                type="button"
                                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                                {showConfirmPassword ? (
                                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                ) : (
                                    <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                )}
                            </button>
                            {errors.confirmPassword && (
                                <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>
                            )}
                        </div>

                        {/* Sign up button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-medium rounded-xl transition-all duration-200 btn-hover focus-ring disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    <span>Creating Account...</span>
                                </>
                            ) : (
                                <>
                                    <span>Create Account</span>
                                    <ArrowRight className="h-5 w-5" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Sign in link */}
                    <div className="mt-8 text-center">
                        <p className="text-gray-600">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors duration-200"
                            >
                                Sign in here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SignUp;