"use client";
import { signInAction } from "@/app/_actions/sign-in";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  CircleExclamationPoint,
  LoaderIcon,
  LockKeyhole,
  Mail,
} from "lucide-react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

const signInFormSchema = z.object({
  email: z.email("Email is required"),
  password: z
    .string("Password is required")
    .min(8, "Password must be at least 8 characters long"),
});

type SignInFormSchema = z.infer<typeof signInFormSchema>;

const SignInForm: React.FC = () => {
  const [error, setError] = useState<string | undefined>();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signInFormSchema),
  });

  async function handleLogin(data: SignInFormSchema) {
    setError(undefined);
    const result = await signInAction(data);
    if (result && result.error) {
      setError(result.error);
    }
  }

  return (
    <form
      className="flex flex-col gap-4.5"
      onSubmit={handleSubmit(handleLogin)}
    >
      <div
        className="sw-auth-fields"
        role="group"
        aria-describedby="signin-note"
      >
        {error && (
          <div className="flex flex-row gap-3 items-center p-3 bg-red-300 font-bold rounded-lg">
            <CircleExclamationPoint className="text-red-800" />
            <span className=" text-red-800">{error}</span>
          </div>
        )}
        <label className="sw-auth-field">
          <div className="flex flex-row gap-2 items-center justify-between">
            <span>Email</span>
            {errors.email && (
              <span className="text-xs font-bold text-red-500">
                {errors.email.message}
              </span>
            )}
          </div>
          <span className="sw-auth-input">
            <Mail size={17} aria-hidden="true" />
            <input
              type="email"
              placeholder="you@example.com"
              {...register("email")}
            />
          </span>
        </label>
        <label className="sw-auth-field">
          <div className="flex flex-row gap-2 items-center justify-between">
            <span>Password</span>
            {errors.password && (
              <span className="text-xs font-bold text-red-500">
                {errors.password.message}
              </span>
            )}
          </div>
          <span className="sw-auth-input">
            <LockKeyhole size={17} aria-hidden="true" />
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password")}
            />
          </span>
        </label>
      </div>
      <button
        className="sw-button sw-auth-submit"
        type="submit"
        aria-describedby="signin-note"
        disabled={isSubmitting}
      >
        Sign in{" "}
        {isSubmitting ? <LoaderIcon size={17} /> : <ArrowRight size={16} />}
      </button>
    </form>
  );
};

export default SignInForm;
