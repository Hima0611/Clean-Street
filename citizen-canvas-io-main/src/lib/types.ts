export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  avatar: string;
  role: "user" | "admin";
}

export interface Issue {
  id: string;
  title: string;
  type: string;
  priority: string;
  status: string;
  address: string;
  description: string;
  upvotes: number;
  downvotes: number;
  comments: number;
  reportedBy: string;
  reportedAt: string;
  image: string;
}

export interface ActivityItem {
  id: string;
  text: string;
  time: string;
  type: "update" | "comment" | "resolved" | "upvote";
}
