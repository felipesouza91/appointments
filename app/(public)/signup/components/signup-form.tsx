"use client";
import { signUpAction } from "@/app/_actions/sign-up";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  CircleExclamationPoint,
  LoaderIcon,
  LockKeyhole,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

const signUpSchema = z
  .object({
    userName: z.string("User name is required").min(1),
    email: z.email("Email is required"),
    password: z.string("Password is required").min(8),
    confirmPassword: z.string("Confirmation password is required").min(8),
    phoneNumer: z.string("Phone number is required").min(1),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Password don't match",
    path: ["confirmPassword"],
  });

export type SignUpSchemaType = z.infer<typeof signUpSchema>;

const SignUpFrom: React.FC = () => {
  const [error, setError] = useState<string | undefined>();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signUpSchema),
  });

  async function handleSignUp({
    email,
    password,
    phoneNumer,
    userName,
  }: SignUpSchemaType) {
    const result = await signUpAction({
      email,
      password,
      name: userName,
      phone: phoneNumer,
    });
    setError(result?.error.detail);
    console.log(result?.error.detail);
  }

  return (
    <form
      className="sw-auth-fields sw-signup-fields"
      role="group"
      aria-describedby="signup-note"
      onSubmit={handleSubmit(handleSignUp)}
    >
      {error && (
        <div className="flex flex-row gap-3 items-center p-3 bg-red-300 font-bold rounded-lg">
          <CircleExclamationPoint className="text-red-800" />
          <span className=" text-red-800">{error}</span>
        </div>
      )}
      <div className="flex flex-row"></div>
      <label className="sw-auth-field">
        <div className="flex flex-row gap-2 items-center justify-between">
          <span>User Name</span>
          {errors.userName && (
            <span className="text-xs font-bold text-red-500">
              {errors.userName.message}
            </span>
          )}
        </div>
        <span className="sw-auth-input">
          <UserRound size={17} aria-hidden="true" />
          <input
            type="text"
            className="font-normal"
            placeholder="Your name"
            {...register("userName")}
          />
        </span>
      </label>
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
            className="font-normal"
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
            placeholder="Create a password"
            {...register("password")}
          />
        </span>
      </label>
      <label className="sw-auth-field">
        <div className="flex flex-row gap-2 items-center justify-between">
          <span>Confirm password</span>
          {errors.confirmPassword && (
            <span className="text-xs font-bold text-red-500">
              {errors.confirmPassword.message}
            </span>
          )}
        </div>
        <span className="sw-auth-input">
          <LockKeyhole size={17} aria-hidden="true" />
          <input
            type="password"
            placeholder="Enter your password again"
            {...register("confirmPassword")}
          />
        </span>
      </label>
      <label className="sw-auth-field">
        <div className="flex flex-row gap-2 items-center justify-between">
          <span>Phone number</span>
          {errors.phoneNumer && (
            <span className="text-xs font-bold text-red-500">
              {errors.phoneNumer.message}
            </span>
          )}
        </div>
        <span className="sw-auth-input">
          <Phone size={17} aria-hidden="true" />
          <input
            type="tel"
            inputMode="tel"
            placeholder="(555) 123-4567"
            {...register("phoneNumer")}
          />
        </span>
      </label>
      <button
        className="sw-button sw-auth-submit mt-4"
        type="submit"
        aria-describedby="signup-note"
        disabled={isSubmitting}
      >
        Create account{" "}
        {isSubmitting ? <LoaderIcon size={17} /> : <ArrowRight size={16} />}
      </button>
    </form>
  );
};

export default SignUpFrom;
