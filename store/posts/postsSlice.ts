import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { nanoid } from "nanoid";

interface Comment {
  id: string;
  text: string;
  author: string;
  createdAt: string;
  likes: number;
  dislikes: number;
}

interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  likes: number;
  dislikes: number;
  comments: Comment[];
}

interface PostsState {
  posts: Post[];
}

const initialState: PostsState = {
  posts: [],
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    createPost: (
      state,
      action: PayloadAction<
        Omit<Post, "id" | "createdAt" | "likes" | "dislikes" | "comments">
      >
    ) => {
      const newPost: Post = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        likes: 0,
        dislikes: 0,
        comments: [],
      };
      state.posts.unshift(newPost);
    },

    updatePost: (
      state,
      action: PayloadAction<{ id: string; title: string; content: string }>
    ) => {
      const post = state.posts.find((p) => p.id === action.payload.id);
      if (post) {
        post.title = action.payload.title;
        post.content = action.payload.content;
      }
    },

    deletePost: (state, action: PayloadAction<string>) => {
      state.posts = state.posts.filter((p) => p.id !== action.payload);
    },

    likePost: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((p) => p.id === action.payload);
      if (post) post.likes++;
    },

    dislikePost: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((p) => p.id === action.payload);
      if (post) post.dislikes++;
    },

    addComment: (
      state,
      action: PayloadAction<{ postId: string; text: string; author: string }>
    ) => {
      const post = state.posts.find((p) => p.id === action.payload.postId);
      if (post) {
        post.comments.push({
          id: nanoid(),
          text: action.payload.text,
          author: action.payload.author,
          createdAt: new Date().toISOString(),
          likes: 0,
          dislikes: 0,
        });
      }
    },

    likeComment: (
      state,
      action: PayloadAction<{ postId: string; commentId: string }>
    ) => {
      const post = state.posts.find((p) => p.id === action.payload.postId);
      const comment = post?.comments.find(
        (c) => c.id === action.payload.commentId
      );
      if (comment) comment.likes++;
    },

    dislikeComment: (
      state,
      action: PayloadAction<{ postId: string; commentId: string }>
    ) => {
      const post = state.posts.find((p) => p.id === action.payload.postId);
      const comment = post?.comments.find(
        (c) => c.id === action.payload.commentId
      );
      if (comment) comment.dislikes++;
    },
  },
});

export const {
  createPost,
  updatePost,
  deletePost,
  likePost,
  dislikePost,
  addComment,
  likeComment,
  dislikeComment,
} = postsSlice.actions;

export default postsSlice.reducer;
