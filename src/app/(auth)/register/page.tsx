"use client";
import {
  FaStar,
  FaTruck,
  FaShieldAlt,
  FaFacebook,
  FaUser,
} from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import * as zod from "zod";
import { myRegisterSchema } from "@/schemas/auth.schema";
import { toast } from "@/components/ui/toast";
import { registerSchemaType } from "@/schemas/auth.schema";
import { registerUser } from "@/actions/auth.action";
import { useRouter } from "next/navigation";


export default function RegisterPage() {
  const router =useRouter()
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(myRegisterSchema),
  });

  const { register, handleSubmit, control } = form;
  async function mySubmit(data: registerSchemaType) {
  
    const isRegistered = await registerUser(data);
    if (isRegistered.ok) {
    
       toast.add({
            type: "success",
            description: isRegistered.message,
          })
          setTimeout(() => {
            router.push("/login")
          },3000)
         
    } else {
      toast.add({
        type: "error",
        description: isRegistered.message,
      });
    }
  }
  return (
    <main className="max-w-[1280px] min-h-[1063px] mx-auto p-4">
      <div className="flex flex-col md:flex-row gap-8 md:gap-12">
        {/* Left Section */}
        <section className="flex-1 flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-700">
              Welcome to <span className="text-green-600">FreshCart</span>
            </h1>

            <p className="text-sm text-slate-500 mt-3 leading-6">
              Join thousands of happy customers who enjoy fresh groceries
              delivered right to their doorstep.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <FaStar className="text-green-600" size={20} />
            </div>

            <div>
              <h3 className="font-semibold text-slate-700">Premium Quality</h3>
              <p className="text-sm text-slate-500">
                Premium quality products sourced from trusted suppliers.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <FaTruck className="text-green-600" size={20} />
            </div>

            <div>
              <h3 className="font-semibold text-slate-700">Fast Delivery</h3>
              <p className="text-sm text-slate-500">
                Same-day delivery available in most areas.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <FaShieldAlt className="text-green-600" size={20} />
            </div>

            <div>
              <h3 className="font-semibold text-slate-700">Secure Shopping</h3>
              <p className="text-sm text-slate-500">
                Your data and payments are completely secure.
              </p>
            </div>
          </div>

          {/* Customer Review */}
          <div className="border border-gray-200 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center font-bold text-green-700">
                S
              </div>

              <div>
                <h4 className="font-semibold text-sm">Sarah Johnson</h4>

                <div className="flex text-yellow-400 gap-1">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-6">
              "FreshCart has transformed my shopping experience. The quality of
              the products is outstanding, and the delivery is always on time.
              Highly recommend!"
            </p>
          </div>
        </section>

        {/* Right Section - Register Form */}
        <section className="flex-1 bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-7">
            <h2 className="text-2xl font-bold text-slate-800">
              Create Your Account
            </h2>

            <p className="text-sm text-slate-500 mt-2">
              Start your fresh journey with us today
            </p>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-4">
            <button className="border border-gray-200 rounded-lg py-3 text-sm">
              <span className="text-red-500 font-bold mr-2">G</span>
              Google
            </button>

            <button className="border border-gray-200 rounded-lg py-3 text-sm">
              <FaFacebook className="inline text-blue-600 mr-2" />
              Facebook
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="h-px bg-gray-200 flex-1"></div>
            <span className="text-sm text-gray-400">or</span>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>

          {/* Inputs */}
          <form onSubmit={handleSubmit(mySubmit)}>
            <div className="space-y-5">
              <Controller
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>Name*</FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                      placeholder="Ali"
                      autoComplete="off"
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>Email*</FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                      placeholder="ali@example.com"
                      autoComplete="off"
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="password"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>Password*</FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                      placeholder="create a strong password"
                      autoComplete="off"
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="rePassword"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>
                      Confirm Password*
                    </FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                      placeholder="confirm your password"
                      autoComplete="off"
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="phone"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>Phone Number*</FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                      placeholder="+1 234 567 8900"
                      autoComplete="off"
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              {/* Terms */}
              <div className="flex items-center  gap-2 mt-5">
                <Input
                  type="checkbox"
                  className="mt-1 w-[16px] h-[16px] -translate-y-0.5  accent-green-600"
                />

                <p className="text-sm text-slate-600">
                  I agree to the{" "}
                  <a href="#" className="text-green-600">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-green-600">
                    Privacy Policy
                  </a>
                </p>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white rounded-lg py-3  font-semibold"
              >
                <FaUser className="inline mr-2" />
                Create My Account
              </Button>

              <div className="text-center pt-[40px] text-sm text-slate-600">
                Already have an account?{" "}
                <a href="#" className="text-green-600 font-semibold">
                  Sign In
                </a>
              </div>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
