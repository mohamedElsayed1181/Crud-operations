"use client";
import React, { ReactNode } from "react";
import {
  FieldValues,
  UseFormRegister,
  FieldErrors,
  RegisterOptions,
} from "react-hook-form";

interface FormField {
  name: string;
  type?: string;
  placeholder: string;
  validation?: RegisterOptions;
}

interface SharedAuthFormProps {
  onSubmit: (data: any) => void;
  register: UseFormRegister<any>;
  errors: FieldErrors<FieldValues>;
  fields: FormField[];
  buttonText: ReactNode;
  className?: string; 
}

export default function SharedAuthForm({
  onSubmit,
  register,
  errors,
  fields,
  buttonText,
  className
}: SharedAuthFormProps) {
  return (
    <form onSubmit={onSubmit} className={`space-y-4 ${className || ""}`}>
      {fields.map((field) => (
        <div key={field.name}>
          {field.type === "textarea" ? (
            <textarea
              {...register(field.name, field.validation)}
              placeholder={field.placeholder}
              rows={6}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-800 dark:text-white"
            />
          ) : (
            <input
              {...register(field.name, field.validation)}
              type={field.type || "text"}
              placeholder={field.placeholder}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-800 dark:text-white"
            />
          )}

          {errors[field.name] && (
            <p className="text-red-500 text-sm">
              {errors[field.name]?.message as string}
            </p>
          )}
        </div>
      ))}
      <button type="submit" className="btn w-full">
        {buttonText}
      </button>
    </form>
  );
}
