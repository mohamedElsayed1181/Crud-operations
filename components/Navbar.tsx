"use client";
import React from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { logoutUser } from "../store/auth/authSlice";
import { useEffect, useState } from "react";
import { FaPlusCircle } from "react-icons/fa";
import { MdWavingHand } from "react-icons/md";
import { FaBookMedical } from "react-icons/fa";
import { useRouter } from "next/router";
export default function Navbar() {
  const currentUser = useSelector((state: RootState) => state.auth.currentUser);
  const users = useSelector((state: RootState) => state.auth.users);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const current = users.find((u) => u.name === currentUser);
    setIsAdmin(current?.role === "admin");
  }, [currentUser, users]);

  const handleLogout = () => {
    dispatch(logoutUser());
    router.push("/login");
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center">
      <Link href="/" className="text-base sm:text-xl font-bold">
        <div className="flex items-center gap-1">
          <FaBookMedical className="text-lg sm:text-xl" />
          Blog App
        </div>
      </Link>

      <div className="flex items-center gap-4">
        {currentUser ? (
          <>
            <Link
              href="/posts/create"
              className="text-sm sm:text-base hover:underline"
            >
              <div className="flex items-center gap-0.5 sm:gap-1">
                <FaPlusCircle className="text-sm sm:text-base" />
                New Post
              </div>
            </Link>

            <span className="text-sm bg-gray-700 px-3 py-1 rounded-full">
              <div className="flex items-center gap-1">
                <MdWavingHand />
                {currentUser}
                {isAdmin && (
                  <span className="ml-2 text-yellow-400">(Admin)</span>
                )}
              </div>
            </span>

            <button
              onClick={handleLogout}
              className="bg-red-600 px-3 py-1 rounded hover:bg-red-700 text-sm"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="hover:underline">
              Login
            </Link>
            <Link href="/register" className="hover:underline">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
