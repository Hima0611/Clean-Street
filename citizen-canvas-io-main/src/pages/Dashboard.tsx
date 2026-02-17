import { motion } from "framer-motion";
import { FileText, Clock, Loader, CheckCircle, Plus, Eye, Activity, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import StatsCard from "@/components/StatsCard";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { mockIssues, recentActivity } from "@/lib/mock-data";
import { useAuth } from "@/hooks/useAuth";

const activityIcons: Record<string, any> = {
  update: Loader,
  comment: Activity,
  resolved: CheckCircle,
  upvote: ArrowUpRight,
};

const Dashboard = () => {
  const { user } = useAuth();
  const pending = mockIssues.filter((i) => i.status === "Pending").length;
  const inProgress = mockIssues.filter((i) => i.status === "In Progress").length;
  const resolved = mockIssues.filter((i) => i.status === "Resolved").length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold">Welcome back, {user?.name?.split(" ")[0] || "Citizen"} 👋</h1>
          <p className="mt-1 text-muted-foreground">Here's what's happening with your reports</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatsCard title="Total Issues" value={mockIssues.length} icon={FileText} color="primary" />
          <StatsCard title="Pending" value={pending} icon={Clock} color="warning" />
          <StatsCard title="In Progress" value={inProgress} icon={Loader} color="info" />
          <StatsCard title="Resolved" value={resolved} icon={CheckCircle} color="success" />
        </div>

        {/* Quick actions + activity */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Quick actions */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-1">
            <div className="rounded-xl border bg-card p-6 shadow-card">
              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Link to="/report">
                  <Button className="w-full h-11 bg-[#4CAF50] hover:bg-[#3d8b40] border-0 text-white transition-colors">
                    <Plus className="h-4 w-4" /> Report New Issue
                  </Button>
                </Link>
                <Link to="/community">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Eye className="h-4 w-4" /> Browse Community
                  </Button>
                </Link>
                <Link to="/profile">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Activity className="h-4 w-4" /> View Profile
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Recent activity */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2">
            <div className="rounded-xl border bg-card p-6 shadow-card">
              <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((item) => {
                  const Icon = activityIcons[item.type] || Activity;
                  return (
                    <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm">{item.text}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recent reports */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-6">
          <div className="rounded-xl border bg-card p-6 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Your Recent Reports</h2>
              <Link to="/community"><Button variant="ghost" size="sm">View All</Button></Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-muted-foreground">
                    <th className="py-3 text-left font-medium">Title</th>
                    <th className="py-3 text-left font-medium hidden sm:table-cell">Type</th>
                    <th className="py-3 text-left font-medium">Status</th>
                    <th className="py-3 text-left font-medium hidden md:table-cell">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {mockIssues.slice(0, 4).map((issue) => (
                    <tr key={issue.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="py-3 font-medium">{issue.title}</td>
                      <td className="py-3 hidden sm:table-cell text-muted-foreground">{issue.type}</td>
                      <td className="py-3"><StatusBadge status={issue.status} /></td>
                      <td className="py-3 hidden md:table-cell text-muted-foreground">{issue.reportedAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
