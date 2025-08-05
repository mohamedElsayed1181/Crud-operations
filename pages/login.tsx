"use client";
import React from "react";

import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../store";
import { loginUser } from "../store/auth/authSlice";
import { useRouter } from "next/router";
import SharedAuthForm from "../shared/SharedAuthForm";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm();
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const onSubmit = (data: any) => {
    try {
      dispatch(loginUser(data));
      router.push("/");
    } catch (err) {
      setError("password", { message: "Invalid email or password" });
    }
  };

  const fields = [
    {
      name: "email",
      placeholder: "Email",
      validation: {
        required: "Email is required",
        pattern: {
          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message: "Please enter a valid email address",
        },
      },
    },
    {
      name: "password",
      placeholder: "Password",
      type: "password",
      validation: { required: "Password is required" },
    },
  ];

  return (
    <div className="max-w-md mx-auto p-6 border rounded-lg shadow mt-5 bg-gray-800 text-white">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <SharedAuthForm
        onSubmit={handleSubmit(onSubmit)}
        register={register}
        errors={errors}
        fields={fields}
        buttonText="Login"
      />
    </div>
  );
}
