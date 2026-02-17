import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { MapPin, Mail, Lock, User, Phone, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const Register = () => {
  const [form, setForm] = useState({ name: "", username: "", email: "", phone: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const ok = register({ ...form, location: "", bio: "", avatar: "", role: "user", id: "2" } as any);
    setLoading(false);
    if (ok) {
      toast({ title: "Account created!", description: "Welcome to Clean Street." });
      navigate("/dashboard");
    } else {
      toast({ title: "Registration failed", description: "Please check your details.", variant: "destructive" });
    }
  };

  const fields = [
    { key: "name", label: "Full Name", icon: User, type: "text", placeholder: "John Doe" },
    { key: "username", label: "Username", icon: User, type: "text", placeholder: "johndoe" },
    { key: "email", label: "Email", icon: Mail, type: "email", placeholder: "you@example.com" },
    { key: "phone", label: "Phone", icon: Phone, type: "tel", placeholder: "+91 98765 43210" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-10">
      <div className="absolute inset-0 gradient-hero opacity-[0.03]" />
      <div className="w-full max-w-md relative">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <img
  src="/green.png"
  alt="Logo"
  className="h-16 w-auto object-contain"
/>

            <span className="text-2xl font-bold text-[#4CAF50]">
  Clean Street
</span>

          </Link>
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Join the civic community</p>
        </div>
        <form onSubmit={handleSubmit} className="rounded-2xl border bg-card p-8 shadow-card space-y-4">
          {fields.map((f) => (
            <div key={f.key} className="space-y-1.5">
              <Label htmlFor={f.key}>{f.label}</Label>
              <div className="relative">
                <f.icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id={f.key} type={f.type} placeholder={f.placeholder} value={(form as any)[f.key]} onChange={(e) => update(f.key, e.target.value)} className="pl-10" required />
              </div>
            </div>
          ))}
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="password" type={showPw ? "text" : "password"} placeholder="Min 6 characters" value={form.password} onChange={(e) => update("password", e.target.value)} className="pl-10 pr-10" required minLength={6} />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <Button type="submit" className="w-full h-11 bg-[#4CAF50] hover:bg-[#3d8b40] border-0 text-white transition-colors"
 disabled={loading}>
            {loading ? <span className="animate-pulse-soft">Creating account...</span> : "Create Account"}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
