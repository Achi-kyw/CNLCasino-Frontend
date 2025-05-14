import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';
import { useAuth } from "../contexts/AuthContext";

const LoginPage: React.FC = () => {
  const { isAuthenticated, loginWithGoogle } = useAuth(); // ✅ called INSIDE the component

  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Background with poker theme */}
      <div className="fixed inset-0 bg-gradient-to-br from-emerald-900 to-neutral-900 z-0">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute transform rotate-15 left-1/4 top-1/4 w-64 h-64 bg-amber-500 rounded-full blur-3xl"></div>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-600 rounded-full blur-3xl"></div>
        </div>
      </div>

      <div className="flex-grow flex items-center justify-center relative z-10 px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-xl overflow-hidden">
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-emerald-100 mb-4">
                  <svg
                    className="h-10 w-10 text-emerald-600"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                    />
                  </svg>
                </div>
                <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
                  Royal Flush Poker
                </h1>
                <p className="text-neutral-600 dark:text-neutral-400 mt-2">
                  Play Texas Hold'em with friends
                </p>
              </div>

              <div className="flex border-b border-neutral-200 dark:border-neutral-700 mb-6">
                <button
                  className={`flex-1 py-3 text-center font-medium transition-colors ${
                    activeTab === "login"
                      ? "text-emerald-600 border-b-2 border-emerald-600"
                      : "text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100"
                  }`}
                  onClick={() => setActiveTab("login")}
                >
                  Sign In
                </button>
                <button
                  className={`flex-1 py-3 text-center font-medium transition-colors ${
                    activeTab === "register"
                      ? "text-emerald-600 border-b-2 border-emerald-600"
                      : "text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100"
                  }`}
                  onClick={() => setActiveTab("register")}
                >
                  Create Account
                </button>
              </div>

              {activeTab === "login" ? (
                <LoginForm onRegisterClick={() => setActiveTab("register")} />
              ) : (
                <RegisterForm onLoginClick={() => setActiveTab("login")} />
              )}
            </div>
          </div>

          <div className="mt-8 text-center text-sm text-white">
            <p>
              By signing in, you agree to our Terms of Service and Privacy
              Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;