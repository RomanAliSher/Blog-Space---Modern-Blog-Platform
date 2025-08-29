import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import LoadingScreen from './LoadingScreen'
import toast from 'react-hot-toast'

export default function Protected({ children, authentication = true }) {
    const navigate = useNavigate()
    const [loader, setLoader] = useState(true)
    const authStatus = useSelector(state => state.auth.status)

    useEffect(() => {
        const checkAuth = () => {
            try {
                // If authentication is required but user is not authenticated
                if (authentication && authStatus !== authentication) {
                    toast.error('Please log in to access this page');
                    navigate("/login");
                } 
                // If authentication is not required but user is authenticated (e.g., login/signup pages)
                else if (!authentication && authStatus !== authentication) {
                    navigate("/");
                }
                
                setLoader(false);
            } catch (error) {
                console.error('Auth check error:', error);
                toast.error('Authentication error. Please try again.');
                setLoader(false);
            }
        }

        // Small delay to prevent flash
        const timer = setTimeout(checkAuth, 100);
        
        return () => clearTimeout(timer);
    }, [authStatus, navigate, authentication])

    return loader ? (
        <LoadingScreen 
            message="Checking Authentication" 
            submessage="Verifying your access permissions..."
        />
    ) : (
        <>{children}</>
    )
}