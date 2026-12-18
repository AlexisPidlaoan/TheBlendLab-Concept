import { useState } from 'react';
import { submitPrivateListInquiry } from '../services/fragranceService';
import { hostingConfig } from '../firebase';

/**
 * Footer with Private Client List signup wired to Firestore (`inquiries`).
 */
export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  async function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim()) return;

    setStatus({ type: 'submitting', message: '' });
    try {
      const result = await submitPrivateListInquiry(email);
      setEmail('');
      setStatus({
        type: 'success',
        message: result.persisted
          ? 'Thank you. Your invitation request has been saved to Firestore.'
          : 'Thank you. Preview recorded (connect .env to persist to Firestore).',
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Unable to submit request.',
      });
    }
  }

  return (
    <footer id="private-list" className="border-t border-hairline bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-16 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="font-serif text-2xl tracking-[0.18em] text-ink uppercase">
            Maison Sillage
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            Receive dispatches on seasonal small-batch harvests, private salon
            appointments, and numbered editions.
          </p>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="private-list-email" className="sr-only">
              Email address
            </label>
            <input
              id="private-list-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email for the private list"
              className="flex-1 border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder:text-neutral-400 focus:border-ink focus:outline-none"
            />
            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="bg-ink px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-neutral-800 disabled:opacity-60 cursor-pointer"
            >
              {status.type === 'submitting' ? 'Joining...' : 'Join List'}
            </button>
          </form>

          {status.message && (
            <p
              className={`mt-3 text-xs ${
                status.type === 'error' ? 'text-red-700' : 'text-neutral-700'
              }`}
            >
              {status.message}
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-6 text-[11px] uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center lg:px-8">
          <span>&copy; {new Date().getFullYear()} Maison Sillage. All rights reserved.</span>
          <span>
            {hostingConfig.defaultHostUrl
              ? `Hosted via Firebase (${hostingConfig.defaultHostUrl})`
              : 'Firebase Hosting Ready (/dist)'}
          </span>
        </div>
      </div>
    </footer>
  );
}
