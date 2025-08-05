"use client";
import React from "react";

import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import Link from "next/link";

export default function Home() {
  const posts = useSelector((state: RootState) => state.posts.posts);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5;

  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts = posts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(posts.length / postsPerPage);

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4 bg-gray-900 mt-5 text-white rounded-lg">
      <h1 className="text-2xl font-bold mb-4">All Posts</h1>

      <Link href="/posts/create" className="btn inline-block">+ New Post</Link>

      {currentPosts.map((post) => (
        <div key={post.id} className="p-4 border rounded-lg shadow">
          <h2 className="text-lg font-semibold">{post.title}</h2>
          <p className="text-sm text-gray-500">By {post.author}</p>
          <p className="mt-2">{post.content.slice(0, 100)}...</p>
          <Link href={`/posts/${post.id}`} className="text-blue-600">Read more</Link>
        </div>
      ))}

      <div className="flex gap-2 mt-6 justify-center">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-3 py-1 border rounded ${currentPage === i + 1 ? 'bg-blue-600 text-white' : ''}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
