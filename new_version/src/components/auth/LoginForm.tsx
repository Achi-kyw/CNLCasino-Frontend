import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { LogIn } from 'lucide-react';

interface LoginFormProps {
  onSuccess?: () => void;
  onRegisterClick: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSuccess, onRegisterClick }) => {
  const { login, loginWithGoogle, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      await login(email, password);
      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to login');
    }
  };

  // const handleGoogleSuccess = async (credentialResponse: { credential: string }) => {
  //   try {
  //     await loginWithGoogle(credentialResponse.credential);
  //     if (onSuccess) {
  //       onSuccess();
  //     }
  //   } catch (err) {
  //     setError('Failed to login with Google');
  //   }
  // };

  return (
    <div className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 bg-red-100 border border-red-200 text-red-700 rounded-md text-sm">
            {error}
          </div>
        )}

        <Input
          label="Email"
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your.email@example.com"
          fullWidth
          required
          autoComplete="email"
        />

        <Input
          label="Password"
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••••"
          fullWidth
          required
          autoComplete="current-password"
        />

        <div className="flex items-center justify-between pt-2">
          <Button
            type="submit"
            isLoading={isLoading}
            leftIcon={<LogIn size={18} />}
            fullWidth
          >
            Sign In
          </Button>
        </div>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-300 dark:border-neutral-700"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white dark:bg-neutral-900 text-neutral-500">
              Or continue with
            </span>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="flex justify-center">
            <a href="http://localhost:4000/login">
              <Button type="button" fullWidth>
                Continue with Google
              </Button>
            </a>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={onRegisterClick}
              className="text-emerald-600 hover:text-emerald-500 font-medium focus:outline-none"
            >
              Sign up now
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;