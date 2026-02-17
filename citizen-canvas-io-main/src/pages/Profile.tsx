import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, MapPin as MapPinIcon, FileText, Lock, Camera } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    location: user?.location || "",
    bio: user?.bio || "",
  });
  const [pwForm, setPwForm] = useState({ current: "", newPw: "", confirm: "" });

  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSave = () => {
    toast({ title: "Profile updated", description: "Your changes have been saved." });
  };

  const handlePasswordChange = () => {
    if (pwForm.newPw.length < 6) {
      toast({ title: "Error", description: "Password must be at least 6 characters.", variant: "destructive" });
      return;
    }
    if (pwForm.newPw !== pwForm.confirm) {
      toast({ title: "Error", description: "Passwords do not match.", variant: "destructive" });
      return;
    }
    toast({ title: "Password changed", description: "Your password has been updated." });
    setPwForm({ current: "", newPw: "", confirm: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-8">Profile Settings</h1>

          {/* Avatar */}
          <div className="flex items-center gap-6 mb-8">
            <div className="relative group">
              <div className="h-20 w-20 rounded-full bg-[#4CAF50] flex items-center justify-center text-primary-foreground text-2xl font-bold">
                {(user?.name || "U")[0]}
              </div>
              <button className="absolute inset-0 rounded-full bg-foreground/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="h-5 w-5 text-primary-foreground" />
              </button>
            </div>
            <div>
              <h2 className="text-xl font-semibold">{user?.name || "User"}</h2>
              <p className="text-sm text-muted-foreground">@{user?.username || "user"}</p>
            </div>
          </div>

          {/* Profile form */}
          <div className="rounded-2xl border bg-card p-6 shadow-card space-y-5 mb-6">
            <h3 className="font-semibold flex items-center gap-2"><User className="h-4 w-4" /> Personal Information</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Full Name</Label>
                <Input value={form.name} onChange={(e) => update("name", e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input value={form.email} onChange={(e) => update("email", e.target.value)} className="pl-10" />
                </div>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Location</Label>
              <div className="relative">
                <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input value={form.location} onChange={(e) => update("location", e.target.value)} className="pl-10" placeholder="Your city" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Bio</Label>
              <div className="relative">
                <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Textarea value={form.bio} onChange={(e) => update("bio", e.target.value)} className="pl-10 min-h-[80px]" placeholder="Tell us about yourself" />
              </div>
            </div>
            <Button onClick={handleSave} className="w-full h-11 bg-[#4CAF50] hover:bg-[#3d8b40] border-0 text-white transition-colors"
>Save Changes</Button>
          </div>

          {/* Password */}
          <div className="rounded-2xl border bg-card p-6 shadow-card space-y-5">
            <h3 className="font-semibold flex items-center gap-2"><Lock className="h-4 w-4" /> Change Password</h3>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Current Password</Label>
                <Input type="password" value={pwForm.current} onChange={(e) => setPwForm((p) => ({ ...p, current: e.target.value }))} />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>New Password</Label>
                  <Input type="password" value={pwForm.newPw} onChange={(e) => setPwForm((p) => ({ ...p, newPw: e.target.value }))} />
                </div>
                <div className="space-y-1.5">
                  <Label>Confirm Password</Label>
                  <Input type="password" value={pwForm.confirm} onChange={(e) => setPwForm((p) => ({ ...p, confirm: e.target.value }))} />
                </div>
              </div>
            </div>
            <Button onClick={handlePasswordChange} variant="outline">Update Password</Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
