"use client";
import React from "react";

import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import {
  deletePost,
  likePost,
  dislikePost,
  addComment,
  likeComment,
  dislikeComment,
} from "../../store/posts/postsSlice";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import ProtectedRoute from "../../route/ProtectedRoute";
import { SlDislike, SlLike } from "react-icons/sl";
import SharedAuthForm from "../../shared/SharedAuthForm";
export default function PostDetailsPage() {
  const router = useRouter();
  const { id } = router.query;
  const dispatch = useDispatch<AppDispatch>();
  const post = useSelector((state: RootState) =>
    state.posts.posts.find((p) => p.id === id)
  );
  const currentUser = useSelector((state: RootState) => state.auth.currentUser);
  const users = useSelector((state: RootState) => state.auth.users);
  const current = users.find((u) => u.name === currentUser);

  const isAdmin = current?.role === "admin";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [currentCommentPage, setCurrentCommentPage] = useState(1);
  const commentsPerPage = 3;
  const indexOfLastC = currentCommentPage * commentsPerPage;
  const indexOfFirstC = indexOfLastC - commentsPerPage;
  const currentComments =
    post?.comments.slice(indexOfFirstC, indexOfLastC) || [];
  const totalCommentPages = post
    ? Math.ceil(post.comments.length / commentsPerPage)
    : 1;

  useEffect(() => {
    const interval = setInterval(() => {
      if (!post) return;
      dispatch(
        addComment({
          postId: post.id,
          text: "🔥 Real-time comment from Bot",
          author: "Bot",
        })
      );
    }, 20000);

    return () => clearInterval(interval);
  }, [dispatch, post?.id]);

  if (!post)
    return (
      <p className="p-4 flex justify-center items-center ">Post not found.</p>
    );

  const handleDelete = () => {
    dispatch(deletePost(post.id));
    router.push("/");
  };

  const onSubmitComment = (data: any) => {
    if (!currentUser) return;
    dispatch(
      addComment({ postId: post.id, text: data.text, author: currentUser })
    );
    reset();
    setCurrentCommentPage(1);
  };

  return (
    <ProtectedRoute>
      <div className="max-w-2xl mx-auto p-6 bg-gray-900 text-white mt-5 rounded-lg">
        <h1 className="text-2xl font-bold">{post.title}</h1>
        <p className="text-sm text-white-500">
          By {post.author} at {new Date(post.createdAt).toLocaleString()}
        </p>

        <div className="flex items-center gap-4 mt-2">
          <button
            onClick={() => dispatch(likePost(post.id))}
            className="text-green-600"
          >
            <div className="flex items-center gap-1">
              <SlLike />
              {post.likes}
            </div>
          </button>
          <button
            onClick={() => dispatch(dislikePost(post.id))}
            className="text-red-600"
          >
            <div className="flex items-center gap-1">
              <SlDislike />
              {post.dislikes}
            </div>
          </button>
        </div>

        <p className="mt-4">{post.content}</p>

        {(currentUser === post.author || isAdmin) && (
          <div className="mt-6 space-x-4">
            <Link href={`/posts/edit/${post.id}`} className="btn">
              Edit
            </Link>
            <button
              onClick={handleDelete}
              className="btn bg-red-600 hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        )}

        <div className="mt-10  ">
          <h3 className="text-lg font-semibold mb-2">Comments</h3>

          {currentComments.length === 0 && <p>No comments yet.</p>}

          <ul className="space-y-4">
            {currentComments.map((c) => (
              <li key={c.id} className="border rounded p-3">
                <p className="text-sm text-white-600">
                  {c.author} - {new Date(c.createdAt).toLocaleString()}
                </p>
                <p>{c.text}</p>

                <div className="flex gap-2 text-sm mt-2">
                  <button
                    onClick={() =>
                      dispatch(
                        likeComment({ postId: post.id, commentId: c.id })
                      )
                    }
                    className="text-green-500"
                  >
                    <div className="flex items-center gap-1">
                      <SlLike /> {c.likes}
                    </div>
                  </button>
                  <button
                    onClick={() =>
                      dispatch(
                        dislikeComment({ postId: post.id, commentId: c.id })
                      )
                    }
                    className="text-red-500"
                  >
                    <div className="flex items-center gap-1">
                      <SlDislike /> {c.dislikes}
                    </div>
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {totalCommentPages > 1 && (
            <div className="flex gap-2 mt-4">
              {Array.from({ length: totalCommentPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentCommentPage(i + 1)}
                  className={`px-2 py-1 border rounded ${
                    currentCommentPage === i + 1 ? "bg-blue-600 text-white" : ""
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}

          {currentUser && (
            <SharedAuthForm
              className="mt-6"
              onSubmit={handleSubmit(onSubmitComment)}
              register={register}
              errors={errors}
              fields={[
                {
                  name: "text",
                  type: "textarea",
                  placeholder: "Write a comment...",
                  validation: { required: "Comment is required" },
                },
              ]}
              buttonText="Add Comment"
            />
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
