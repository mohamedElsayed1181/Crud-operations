"use client";
import React from "react";

import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../../../store";
import { updatePost } from "../../../store/posts/postsSlice";
import { useForm } from "react-hook-form";
import ProtectedRoute from "../../../route/ProtectedRoute";
import SharedAuthForm from "../../../shared/SharedAuthForm";

export default function EditPostPage() {
  const router = useRouter();
  const { id } = router.query;
  const post = useSelector((state: RootState) =>
    state.posts.posts.find((p) => p.id === id)
  );
  const dispatch = useDispatch<AppDispatch>();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: post });

  if (!post) return <p className="p-4">Post not found.</p>;

  const onSubmit = (data: any) => {
    dispatch(
      updatePost({ id: post.id, title: data.title, content: data.content })
    );
    router.push("/");
  };

  return (
    <ProtectedRoute>
      <div className="max-w-xl mx-auto p-6 border rounded-lg shadow mt-5 bg-gray-900 text-white">
        <h2 className="text-xl font-bold mb-4">Edit Post</h2>

        <SharedAuthForm
          onSubmit={handleSubmit(onSubmit)}
          register={register}
          errors={errors}
          fields={[
            {
              name: "title",
              type: "text",
              placeholder: "Edit title...",
              validation: { required: "Title is required" },
            },
            {
              name: "content",
              type: "textarea",
              placeholder: "Edit content...",
              validation: { required: "Content is required" },
            },
          ]}
          buttonText="Update"
          className="space-y-4"
        />
      </div>
    </ProtectedRoute>
  );
}
