import React, { useEffect, useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { FileText, Search, LogOut, User } from "lucide-react";
import GoogleDriveIcon from "../icons/GoogleDriveIcon";
import { getUserProfile, logout, UserProfile } from "../utils/api";

const Navigation: React.FC = () => {
  const location = useLocation();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profile = await getUserProfile();
        setUser(profile);
      } catch (error) {
        console.error("Error fetching user profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setDropdownOpen(false);
    await logout();
  };

  return (
    <nav className="bg-white border-b border-[#dadce0] sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 gap-3 flex items-center">
              <GoogleDriveIcon className="h-8 w-8" />
              <span className="text-xl font-medium text-[#202124]">
                Drive Search
              </span>
            </div>
          </div>

          <div className="flex space-x-1">
            <Link
              to="/ingest"
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === "/ingest"
                  ? "bg-[#e8f0fe] text-[#1a73e8]"
                  : "text-[#5f6368] hover:bg-[#f1f3f4]"
              }`}
            >
              <FileText className="h-4 w-4 mr-2" />
              Ingest Files
            </Link>

            <Link
              to="/search"
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === "/search"
                  ? "bg-[#e8f0fe] text-[#1a73e8]"
                  : "text-[#5f6368] hover:bg-[#f1f3f4]"
              }`}
            >
              <Search className="h-4 w-4 mr-2" />
              Search
            </Link>
          </div>

          <div className="relative" ref={dropdownRef}>
            {loading ? (
              <div className="h-8 w-8 rounded-full bg-[#f1f3f4] animate-pulse" />
            ) : user ? (
              <>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 rounded-full p-0.5 hover:bg-[#f1f3f4] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1a73e8] focus:ring-opacity-50"
                  title={user.name || user.email}
                >
                  {user.picture ? (
                    <img
                      src={user.picture}
                      alt={user.name}
                      className="h-8 w-8 rounded-full"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-[#1a73e8] flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                  )}
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg border border-[#dadce0] shadow-lg py-2 z-20">
                    <div className="px-4 py-3 border-b border-[#dadce0]">
                      <div className="flex items-center gap-3">
                        {user.picture ? (
                          <img
                            src={user.picture}
                            alt={user.name}
                            className="h-10 w-10 rounded-full"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="h-10 w-10 rounded-full bg-[#1a73e8] flex items-center justify-center">
                            <User className="h-5 w-5 text-white" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#202124] truncate">
                            {user.name}
                          </p>
                          <p className="text-xs text-[#5f6368] truncate">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </div>

                    <Link
                      to="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-[#5f6368] hover:bg-[#f1f3f4] transition-colors"
                    >
                      <User className="h-4 w-4" />
                      View Profile
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-[#5f6368] hover:bg-[#f1f3f4] transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="h-8 w-8 rounded-full bg-[#f1f3f4] flex items-center justify-center">
                <User className="h-4 w-4 text-[#5f6368]" />
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
