"use client";

import Link from "next/link";
import { useState } from "react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { logout } from "@/store/slices/authSlice";

export default function Navbar() {
  const [showAuthMenu, setShowAuthMenu] = useState(false);
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth); // get user from Redux

  const handleLogout = () => {
    dispatch(logout());
    setShowAuthMenu(false);
  };

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white text-gray-800 shadow-md sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <span className="text-gray-700 font-bold text-xl">Selso</span>
        </Link>
      </div>

      {/* Links */}
      <div className="hidden md:flex space-x-6 text-lg font-medium">
        <Link
          href="/"
          className="hover:text-purple-800 transition-colors duration-200"
        >
          Home
        </Link>
        <Link
          href="/about"
          className="hover:text-purple-800 transition-colors duration-200"
        >
          About
        </Link>
        <Link
          href="/templates"
          className="hover:text-purple-800 transition-colors duration-200"
        >
          Templates
        </Link>
      </div>

      {/* Auth Buttons */}
      <div className="relative">
        <button
          onClick={() => setShowAuthMenu(!showAuthMenu)}
          className="bg-purple-600 hover:bg-purple-500 px-5 py-2 rounded-full font-semibold shadow-lg transition-all duration-200 flex items-center space-x-2"
        >
          {user ? (
            <>
              {/* Fancy Avatar */}
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <span className="text-white">{user.username}</span>
            </>
          ) : (
            <span className="text-white">🔐 Login</span>
          )}
        </button>

        {showAuthMenu && (
          <div className="absolute right-0 mt-2 w-44 bg-white text-gray-800 rounded-xl shadow-lg flex flex-col overflow-hidden">
            {user ? (
              <>
                <Link
                  href="/profile"
                  className="px-4 py-2 hover:bg-purple-100 transition-colors duration-200"
                  onClick={() => setShowAuthMenu(false)}
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-left px-4 py-2 hover:bg-purple-100 transition-colors duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="px-4 py-2 hover:bg-purple-100 transition-colors duration-200"
                  onClick={() => setShowAuthMenu(false)}
                >
                  Login
                </Link>
                <Link
                  href="/auth/register"
                  className="px-4 py-2 hover:bg-purple-100 transition-colors duration-200"
                  onClick={() => setShowAuthMenu(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
