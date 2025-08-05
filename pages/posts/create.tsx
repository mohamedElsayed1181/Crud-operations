"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { createPost } from "../../store/posts/postsSlice";
import { useRouter } from "next/router";
import ProtectedRoute from "../../route/ProtectedRoute";
import { FaBookMedical, FaPlusCircle } from "react-icons/fa";
import SharedAuthForm from "../../shared/SharedAuthForm";

export default function CreatePostPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const currentUser = useSelector((state: RootState) => state.auth.currentUser);

  const onSubmit = (data: any) => {
    if (!currentUser) return;
    dispatch(createPost({ ...data, author: currentUser }));
    router.push("/");
  };

  const fields = [
    {
      name: "title",
      placeholder: "Post title...",
      validation: { required: "Title is required" },
    },
    {
      name: "content",
      placeholder: "Write your post here...",
      type: "textarea",
      validation: { required: "Content is required" },
    },
  ];

  return (
    <ProtectedRoute>
      <div className="max-w-2xl mx-auto mt-10">
        <div className="bg-white dark:bg-gray-900 shadow-lg rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 border-b pb-2">
            <div className="flex items-center gap-2">
              <FaBookMedical />
              Create a New Post
            </div>
          </h2>

          <SharedAuthForm
            onSubmit={handleSubmit(onSubmit)}
            register={register}
            errors={errors}
            fields={fields}
            buttonText={
              <div className="flex items-center gap-1 justify-center">
                <FaPlusCircle size={15} />
                Create
              </div>
            }
          />
        </div>
      </div>
    </ProtectedRoute>
  );
}
