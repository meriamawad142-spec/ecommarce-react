// app/(auth)/forgot-password/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaEnvelope,
  FaKey,
  FaLock,
  FaShieldAlt,
  FaArrowLeft,
  FaCheck,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import {
  forgotPassword,
  verifyResetCode,
  resetPassword,
} from "@/actions/reset.action";

type Step = 1 | 2 | 3 | 4; 

const inputWrap =
  "flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 transition focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100";

const inputClass =
  "w-full bg-transparent text-gray-900 outline-none placeholder:text-gray-400";

const primaryBtn =
  "w-full cursor-pointer rounded-2xl bg-green-600 py-4 text-lg font-semibold text-white shadow-md transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60";

const isOk = (res: { status?: string; statusMsg?: string }) =>
  res?.statusMsg === "success" ||
  res?.status === "success" ||
  res?.status === "Success";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>(1);

  const [email, setEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const titles: Record<number, { title: string; text: React.ReactNode }> = {
    1: {
      title: "Forgot Password?",
      text: "No worries, we'll send you a reset code",
    },
    2: {
      title: "Check Your Email",
      text: `Enter the 6-digit code sent to ${email}`,
    },
    3: {
      title: "Create New Password",
      text: "Your new password must be different from previous passwords",
    },
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (step === 1) {
        const res = await forgotPassword(email);
        if (isOk(res)) setStep(2);
        else setError(res.message || "Failed to send reset code");
      } else if (step === 2) {
        const res = await verifyResetCode(resetCode);
        if (isOk(res)) setStep(3);
        else setError(res.message || "Invalid reset code");
      } else if (step === 3) {
        if (newPassword !== confirmPassword) {
          setError("Passwords do not match");
          return;
        }

        const res = await resetPassword(email, newPassword, confirmPassword);
        if (res.token || isOk(res)) setStep(4);
        else setError(res.message || "Failed to reset password");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    setLoading(true);
    setError("");

    try {
      const res = await forgotPassword(email);
      if (!isOk(res)) setError(res.message || "Failed to resend code");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const icons = [<FaEnvelope key="1" />, <FaKey key="2" />, <FaLock key="3" />];

  return (
    <main className="container mx-auto max-w-7xl px-4 py-12">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        {/* ===== Left: Illustration ===== */}
        <div className="hidden text-center lg:block">
          <div className="relative flex h-[420px] items-center justify-center overflow-hidden rounded-3xl bg-green-50 shadow-sm">
            <span className="absolute left-10 top-10 h-24 w-24 rounded-full bg-green-100/70" />
            <span className="absolute right-28 top-20 h-16 w-16 rounded-full bg-green-100/70" />
            <span className="absolute bottom-6 right-20 h-36 w-36 rounded-full bg-green-100/70" />

            <div className="relative flex items-center gap-3">
              <div className="flex h-16 w-16 -rotate-6 items-center justify-center rounded-2xl bg-white text-2xl text-green-600 shadow-md">
                <FaEnvelope />
              </div>
              <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-white shadow-xl">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-green-100 text-5xl text-green-600">
                  <FaLock />
                </div>
              </div>
              <div className="flex h-16 w-16 rotate-6 items-center justify-center rounded-2xl bg-white text-2xl text-green-600 shadow-md">
                <FaShieldAlt />
              </div>
            </div>

            <div className="absolute bottom-24 flex gap-3">
              <span className="h-3.5 w-3.5 rounded-full bg-green-300" />
              <span className="h-3.5 w-3.5 rounded-full bg-green-400" />
              <span className="h-3.5 w-3.5 rounded-full bg-green-600" />
            </div>
          </div>

          <h2 className="mt-8 text-4xl font-bold text-gray-900">
            Reset Your Password
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-gray-600">
            Don&apos;t worry, it happens to the best of us. We&apos;ll help you
            get back into your account in no time.
          </p>

          <div className="mt-6 flex items-center justify-center gap-8 text-gray-600">
            <span className="flex items-center gap-2">
              <FaEnvelope className="text-green-600" />
              Email Verification
            </span>
            <span className="flex items-center gap-2">
              <FaShieldAlt className="text-green-600" />
              Secure Reset
            </span>
            <span className="flex items-center gap-2">
              <FaLock className="text-green-600" />
              Encrypted
            </span>
          </div>
        </div>

        {/* ===== Right: Card ===== */}
        <div className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-gray-100 sm:p-12">
          <p className="text-center text-4xl font-bold text-gray-900">
            <span className="text-green-600">Fresh</span>Cart
          </p>

          {/* ===== Step 4: Success ===== */}
          {step === 4 ? (
            <div className="py-6 text-center">
              <div className="mx-auto mt-6 flex h-28 w-28 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">
                <FaCheck />
              </div>

              <h1 className="mt-8 text-3xl font-bold text-gray-900">
                Password Reset!
              </h1>
              <p className="mt-3 text-lg text-gray-600">
                Your password has been successfully reset. You can now sign in
                with your new password.
              </p>

              <Link
                href="/login"
                className={`${primaryBtn} mt-8 block`}
              >
                Back to Sign In
              </Link>
            </div>
          ) : (
            <>
              <div className="text-center">
                <h1 className="mt-6 text-3xl font-bold text-gray-900">
                  {titles[step].title}
                </h1>
                <p className="mt-2 text-lg text-gray-600">
                  {titles[step].text}
                </p>
              </div>

              {/* Steps indicator */}
              <div className="my-8 flex items-center justify-center gap-3">
                {[1, 2, 3].map((n, i) => (
                  <div key={n} className="flex items-center gap-3">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-full text-lg transition ${
                        step > n
                          ? "bg-green-600 text-white"
                          : step === n
                          ? "bg-green-600 text-white ring-4 ring-green-100"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {step > n ? <FaCheck /> : icons[i]}
                    </div>

                    {n < 3 && (
                      <span
                        className={`h-px w-20 ${
                          step > n ? "bg-green-500" : "bg-gray-200"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1: Email */}
                {step === 1 && (
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block font-semibold text-gray-700"
                    >
                      Email Address
                    </label>
                    <div className={inputWrap}>
                      <FaEnvelope className="shrink-0 text-gray-400" />
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}

                {/* Step 2: Verification code */}
                {step === 2 && (
                  <div>
                    <label
                      htmlFor="code"
                      className="mb-2 block font-semibold text-gray-700"
                    >
                      Verification Code
                    </label>
                    <div className={inputWrap}>
                      <FaShieldAlt className="shrink-0 text-gray-400" />
                      <input
                        id="code"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        required
                        value={resetCode}
                        onChange={(e) =>
                          setResetCode(e.target.value.replace(/\D/g, ""))
                        }
                        placeholder="••••••"
                        className={`${inputClass} text-center text-xl tracking-[0.6em] placeholder:text-gray-300`}
                      />
                    </div>

                    <p className="mt-6 text-center text-gray-500">
                      Didn&apos;t receive the code?{" "}
                      <button
                        type="button"
                        onClick={handleResend}
                        disabled={loading}
                        className="cursor-pointer font-semibold text-green-600 hover:underline disabled:opacity-60"
                      >
                        Resend Code
                      </button>
                    </p>
                  </div>
                )}

                {/* Step 3: New password */}
                {step === 3 && (
                  <>
                    <div>
                      <label
                        htmlFor="password"
                        className="mb-2 block font-semibold text-gray-700"
                      >
                        New Password
                      </label>
                      <div className={inputWrap}>
                        <FaLock className="shrink-0 text-gray-400" />
                        <input
                          id="password"
                          type={showNew ? "text" : "password"}
                          required
                          minLength={6}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Enter new password"
                          className={inputClass}
                        />
                        <button
                          type="button"
                          aria-label="Toggle password visibility"
                          onClick={() => setShowNew(!showNew)}
                          className="cursor-pointer text-gray-400 hover:text-gray-600"
                        >
                          {showNew ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="confirmPassword"
                        className="mb-2 block font-semibold text-gray-700"
                      >
                        Confirm Password
                      </label>
                      <div className={inputWrap}>
                        <FaLock className="shrink-0 text-gray-400" />
                        <input
                          id="confirmPassword"
                          type={showConfirm ? "text" : "password"}
                          required
                          minLength={6}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Confirm new password"
                          className={inputClass}
                        />
                        <button
                          type="button"
                          aria-label="Toggle password visibility"
                          onClick={() => setShowConfirm(!showConfirm)}
                          className="cursor-pointer text-gray-400 hover:text-gray-600"
                        >
                          {showConfirm ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {error && (
                  <p className="text-center text-sm text-red-500">{error}</p>
                )}

                <button type="submit" disabled={loading} className={primaryBtn}>
                  {loading
                    ? "Please wait..."
                    : step === 1
                    ? "Send Reset Code"
                    : step === 2
                    ? "Verify Code"
                    : "Reset Password"}
                </button>
              </form>

              {/* Footer links */}
              <div className="mt-6 text-center">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 text-green-600 hover:underline"
                >
                  <FaArrowLeft className="text-sm" />
                  Back to Sign In
                </Link>
              </div>

              {step === 1 && (
                <div className="mt-6 border-t border-gray-100 pt-6 text-center text-gray-700">
                  Remember your password?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-green-600 hover:underline"
                  >
                    Sign In
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}