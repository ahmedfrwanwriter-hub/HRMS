import * as React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
// FIX: Changed import path to be relative for icons.
import { SunIcon, MoonIcon, TranslateIcon, ChevronDownIcon } from '../components/icons/Icons';

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t, dir } = useLanguage();
  const { user, logout } = useAuth();
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = React.useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = React.useState(false);

  const languageRef = React.useRef<HTMLDivElement>(null);
  const userRef = React.useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (languageRef.current && !languageRef.current.contains(event.target as Node)) {
        setIsLanguageDropdownOpen(false);
      }
      if (userRef.current && !userRef.current.contains(event.target as Node)) {
        setIsUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm h-20 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      {/* Left side can be empty or have breadcrumbs/search in the future */}
      <div></div>

      {/* Right side controls */}
      <div className="flex items-center space-x-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
          aria-label={t(theme === 'light' ? 'dark_mode' : 'light_mode')}
        >
          {theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
        </button>

        {/* Language Selector */}
        <div className="relative" ref={languageRef}>
          <button
            onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
            className="flex items-center p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <TranslateIcon className="w-6 h-6" />
          </button>
          {isLanguageDropdownOpen && (
            <div className={`absolute ${dir === 'rtl' ? 'left-0' : 'right-0'} mt-2 w-32 bg-white dark:bg-gray-800 rounded-md shadow-lg z-10 border dark:border-gray-700`}>
              <ul>
                <li>
                  <button
                    onClick={() => {
                      setLanguage('en');
                      setIsLanguageDropdownOpen(false);
                    }}
                    className={`w-full text-left block px-4 py-2 text-sm ${language === 'en' ? 'font-bold text-primary-600' : 'text-gray-700 dark:text-gray-300'} hover:bg-gray-100 dark:hover:bg-gray-700`}
                  >
                    {t('english')}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setLanguage('ar');
                      setIsLanguageDropdownOpen(false);
                    }}
                    className={`w-full text-left block px-4 py-2 text-sm ${language === 'ar' ? 'font-bold text-primary-600' : 'text-gray-700 dark:text-gray-300'} hover:bg-gray-100 dark:hover:bg-gray-700`}
                  >
                    {t('arabic')}
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* User Menu */}
        {user && (
          <div className="relative" ref={userRef}>
            <button
              onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
              className="flex items-center space-x-2"
            >
              <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
              <span className="hidden md:inline text-sm font-medium text-gray-700 dark:text-gray-300">{user.name}</span>
              <ChevronDownIcon className="hidden md:inline w-4 h-4 text-gray-500" />
            </button>
            {isUserDropdownOpen && (
              <div className={`absolute ${dir === 'rtl' ? 'left-0' : 'right-0'} mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg z-10 border dark:border-gray-700`}>
                <div className="py-1">
                  <div className="px-4 py-2">
                      <p className="text-sm text-gray-900 dark:text-white font-semibold">{user.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{t(user.role === 'hr' ? 'hr_specialist' : user.role)}</p>
                  </div>
                  <div className="border-t border-gray-100 dark:border-gray-700"></div>
                  <button
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    {t('profile')}
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setIsUserDropdownOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    {t('logout')}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;