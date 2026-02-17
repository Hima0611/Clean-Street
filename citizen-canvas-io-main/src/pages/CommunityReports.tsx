import { useState } from "react";
import { motion } from "framer-motion";
import { ThumbsUp, ThumbsDown, MessageCircle, MapPin as MapPinIcon, Filter } from "lucide-react";
import Navbar from "@/components/Navbar";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockIssues, issueTypes, statuses } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";

const CommunityReports = () => {
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [votes, setVotes] = useState<Record<string, { up: number; down: number }>>({});
  const { toast } = useToast();

  const filtered = mockIssues.filter((i) => {
    if (statusFilter !== "all" && i.status !== statusFilter) return false;
    if (typeFilter !== "all" && i.type !== typeFilter) return false;
    return true;
  });

  const vote = (id: string, dir: "up" | "down") => {
    setVotes((prev) => ({
      ...prev,
      [id]: {
        up: (prev[id]?.up || 0) + (dir === "up" ? 1 : 0),
        down: (prev[id]?.down || 0) + (dir === "down" ? 1 : 0),
      },
    }));
    toast({ title: dir === "up" ? "Upvoted! 👍" : "Downvoted", description: "Your vote has been recorded." });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2">Community Reports</h1>
          <p className="text-muted-foreground mb-6">Browse and support civic issues reported by citizens</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8 items-center">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px]"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {statuses.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[160px]"><SelectValue placeholder="Type" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {issueTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((issue, i) => (
            <motion.div
              key={issue.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border bg-card shadow-card hover:shadow-card-hover transition-all duration-300 group overflow-hidden"
            >
              {issue.image && (
                <div className="aspect-video overflow-hidden">
                  <img src={issue.image} alt={issue.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              )}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-semibold text-sm leading-tight group-hover:text-primary transition-colors">{issue.title}</h3>
                  <StatusBadge status={issue.status} />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                  <MapPinIcon className="h-3 w-3" />
                  <span className="truncate">{issue.address}</span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-4">{issue.description}</p>
                <div className="flex items-center gap-2 pt-3 border-t">
                  <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs" onClick={() => vote(issue.id, "up")}>
                    <ThumbsUp className="h-3.5 w-3.5" /> {issue.upvotes + (votes[issue.id]?.up || 0)}
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs" onClick={() => vote(issue.id, "down")}>
                    <ThumbsDown className="h-3.5 w-3.5" /> {issue.downvotes + (votes[issue.id]?.down || 0)}
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs ml-auto">
                    <MessageCircle className="h-3.5 w-3.5" /> {issue.comments}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-lg font-medium">No reports found</p>
            <p className="text-sm mt-1">Try adjusting the filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityReports;
