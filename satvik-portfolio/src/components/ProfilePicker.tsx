'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import { Profile } from '@/types/cv';

interface ProfilePickerProps {
  onProfileSelect: (profile: Profile) => void;
}

const defaultProfiles: Profile[] = [
  {
    id: 'satvik',
    name: 'Satvik',
    avatar: '/avatars/satvik.svg',
    type: 'personal'
  },
  {
    id: 'guest',
    name: 'Guest',
    avatar: '/avatars/guest.svg',
    type: 'guest'
  }
];

export default function ProfilePicker({ onProfileSelect }: ProfilePickerProps) {
  const [profiles, setProfiles] = useState<Profile[]>(defaultProfiles);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProfileName, setNewProfileName] = useState('');

  const handleAddProfile = () => {
    if (newProfileName.trim()) {
      const newProfile: Profile = {
        id: `profile-${Date.now()}`,
        name: newProfileName.trim(),
        avatar: '/avatars/guest.svg', // Default avatar for new profiles
        type: 'guest'
      };
      setProfiles([...profiles, newProfile]);
      setNewProfileName('');
      setShowAddModal(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-4">
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-7xl font-bold text-white mb-16">
          Who&apos;s watching?
        </h1>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {profiles.map((profile) => (
            <button
              key={profile.id}
              onClick={() => onProfileSelect(profile)}
              className="group focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-opacity-50 rounded-lg transition-all duration-300 hover:scale-105"
              aria-label={`Select ${profile.name} profile`}
            >
              <div className="relative">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-lg overflow-hidden bg-gray-800 border-2 border-transparent group-hover:border-red-500 group-focus:border-red-500 transition-colors duration-300">
                  <Image
                    src={profile.avatar}
                    alt={`${profile.name} avatar`}
                    width={160}
                    height={160}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to default avatar if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.src = '/avatars/guest.svg';
                    }}
                  />
                </div>
                <div className="mt-4 text-xl md:text-2xl text-gray-300 group-hover:text-white transition-colors duration-300">
                  {profile.name}
                </div>
              </div>
            </button>
          ))}
          
          {/* Add Profile Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="group focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-opacity-50 rounded-lg transition-all duration-300 hover:scale-105"
            aria-label="Add new profile"
          >
            <div className="relative">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-lg border-2 border-dashed border-gray-600 group-hover:border-red-500 group-focus:border-red-500 transition-colors duration-300 flex items-center justify-center bg-gray-800">
                <Plus className="w-12 h-12 text-gray-400 group-hover:text-red-500 transition-colors duration-300" />
              </div>
              <div className="mt-4 text-xl md:text-2xl text-gray-300 group-hover:text-white transition-colors duration-300">
                Add Profile
              </div>
            </div>
          </button>
        </div>

        {/* Add Profile Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-gray-900 p-8 rounded-lg max-w-md w-full mx-4">
              <h2 className="text-2xl font-bold text-white mb-6">Add Profile</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="profileName" className="block text-sm font-medium text-gray-300 mb-2">
                    Profile Name
                  </label>
                  <input
                    id="profileName"
                    type="text"
                    value={newProfileName}
                    onChange={(e) => setNewProfileName(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="Enter profile name"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleAddProfile();
                      } else if (e.key === 'Escape') {
                        setShowAddModal(false);
                        setNewProfileName('');
                      }
                    }}
                  />
                </div>
                <div className="flex space-x-4">
                  <button
                    onClick={handleAddProfile}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-300"
                  >
                    Add Profile
                  </button>
                  <button
                    onClick={() => {
                      setShowAddModal(false);
                      setNewProfileName('');
                    }}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}