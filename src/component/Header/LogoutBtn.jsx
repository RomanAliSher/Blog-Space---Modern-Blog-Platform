import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { logout } from '../../store/authSlice'
import auth from '../../appwrite/auth'
import { LogOut, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'

function LogoutBtn() {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const logoutHandler = async () => {
    setIsLoading(true);
    try {
      await auth.logout();
      dispatch(logout());
      toast.success('🎉 Logged out successfully!');
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error('Failed to logout. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      className='flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-200 btn-hover focus-ring disabled:opacity-50 disabled:cursor-not-allowed shadow-md'
      onClick={logoutHandler}
      disabled={isLoading}
    >
      {isLoading ? (
        <>
          <Loader2 className='w-4 h-4 animate-spin' />
          <span className='font-medium'>Logging out...</span>
        </>
      ) : (
        <>
          <LogOut className='w-4 h-4' />
          <span className='font-medium'>Logout</span>
        </>
      )}
    </button>
  );
}

export default LogoutBtn;