import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin as MapPinIcon, Upload, Send, Image } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { issueTypes, priorities } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const ReportIssue = () => {
  const [form, setForm] = useState({ title: "", type: "", priority: "", address: "", description: "" });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    toast({ title: "Issue reported! 🎉", description: "Your report has been submitted and is being reviewed." });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2">Report an Issue</h1>
          <p className="text-muted-foreground mb-8">Help improve your community by reporting civic issues</p>

          <form onSubmit={handleSubmit} className="rounded-2xl border bg-card p-6 md:p-8 shadow-card space-y-6">
            <div className="space-y-1.5">
              <Label htmlFor="title">Issue Title</Label>
              <Input id="title" placeholder="e.g., Broken street light near park" value={form.title} onChange={(e) => update("title", e.target.value)} required />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Issue Type</Label>
                <Select value={form.type} onValueChange={(v) => update("type", v)}>
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    {issueTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Priority</Label>
                <Select value={form.priority} onValueChange={(v) => update("priority", v)}>
                  <SelectTrigger><SelectValue placeholder="Select priority" /></SelectTrigger>
                  <SelectContent>
                    {priorities.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="address">Address / Location</Label>
              <div className="relative">
                <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="address" placeholder="Enter the issue location" value={form.address} onChange={(e) => update("address", e.target.value)} className="pl-10" required />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="desc">Description</Label>
              <Textarea id="desc" placeholder="Describe the issue in detail..." value={form.description} onChange={(e) => update("description", e.target.value)} className="min-h-[120px]" required />
            </div>

            {/* Image upload UI */}
            <div className="space-y-1.5">
              <Label>Attach Photo</Label>
              <div className="border-2 border-dashed rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Image className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-sm font-medium">Click to upload or drag and drop</p>
                  <p className="text-xs">PNG, JPG up to 10MB</p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="space-y-1.5">
              <Label>Pin Location on Map</Label>
              <div className="h-48 rounded-xl bg-muted border flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <MapPinIcon className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Interactive map — coming soon</p>
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full h-11 bg-[#4CAF50] hover:bg-[#3d8b40] border-0 text-white transition-colors"
 disabled={loading}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <Upload className="h-4 w-4 animate-pulse-soft" /> Submitting...
                </span>
              ) : (
                <><Send className="h-4 w-4" /> Submit Report</>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default ReportIssue;
