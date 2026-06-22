import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import LinkedInLogo from './LinkedInLogo';

const navItems = [
  { label: 'Home', active: true, icon: HomeIcon },
  { label: 'My Network', icon: NetworkIcon },
  { label: 'Jobs', icon: JobsIcon },
  { label: 'Messaging', icon: MessagingIcon },
  { label: 'Notifications', icon: NotificationsIcon },
];

function Navbar() {
  const { user, logout } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-[1128px] mx-auto px-4 h-[52px] flex items-center gap-1">
        <LinkedInLogo className="shrink-0 mr-1" size="nav" />

        <div className="hidden md:flex items-center bg-[#eef3f8] rounded px-3 py-1.5 flex-1 max-w-[280px]">
          <SearchIcon className="w-4 h-4 text-gray-600 shrink-0" />
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent border-none outline-none text-sm ml-2 w-full placeholder:text-gray-600"
          />
        </div>

        <div className="flex items-center ml-auto">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`hidden sm:flex flex-col items-center min-w-[80px] px-1 py-1 text-[10px] sm:text-xs text-gray-600 hover:text-gray-900 ${
                item.active ? 'text-gray-900 border-b-2 border-gray-900' : ''
              }`}
            >
              <item.icon className="w-6 h-6 mb-0.5" active={item.active} />
              <span className="hidden lg:block">{item.label}</span>
            </button>
          ))}

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowMenu(!showMenu)}
              className="flex flex-col items-center min-w-[80px] px-1 py-1 text-[10px] sm:text-xs text-gray-600 hover:text-gray-900"
            >
              <div className="w-6 h-6 rounded-full bg-[#0a66c2] text-white text-[10px] font-bold flex items-center justify-center mb-0.5">
                {user?.firstName?.[0]}
                {user?.lastName?.[0]}
              </div>
              <span className="hidden lg:flex items-center gap-0.5">
                Me <ChevronDown className="w-3 h-3" />
              </span>
            </button>
            {showMenu && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-900">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                </div>
                <button
                  type="button"
                  onClick={logout}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            className="hidden xl:flex flex-col items-center min-w-[100px] px-1 py-1 text-xs text-gray-600 border-l border-gray-200 ml-1"
          >
            <GridIcon className="w-6 h-6 mb-0.5" />
            <span>For Business</span>
          </button>

          <button
            type="button"
            className="hidden xl:flex flex-col items-center min-w-[120px] px-1 py-1 text-xs text-gray-600"
          >
            <span className="text-[#915907] font-semibold text-[10px] leading-tight text-center">
              Try Premium for ₹0
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}

function SearchIcon({ className }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 16 16">
      <path d="M14.56 13.44l-3.19-3.19a5.5 5.5 0 10-.88.88l3.19 3.19a.63.63 0 10.88-.88zM6 10.5A4.5 4.5 0 116 1.5a4.5 4.5 0 010 9z" />
    </svg>
  );
}

function HomeIcon({ className, active }) {
  return (
    <svg className={className} fill={active ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
      {active ? (
        <path d="M22.46 7.57L12.36 2.18a1 1 0 00-.96 0L1.3 7.57A1 1 0 001 8.47v11.06a1 1 0 001 1h6.11v-6.86h4.76v6.86H22a1 1 0 001-1V8.47a1 1 0 00-.54-.9z" />
      ) : (
        <path strokeWidth="1.5" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1v-9.5z" />
      )}
    </svg>
  );
}

function NetworkIcon({ className }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 5.5A3.5 3.5 0 1012 12.5a3.5 3.5 0 000-7zM4 8.5A2.5 2.5 0 114 13.5 2.5 2.5 0 014 8.5zm16 0a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM18 16.5a3 3 0 00-3-3h-6a3 3 0 00-3 3v1h12v-1z" />
    </svg>
  );
}

function JobsIcon({ className }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2h4a1 1 0 011 1v2H3V8a1 1 0 011-1h4zm-1 5h10v8a1 1 0 01-1 1H8a1 1 0 01-1-1v-8z" />
    </svg>
  );
}

function MessagingIcon({ className }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M16 4H4a1 1 0 00-1 1v14l4-4h9a1 1 0 001-1V5a1 1 0 00-1-1zm4 0v11l-4 4V5a1 1 0 011-1h3z" />
    </svg>
  );
}

function NotificationsIcon({ className }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2a5 5 0 00-5 5v3.5L5 14v1h14v-1l-2-3.5V7a5 5 0 00-5-5zm0 20a2.5 2.5 0 002.45-2h-4.9A2.5 2.5 0 0012 22z" />
    </svg>
  );
}

function GridIcon({ className }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z" />
    </svg>
  );
}

function ChevronDown({ className }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 16 16">
      <path d="M4 6l4 4 4-4H4z" />
    </svg>
  );
}

export default Navbar;
