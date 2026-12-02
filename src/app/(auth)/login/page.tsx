"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FaTruck,
  FaShieldAlt,
  FaClock,
  FaGoogle,
  FaFacebook,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUsers,
  FaStar,
  FaSpinner,
} from "react-icons/fa";

import { Input } from "@/components/ui/input";
import { Field, FieldError } from "@/components/ui/field";
import { toast } from "@/components/ui/toast";
import { useCart } from "@/context/CartContext";
import { myLoginSchema, type loginSchemaType } from "@/schemas/auth.schema";

export default function LoginPage() {
  const router = useRouter();
  const { guestCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<loginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(myLoginSchema),
  });

  const { handleSubmit, control } = form;

  async function mySubmit(data: loginSchemaType) {
    setLoading(true);

    try {
      const hadGuestItems = guestCart.length > 0;

      const response = await signIn("credentials", {
        ...data,
        redirect: false,
        callbackUrl: "/",
      });

      if (response?.ok) {
        // لو كان عنده منتجات، الـ CartContext هيطلّع توست "تم الحفظ"
        if (!hadGuestItems) {
          toast.add({
            type: "success",
            description: "welcome back ❤️",
          });
        }
        router.push("/");
        // سيبنا loading شغال عشان الزرار يفضل مقفول لحد ما الصفحة تتغير
      } else {
        toast.add({
          type: "error",
          description: response?.error || "Login failed",
        });
        setLoading(false);
      }
    } catch {
      toast.add({
        type: "error",
        description: "Something went wrong",
      });
      setLoading(false);
    }
  }

  const inputClass =
    "h-[60px] w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 pl-12 text-base focus:outline-none focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-100 transition-all disabled:cursor-not-allowed disabled:opacity-60";

  const socialClass =
    "w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-gray-200 disabled:hover:bg-transparent";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-16 items-center max-w-7xl mx-auto">
      {/* Left Side */}
      <div className="hidden lg:block">
        <div className="text-center space-y-6">
          <img
            className="w-full h-96 object-cover rounded-2xl shadow-lg"
            alt="fresh vegetables and fruits shopping cart illustration, modern clean style, green theme"
            src="https://storage.googleapis.com/uxpilot-auth.appspot.com/2e5810ff3e-e750761ebcd4ae5907db.png"
          />

          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">
              FreshCart - Your One-Stop Shop for Fresh Products
            </h2>

            <p className="text-lg text-gray-600">
              Join thousands of happy customers who trust FreshCart for their
              daily grocery needs
            </p>

            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center">
                <FaTruck className="text-green-600 mr-2" />
                Free Delivery
              </div>

              <div className="flex items-center">
                <FaShieldAlt className="text-green-600 mr-2" />
                Secure Payment
              </div>

              <div className="flex items-center">
                <FaClock className="text-green-600 mr-2" />
                24/7 Support
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <span className="text-3xl font-bold text-green-600">
                Fresh<span className="text-gray-800">Cart</span>
              </span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Welcome Back!
            </h1>
            <p className="text-gray-600">
              Sign in to continue your fresh shopping experience
            </p>
          </div>

          {/* Social Login */}
          <div className="space-y-3 mb-6">
            <button type="button" disabled={loading} className={socialClass}>
              <FaGoogle className="text-red-500 text-lg" />
              <span className="font-medium text-gray-700">
                Continue with Google
              </span>
            </button>

            <button type="button" disabled={loading} className={socialClass}>
              <FaFacebook className="text-blue-600 text-lg" />
              <span className="font-medium text-gray-700">
                Continue with Facebook
              </span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500 font-medium">
                OR CONTINUE WITH EMAIL
              </span>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit(mySubmit)}>
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Email Address
              </label>
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="relative">
                      <Input
                        {...field}
                        id={field.name}
                        type="email"
                        disabled={loading}
                        className={inputClass}
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your email"
                        autoComplete="off"
                      />
                      <FaEnvelope className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-400" />
                    </div>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-gray-700"
                >
                  Password
                </label>
                <a
                  className={`text-sm text-green-600 hover:text-green-700 font-medium ${
                    loading ? "pointer-events-none opacity-60" : "cursor-pointer"
                  }`}
                  href="/forget-password"
                  aria-disabled={loading}
                  tabIndex={loading ? -1 : 0}
                >
                  Forgot Password?
                </a>
              </div>
              <Controller
                name="password"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="relative">
                      <Input
                        {...field}
                        id={field.name}
                        type={showPassword ? "text" : "password"}
                        disabled={loading}
                        className={`${inputClass} pr-12`}
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your password"
                        autoComplete="off"
                      />
                      <FaLock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-400" />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        disabled={loading}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-gray-400 hover:text-gray-600 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <label
                className={`flex items-center ${
                  loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"
                }`}
              >
                <input
                  className="h-4 w-4 accent-green-600 border-2 border-gray-300 rounded disabled:cursor-not-allowed"
                  type="checkbox"
                  name="rememberMe"
                  disabled={loading}
                />
                <span className="ml-3 text-sm text-gray-700">
                  Keep me signed in
                </span>
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-green-600 px-4 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:bg-green-700 hover:shadow-xl disabled:cursor-not-allowed disabled:bg-green-600/50 disabled:shadow-none"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Sign Up */}
          <div className="text-center mt-8 pt-6 border-t border-gray-100">
            <p className="text-gray-600">
              New to FreshCart?
              <a
                className={`ms-2 font-semibold text-green-600 hover:text-green-700 ${
                  loading ? "pointer-events-none opacity-60" : "cursor-pointer"
                }`}
                href="/signup"
                aria-disabled={loading}
                tabIndex={loading ? -1 : 0}
              >
                Create an account
              </a>
            </p>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center justify-center space-x-6 mt-6 text-xs text-gray-500">
            <div className="flex items-center">
              <FaLock className="mr-1" />
              SSL Secured
            </div>

            <div className="flex items-center">
              <FaUsers className="mr-1" />
              50K+ Users
            </div>

            <div className="flex items-center">
              <FaStar className="mr-1" />
              4.9 Rating
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}