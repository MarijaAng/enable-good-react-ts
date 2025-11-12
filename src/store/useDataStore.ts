import { create } from "zustand";
import axios from "axios";
import type { User } from "../types/user";
import type { Company } from "../types/company";
import type { Project } from "../types/project";
import type { PostCardProps } from "../types/card";

interface DataState {
  users: User[];
  companies: Company[];
  projects: Project[];
  posts: PostCardProps[];
  addPost: (post: PostCardProps) => void;
  fetchAllData: () => Promise<void>;
}

export const useDataStore = create<DataState>((set) => ({
  users: [],
  companies: [],
  projects: [],
  posts: [],

  fetchAllData: async () => {
    try {
      const [usersRes, companiesRes, projectsRes, postsRes] = await Promise.all(
        [
          axios.get("http://localhost:5000/users"),
          axios.get("http://localhost:5000/companies"),
          axios.get("http://localhost:5000/projects"),
          axios.get("http://localhost:5000/posts"),
        ]
      );

      set({
        users: usersRes.data,
        companies: companiesRes.data,
        projects: projectsRes.data,
        posts: postsRes.data,
      });
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  },

  addPost: async (post) => {
    try {
      const res = await axios.post("http://localhost:5000/posts", post);
      set((state) => ({
        posts: [res.data, ...state.posts],
      }));
    } catch (err) {
      console.error("Error adding post:", err);
    }
  },
}));
