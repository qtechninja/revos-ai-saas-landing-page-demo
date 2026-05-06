import { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle, Sparkles } from 'lucide-react';
import { api } from '../lib/api';
import { useToast } from './ui/Toast';
import { Spinner } from './ui/Loading';

const WaitlistContext = createContext(null);

export function WaitlistProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const openModal  = useCallback(() => setIsOpen(true),  []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  return (
    <WaitlistContext.Provider value={{ openModal, closeModal }}>
      {children}
      <WaitlistModal isOpen={isOpen} onClose={closeModal} />
    </WaitlistContext.Provider>
  );
}

export function useWaitlist() {
  const ctx = useContext(WaitlistContext);
  if (!ctx) throw new Error('useWaitlist must be used within WaitlistProvider');
  return ctx;
}

function WaitlistModal({ isOpen, onClose }) {
  const [email, setEmail]     = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState(false);
  const { addToast } = useToast();

  function handleClose() {
    onClose();
    setTimeout(() => {
      setEmail('');
      setError('');
      setSuccess(false);
    }, 300);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) { setError('Email is required'); return; }
    setLoading(true);
    setError('');
    try {
      await api.post('/waitlist', { email: email.trim() });
      setSuccess(true);
      addToast("You're on the list! We'll be in touch soon.", 'success');
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div className="relative bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full z-10">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle className="w-8 h-8 text-emerald-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">You're on the list!</h3>
            <p className="text-gray-500 mb-7 text-sm leading-relaxed">
              Thanks for joining the RevOS waitlist. We'll send you early access as soon as a spot opens up.
            </p>
            <button onClick={handleClose} className="btn-primary px-8">
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-10 h-10 rounded-xl icon-gradient-purple flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Get Early Access</h3>
                <p className="text-sm text-gray-500">Join 12,000+ teams on the waitlist</p>
              </div>
            </div>

            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              Be the first to experience RevOS 2.0 — the AI operating system that's redefining how modern teams work.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Work email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError(''); }}
                  placeholder="you@company.com"
                  className="input-field"
                  autoFocus
                />
                {error && (
                  <p className="text-sm text-red-600 mt-1.5">{error}</p>
                )}
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3 text-base"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Spinner size="sm" />
                    Joining...
                  </span>
                ) : 'Join Waitlist'}
              </button>
              <p className="text-xs text-gray-400 text-center">
                No spam, ever. Unsubscribe with one click.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
