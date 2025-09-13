'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Search, LogOut, Moon, Sun, Menu, X } from 'lucide-react';
import { Profile } from '@/types/cv';

interface NavbarProps {
  profile: Profile;
  onLogout: () => void;
  onThemeToggle: () => void;
  isDark: boolean;
}

export default function Navbar({ profile, onLogout, onThemeToggle, isDark }: NavbarProps) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <nav className="bg-black bg-opacity-90 backdrop-blur-sm fixed top-0 left-0 right-0 z-40 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="text-2xl font-bold text-red-600">
              Satvik
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">
                <Search className="w-5 h-5" />
              </button>
              <a href="#about" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">
                About
              </a>
              <a href="#contact" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">
                Contact
              </a>
            </div>
          </div>

          {/* Profile Menu */}
          <div className="hidden md:block relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-2 text-gray-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-red-500 rounded-md p-2 transition-colors duration-300"
            >
              <Image
                src={profile.avatar}
                alt={profile.name}
                width={32}
                height={32}
                className="rounded-md"
              />
              <span className="text-sm font-medium">{profile.name}</span>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-900 rounded-md shadow-lg py-1 z-50 border border-gray-700">
                <button
                  onClick={onThemeToggle}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors duration-300"
                >
                  {isDark ? <Sun className="w-4 h-4 mr-3" /> : <Moon className="w-4 h-4 mr-3" />}
                  {isDark ? 'Light Mode' : 'Dark Mode'}
                </button>
                <button
                  onClick={onLogout}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors duration-300"
                >
                  <LogOut className="w-4 h-4 mr-3" />
                  Sign Out
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="text-gray-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-red-500 rounded-md p-2"
            >
              {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {showMobileMenu && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-900 rounded-lg mt-2">
              <button className="flex items-center w-full text-gray-300 hover:text-white px-3 py-2 rounded-md text-base font-medium">
                <Search className="w-5 h-5 mr-3" />
                Search
              </button>
              <a href="#about" className="block text-gray-300 hover:text-white px-3 py-2 rounded-md text-base font-medium">
                About
              </a>
              <a href="#contact" className="block text-gray-300 hover:text-white px-3 py-2 rounded-md text-base font-medium">
                Contact
              </a>
              <button
                onClick={onThemeToggle}
                className="flex items-center w-full text-gray-300 hover:text-white px-3 py-2 rounded-md text-base font-medium"
              >
                {isDark ? <Sun className="w-5 h-5 mr-3" /> : <Moon className="w-5 h-5 mr-3" />}
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </button>
              <button
                onClick={onLogout}
                className="flex items-center w-full text-gray-300 hover:text-white px-3 py-2 rounded-md text-base font-medium"
              >
                <LogOut className="w-5 h-5 mr-3" />
                Sign Out
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}