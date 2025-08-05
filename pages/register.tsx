"use client";
import React from "react";

import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../store";
import { registerUser } from "../store/auth/authSlice";
import { useRouter } from "next/router";
import SharedAuthForm from "../shared/SharedAuthForm";

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const onSubmit = (data: any) => {
    dispatch(registerUser(data));
    router.push("/login");
  };

  const fields = [
    {
      name: "name",
      placeholder: "Name",
      validation: { required: "Name is required" },
    },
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
    <div className="max-w-md mx-auto p-6 border rounded-lg shadow mt-5 bg-gray-50 dark:bg-gray-800 dark:text-white ">
      <h2 className="text-xl font-bold mb-4">Register</h2>
      <SharedAuthForm
        className="w-full"
        onSubmit={handleSubmit(onSubmit)}
        register={register}
        errors={errors}
        fields={fields}
        buttonText="Register"
      />
    </div>
  );
}
