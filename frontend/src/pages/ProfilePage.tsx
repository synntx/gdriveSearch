import React, { useEffect, useState } from "react";
import {
  User,
  Mail,
  Globe,
  LogOut,
  Loader2,
  AlertCircle,
  HardDrive,
  Shield,
} from "lucide-react";
import { getUserProfile, logout, UserProfile } from "../utils/api";

const ProfilePage: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profile = await getUserProfile();
        setUser(profile);
      } catch (err) {
        setError("Failed to load profile. Please try again.");
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto p-4 sm:p-6">
        <div className="bg-white rounded-lg border border-[#dadce0] p-8">
          <div className="flex flex-col items-center gap-4">
            <div className="h-24 w-24 rounded-full bg-[#f1f3f4] animate-pulse" />
            <div className="h-5 w-40 bg-[#f1f3f4] animate-pulse rounded" />
            <div className="h-4 w-56 bg-[#f1f3f4] animate-pulse rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="max-w-2xl mx-auto p-4 sm:p-6">
        <div className="bg-white rounded-lg border border-[#dadce0] p-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <AlertCircle className="h-12 w-12 text-[#dc3545]" />
            <p className="text-[#842029]">
              {error || "Unable to load profile."}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 text-sm font-medium text-[#1a73e8] bg-[#e8f0fe] rounded-md hover:bg-[#d2e3fc] transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6">
      <div className="bg-white rounded-lg border border-[#dadce0] overflow-hidden">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-[#1a73e8] to-[#4285f4] px-8 pt-8 pb-16" />

        <div className="px-8 pb-8 -mt-12">
          {/* Avatar */}
          <div className="flex justify-center">
            {user.picture ? (
              <img
                src={user.picture}
                alt={user.name}
                className="h-24 w-24 rounded-full border-4 border-white shadow-md"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="h-24 w-24 rounded-full border-4 border-white shadow-md bg-[#1a73e8] flex items-center justify-center">
                <User className="h-12 w-12 text-white" />
              </div>
            )}
          </div>

          {/* Name & Email */}
          <div className="text-center mt-4 mb-8">
            <h1 className="text-2xl font-medium text-[#202124]">
              {user.name}
            </h1>
            <p className="text-[#5f6368] mt-1">{user.email}</p>
          </div>

          {/* Profile Details */}
          <div className="space-y-4">
            <h2 className="text-sm font-medium text-[#5f6368] uppercase tracking-wider">
              Account Details
            </h2>

            <div className="space-y-3">
              <div className="flex items-center gap-4 p-3 rounded-lg bg-[#f8f9fa] border border-[#dadce0]">
                <div className="h-10 w-10 rounded-full bg-[#e8f0fe] flex items-center justify-center flex-shrink-0">
                  <User className="h-5 w-5 text-[#1a73e8]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#5f6368]">Full Name</p>
                  <p className="text-sm font-medium text-[#202124] truncate">
                    {user.name}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-lg bg-[#f8f9fa] border border-[#dadce0]">
                <div className="h-10 w-10 rounded-full bg-[#e8f0fe] flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5 text-[#1a73e8]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#5f6368]">Email Address</p>
                  <p className="text-sm font-medium text-[#202124] truncate">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-lg bg-[#f8f9fa] border border-[#dadce0]">
                <div className="h-10 w-10 rounded-full bg-[#e8f0fe] flex items-center justify-center flex-shrink-0">
                  <Shield className="h-5 w-5 text-[#1a73e8]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#5f6368]">Google Account ID</p>
                  <p className="text-sm font-medium text-[#202124] truncate">
                    {user.id}
                  </p>
                </div>
              </div>

              {user.locale && (
                <div className="flex items-center gap-4 p-3 rounded-lg bg-[#f8f9fa] border border-[#dadce0]">
                  <div className="h-10 w-10 rounded-full bg-[#e8f0fe] flex items-center justify-center flex-shrink-0">
                    <Globe className="h-5 w-5 text-[#1a73e8]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#5f6368]">Locale</p>
                    <p className="text-sm font-medium text-[#202124] truncate">
                      {user.locale}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Connected Services */}
          <div className="mt-8 space-y-4">
            <h2 className="text-sm font-medium text-[#5f6368] uppercase tracking-wider">
              Connected Services
            </h2>

            <div className="flex items-center gap-4 p-3 rounded-lg bg-[#f8f9fa] border border-[#dadce0]">
              <div className="h-10 w-10 rounded-full bg-[#e8f5e9] flex items-center justify-center flex-shrink-0">
                <HardDrive className="h-5 w-5 text-[#34a853]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[#202124]">
                  Google Drive
                </p>
                <p className="text-xs text-[#5f6368]">
                  Connected — Read-only access
                </p>
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#e8f5e9] text-[#1e7e34]">
                Active
              </span>
            </div>
          </div>

          {/* Sign Out */}
          <div className="mt-8 pt-6 border-t border-[#dadce0]">
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#5f6368] bg-white border border-[#dadce0] rounded-md hover:bg-[#f8f9fa] focus:outline-none focus:ring-2 focus:ring-[#1a73e8] focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loggingOut ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing out...
                </>
              ) : (
                <>
                  <LogOut className="h-4 w-4" />
                  Sign out of Drive Search
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
