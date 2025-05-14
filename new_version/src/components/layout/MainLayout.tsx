import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, Menu, X } from 'lucide-react';
import Button from '../ui/Button';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="min-h-screen bg-neutral-100 dark:bg-neutral-950">
      {/* Header */}
      <header className="bg-emerald-900 text-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <a href="/" className="flex items-center">
                <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-amber-600">Royal Flush</span>
              </a>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-4">
              {user && (
                <>
                  <a href="/dashboard" className="px-3 py-2 rounded-md hover:bg-emerald-800 transition-colors">
                    Dashboard
                  </a>
                  <a href="/profile" className="px-3 py-2 rounded-md hover:bg-emerald-800 transition-colors">
                    Profile
                  </a>
                  <div className="ml-4 flex items-center border-l border-emerald-700 pl-4">
                    <div className="flex items-center mr-4">
                      <div className="flex items-center justify-center w-8 h-8 bg-amber-500 rounded-full mr-2">
                        <span className="text-sm font-bold">
                          {user.username.substring(0, 1).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium">{user.username}</p>
                        <p className="text-xs text-amber-400">{user.chips.toLocaleString()} chips</p>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={logout}
                      leftIcon={<LogOut size={16} />}
                      className="text-white hover:bg-emerald-800"
                    >
                      Logout
                    </Button>
                  </div>
                </>
              )}
            </nav>
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-emerald-800 focus:outline-none"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-emerald-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {user && (
                <>
                  <a href="/dashboard" className="block px-3 py-2 rounded-md hover:bg-emerald-700 transition-colors">
                    Dashboard
                  </a>
                  <a href="/profile" className="block px-3 py-2 rounded-md hover:bg-emerald-700 transition-colors">
                    Profile
                  </a>
                  <div className="mt-3 px-3 pt-3 border-t border-emerald-700">
                    <div className="flex items-center mb-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-amber-500 rounded-full mr-2">
                        <span className="text-sm font-bold">
                          {user.username.substring(0, 1).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium">{user.username}</p>
                        <p className="text-xs text-amber-400">{user.chips.toLocaleString()} chips</p>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={logout}
                      leftIcon={<LogOut size={16} />}
                      fullWidth
                      className="text-white border-emerald-700 hover:bg-emerald-700"
                    >
                      Logout
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </header>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      
      {/* Footer */}
      <footer className="bg-emerald-900 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <span className="text-lg font-bold">Royal Flush Poker</span>
              <p className="text-sm text-neutral-300">© {new Date().getFullYear()} All rights reserved</p>
            </div>
            <div className="flex space-x-4">
              <a href="/terms" className="text-sm text-neutral-300 hover:text-white">Terms of Service</a>
              <a href="/privacy" className="text-sm text-neutral-300 hover:text-white">Privacy Policy</a>
              <a href="/contact" className="text-sm text-neutral-300 hover:text-white">Contact Us</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;