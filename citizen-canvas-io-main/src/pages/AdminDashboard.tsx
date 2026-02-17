import { useState } from "react";
import { motion } from "framer-motion";
import { LayoutDashboard, FileText, Users, CheckCircle, Clock, Loader, Download, ChevronLeft, ChevronRight, MapPin as MapPinIcon, Home, Settings, LogOut, BarChart3 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import StatusBadge from "@/components/StatusBadge";
import StatsCard from "@/components/StatsCard";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { mockIssues, statuses } from "@/lib/mock-data";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const sidebarLinks = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: FileText, label: "Complaints" },
  { icon: Users, label: "Users" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Settings, label: "Settings" },
];

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [issues, setIssues] = useState(mockIssues);
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const pending = issues.filter((i) => i.status === "Pending").length;
  const inProgress = issues.filter((i) => i.status === "In Progress").length;
  const resolved = issues.filter((i) => i.status === "Resolved").length;

  const updateStatus = (id: string, status: string) => {
    setIssues((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
    setSelectedIssue(null);
    toast({ title: "Status updated", description: `Issue has been marked as "${status}".` });
  };

  const issue = issues.find((i) => i.id === selectedIssue);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-64" : "w-16"} transition-all duration-300 bg-sidebar border-r flex flex-col shrink-0 hidden md:flex`}>
        <div className="p-4 flex items-center gap-2">
          {sidebarOpen && (
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                <MapPinIcon className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-sidebar-foreground">Clean Street</span>
            </Link>
          )}
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="ml-auto text-sidebar-foreground hover:bg-sidebar-accent">
            {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </Button>
        </div>
        <nav className="flex-1 p-2 space-y-1">
          {sidebarLinks.map((link) => (
            <button
              key={link.label}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                link.active ? "bg-sidebar-accent text-sidebar-primary" : "text-sidebar-foreground hover:bg-sidebar-accent"
              }`}
            >
              <link.icon className="h-4 w-4 shrink-0" />
              {sidebarOpen && <span>{link.label}</span>}
            </button>
          ))}
        </nav>
        <div className="p-2 border-t border-sidebar-border">
          <button
            onClick={() => { logout(); navigate("/"); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
          <Link to="/" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors">
            <Home className="h-4 w-4 shrink-0" />
            {sidebarOpen && <span>Back to Site</span>}
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <div className="p-6 md:p-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">Admin Dashboard</h1>
                <p className="text-muted-foreground text-sm mt-1">Manage civic complaints and track resolutions</p>
              </div>
              <Button variant="outline" className="gap-2 hidden sm:flex" onClick={() => toast({ title: "Download started", description: "Report is being generated." })}>
                <Download className="h-4 w-4" /> Export Report
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatsCard title="Total Complaints" value={issues.length} icon={FileText} color="primary" />
              <StatsCard title="Pending" value={pending} icon={Clock} color="warning" />
              <StatsCard title="In Progress" value={inProgress} icon={Loader} color="info" />
              <StatsCard title="Resolved" value={resolved} icon={CheckCircle} color="success" />
            </div>

            {/* Table */}
            <div className="rounded-xl border bg-card shadow-card overflow-hidden">
              <div className="p-4 border-b">
                <h2 className="font-semibold">Complaint Management</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/30">
                      <th className="py-3 px-4 text-left font-medium text-muted-foreground">ID</th>
                      <th className="py-3 px-4 text-left font-medium text-muted-foreground">Title</th>
                      <th className="py-3 px-4 text-left font-medium text-muted-foreground hidden md:table-cell">Type</th>
                      <th className="py-3 px-4 text-left font-medium text-muted-foreground hidden lg:table-cell">Reported By</th>
                      <th className="py-3 px-4 text-left font-medium text-muted-foreground">Status</th>
                      <th className="py-3 px-4 text-left font-medium text-muted-foreground">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {issues.map((issue) => (
                      <tr key={issue.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                        <td className="py-3 px-4 text-muted-foreground">#{issue.id}</td>
                        <td className="py-3 px-4 font-medium max-w-[200px] truncate">{issue.title}</td>
                        <td className="py-3 px-4 text-muted-foreground hidden md:table-cell">{issue.type}</td>
                        <td className="py-3 px-4 text-muted-foreground hidden lg:table-cell">{issue.reportedBy}</td>
                        <td className="py-3 px-4"><StatusBadge status={issue.status} /></td>
                        <td className="py-3 px-4">
                          <Button variant="ghost" size="sm" onClick={() => setSelectedIssue(issue.id)}>Update</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Status update dialog */}
      <Dialog open={!!selectedIssue} onOpenChange={() => setSelectedIssue(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Status</DialogTitle>
          </DialogHeader>
          {issue && (
            <div className="space-y-4">
              <div>
                <p className="font-medium">{issue.title}</p>
                <p className="text-sm text-muted-foreground mt-1">{issue.address}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Change Status:</p>
                <div className="grid grid-cols-2 gap-2">
                  {statuses.map((s) => (
                    <Button
                      key={s}
                      variant={issue.status === s ? "default" : "outline"}
                      size="sm"
                      onClick={() => updateStatus(issue.id, s)}
                      className={issue.status === s ? "gradient-primary border-0 text-primary-foreground" : ""}
                    >
                      {s}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;
