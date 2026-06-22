import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';

function Signup() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signup({ firstName, lastName, email, password });
      navigate('/');
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.msg ||
        'Signup failed. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Make the most of your professional life">
      <form onSubmit={handleSubmit}>
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-sm">
            {error}
          </div>
        )}

        <Input
          label="First name"
          id="firstName"
          variant="linkedin"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder=""
        />

        <Input
          label="Last name"
          id="lastName"
          variant="linkedin"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder=""
        />

        <Input
          label="Email"
          id="email"
          type="email"
          variant="linkedin"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder=""
        />

        <div className="mb-3">
          <label htmlFor="password" className="block text-sm font-semibold text-gray-900 mb-1">
            Password (6+ characters)
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-3 py-3 pr-16 border border-gray-600 rounded-sm text-base text-gray-900 focus:outline-none focus:border-[#0a66c2] focus:ring-1 focus:ring-[#0a66c2]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-600 hover:text-[#0a66c2]"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        <p className="text-xs text-gray-600 mb-4 leading-relaxed">
          By clicking Agree &amp; Join, you agree to the LinkedIn{' '}
          <span className="text-[#0a66c2] font-semibold cursor-pointer">User Agreement</span>,{' '}
          <span className="text-[#0a66c2] font-semibold cursor-pointer">Privacy Policy</span>, and{' '}
          <span className="text-[#0a66c2] font-semibold cursor-pointer">Cookie Policy</span>.
        </p>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 bg-[#0a66c2] text-white text-base font-semibold rounded-full hover:bg-[#004182] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? 'Creating account...' : 'Agree & Join'}
        </button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-4 text-gray-500">or</span>
        </div>
      </div>

      <Link
        to="/login"
        className="block w-full py-3 px-4 text-center text-base font-semibold text-[#0a66c2] border border-[#0a66c2] rounded-full hover:bg-blue-50 transition-colors"
      >
        Sign in
      </Link>
    </AuthLayout>
  );
}

export default Signup;
