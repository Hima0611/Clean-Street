import { Issue, User, ActivityItem } from "./types";
import issuePothole from "@/assets/issue-pothole.jpg";
import issueGarbage from "@/assets/issue-garbage.jpg";
import issueStreetlight from "@/assets/issue-streetlight.jpg";
import issueWater from "@/assets/issue-water.jpg";

export const currentUser: User = {
  id: "1",
  name: "Arjun Mehta",
  username: "arjunm",
  email: "arjun@example.com",
  phone: "+91 98765 43210",
  location: "Mumbai, Maharashtra",
  bio: "Civic-minded citizen passionate about clean cities.",
  avatar: "",
  role: "user",
};

export const mockIssues: Issue[] = [
  {
    id: "1",
    title: "Large pothole on MG Road",
    type: "Pothole",
    priority: "High",
    status: "In Progress",
    address: "MG Road, near Central Mall, Mumbai",
    description: "A large pothole has formed causing traffic slowdowns and vehicle damage. Multiple accidents reported in the past week.",
    upvotes: 42,
    downvotes: 3,
    comments: 8,
    reportedBy: "Arjun Mehta",
    reportedAt: "2026-02-05",
    image: issuePothole,
  },
  {
    id: "2",
    title: "Overflowing garbage bin at Sector 5",
    type: "Garbage",
    priority: "Critical",
    status: "Pending",
    address: "Sector 5, Block B, Noida",
    description: "Garbage bin has not been emptied for a week. Foul smell and health hazard for nearby residents.",
    upvotes: 67,
    downvotes: 1,
    comments: 15,
    reportedBy: "Priya Sharma",
    reportedAt: "2026-02-06",
    image: issueGarbage,
  },
  {
    id: "3",
    title: "Broken street light on Park Avenue",
    type: "Street Light",
    priority: "Medium",
    status: "Resolved",
    address: "Park Avenue, Lane 3, Pune",
    description: "Street light has been broken for two weeks making the area unsafe at night.",
    upvotes: 28,
    downvotes: 0,
    comments: 5,
    reportedBy: "Rahul Verma",
    reportedAt: "2026-01-28",
    image: issueStreetlight,
  },
  {
    id: "4",
    title: "Water pipeline leak in Jubilee Hills",
    type: "Water",
    priority: "High",
    status: "In Progress",
    address: "Road No. 10, Jubilee Hills, Hyderabad",
    description: "Major water pipeline leak causing water wastage and road flooding. Residents facing low water pressure.",
    upvotes: 55,
    downvotes: 2,
    comments: 12,
    reportedBy: "Kavitha Reddy",
    reportedAt: "2026-02-03",
    image: issueWater,
  },
  {
    id: "5",
    title: "Illegal construction blocking footpath",
    type: "Encroachment",
    priority: "Medium",
    status: "Pending",
    address: "Gandhi Nagar, Main Road, Bangalore",
    description: "New construction has encroached onto the public footpath forcing pedestrians to walk on the road.",
    upvotes: 33,
    downvotes: 5,
    comments: 7,
    reportedBy: "Suresh Kumar",
    reportedAt: "2026-02-07",
    image: issuePothole,
  },
  {
    id: "6",
    title: "Stray animal menace near school zone",
    type: "Other",
    priority: "High",
    status: "Pending",
    address: "Near DPS School, Vasant Kunj, Delhi",
    description: "Pack of stray dogs roaming near the school entrance. Children and parents feel unsafe.",
    upvotes: 71,
    downvotes: 4,
    comments: 20,
    reportedBy: "Neha Gupta",
    reportedAt: "2026-02-04",
    image: issueGarbage,
  },
];

export const recentActivity: ActivityItem[] = [
  { id: "1", text: "Your pothole report on MG Road was updated to 'In Progress'", time: "2 hours ago", type: "update" },
  { id: "2", text: "New comment on 'Garbage bin at Sector 5'", time: "5 hours ago", type: "comment" },
  { id: "3", text: "Your street light report was marked as 'Resolved'", time: "1 day ago", type: "resolved" },
  { id: "4", text: "15 people upvoted your pothole report", time: "2 days ago", type: "upvote" },
];

export const issueTypes = ["Pothole", "Garbage", "Street Light", "Water", "Encroachment", "Drainage", "Road Damage", "Other"];
export const priorities = ["Low", "Medium", "High", "Critical"];
export const statuses = ["Pending", "In Progress", "Resolved", "Rejected"];
