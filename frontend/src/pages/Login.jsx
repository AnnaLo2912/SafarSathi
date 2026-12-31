import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link, useSearchParams } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase'
import { reactivateGuideAccountData } from '../services/bookingService'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [reactivationReady, setReactivationReady] = useState(false)
  const [reactivating, setReactivating] = useState(false)

  const { login, loginWithGoogle, updateUserProfile } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const deactivatedFlag = searchParams.get('deactivated') === '1'

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setReactivationReady(false)
    setLoading(true)
    try {
      const result = await login(email, password)
      // Fetch role from Firestore and redirect
      const userDoc = await getDoc(
        doc(db, 'users', result.user.uid)
      )
      if (userDoc.data()?.isDeactivated) {
        setError('Your guide account is deactivated. Click Reactivate Account to restore access.')
        setReactivationReady(true)
        return
      }
      const role = userDoc.data()?.role
      if (role === 'guide') {
        navigate('/guide-dashboard')
      } else if (role === 'tourist') {
        navigate('/tourist-dashboard')
      } else {
        navigate('/signup')
      }
    } catch {
      setError('Invalid email or password. Please try again.')
    }
    setLoading(false)
  }

  async function handleGoogleLogin() {
    setError('')
    setReactivationReady(false)
    setLoading(true)
    try {
      const result = await loginWithGoogle()
      const userDoc = await getDoc(
        doc(db, 'users', result.user.uid)
      )
      if (userDoc.data()?.isDeactivated) {
        setError('Your guide account is deactivated. Click Reactivate Account to restore access.')
        setReactivationReady(true)
        return
      }
      const role = userDoc.data()?.role
      if (role === 'guide') {
        navigate('/guide-dashboard')
      } else if (role === 'tourist') {
        navigate('/tourist-dashboard')
      } else {
        navigate('/signup')
      }
    } catch {
      setError('Google sign-in failed. Please try again.')
    }
    setLoading(false)
  }

  async function handleReactivate() {
    if (reactivating) return

    setReactivating(true)
    setError('')
    try {
      await reactivateGuideAccountData()
      await updateUserProfile({
        isDeactivated: false,
        deactivatedAt: null,
        reactivatedAt: new Date().toISOString(),
      })
      setReactivationReady(false)

      const userDoc = await getDoc(doc(db, 'users', auth.currentUser.uid))
      const role = userDoc.data()?.role

      if (role === 'guide') {
        navigate('/guide-dashboard')
      } else if (role === 'tourist') {
        navigate('/tourist-dashboard')
      } else {
        navigate('/signup')
      }
    } catch (err) {
      setError(err.message || 'Could not reactivate account')
    } finally {
      setReactivating(false)
    }
  }

  return (
    <>
      {/* Header */}
      <div className="mb-7">
        {/* Back to home */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-muted hover:text-charcoal transition-colors cursor-pointer text-sm mb-6"
        >
          ← Back to home
        </button>

        {/* Title */}
        <h1 className="font-playfair text-4xl text-charcoal font-bold mb-2">
          Welcome back.
        </h1>
        <p className="text-base text-muted">
          Sign in to your SafarSathi account
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-6">
          {error}
        </div>
      )}

      {reactivationReady && (
        <button
          onClick={handleReactivate}
          disabled={reactivating}
          className="w-full bg-saffron text-charcoal text-sm uppercase tracking-widest py-4 rounded-xl hover:bg-amber-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mb-6"
        >
          {reactivating ? 'Reactivating...' : 'Reactivate Account'}
        </button>
      )}

      {!error && deactivatedFlag && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 text-sm px-4 py-3 rounded-xl mb-6">
          Your account has been deactivated successfully.
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleLogin} className="space-y-5">
        {/* Email Field */}
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-charcoal mb-2 block">
            Email Address
          </label>
          <input id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white border border-cream text-base text-charcoal px-4 py-3 rounded-xl transition-colors"
            placeholder="you@example.com"
          />
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="text-sm font-semibold text-charcoal mb-2 block">
            Password
          </label>
          <input id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-white border border-cream text-base text-charcoal px-4 py-3 rounded-xl transition-colors"
            placeholder="••••••••"
          />
          <div className="text-right mt-1">
            <button
              type="button"
              className="text-sm text-clay hover:text-terracotta cursor-pointer transition-colors"
            >
              Forgot password?
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-charcoal text-cream text-sm uppercase tracking-widest py-4 rounded-xl hover:bg-clay transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      {/* Divider */}
      <div className="my-6 flex items-center gap-4">
        <div className="flex-1 h-px bg-charcoal/20" />
        <span className="text-sm text-muted">or</span>
        <div className="flex-1 h-px bg-charcoal/20" />
      </div>

      {/* Google Button */}
      <button
        onClick={handleGoogleLogin}
        disabled={loading}
        className="w-full border border-sand bg-white flex items-center justify-center gap-3 text-sm text-charcoal py-4 rounded-xl hover:border-saffron transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
        Continue with Google
      </button>

      {/* Signup Link */}
      <div className="text-center mt-8">
        <p className="text-sm text-muted">
          Don't have an account?{' '}
          <Link
            to="/signup"
            className="text-clay hover:text-terracotta transition-colors font-semibold"
          >
            Create one free
          </Link>
        </p>
      </div>
    </>
  )
}
