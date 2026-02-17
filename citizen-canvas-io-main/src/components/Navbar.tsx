import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { MapPin, Menu, X, LogOut, User, LayoutDashboard, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";


const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3">
  <img
    src="/green.png"
    alt="Logo"
    className="h-16 w-auto object-contain"
  />
  <span className="text-[#4CAF50] font-extrabold text-xl">
    Clean Street
  </span>
</Link>


        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/community" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Community</Link>
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link>
              <Link to="/report" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Report Issue</Link>
              {user?.role === "admin" && (
                <Link to="/admin" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                  <Shield className="h-3.5 w-3.5" /> Admin
                </Link>
              )}
              <div className="flex items-center gap-2">
                <Link to="/profile">
                  <Button variant="ghost" size="icon"><User className="h-4 w-4" /></Button>
                </Link>
                <Button variant="ghost" size="icon" onClick={handleLogout}><LogOut className="h-4 w-4" /></Button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login"><Button variant="ghost" size="sm">Sign In</Button></Link>
              <Link to="/register"><Button size="sm">Get Started</Button></Link>
            </div>
          )}
        </div>

        {/* Mobile toggle */}
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t bg-card p-4 animate-fade-in">
          <div className="flex flex-col gap-3">
            <Link to="/community" onClick={() => setOpen(false)} className="text-sm font-medium py-2">Community</Link>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" onClick={() => setOpen(false)} className="text-sm font-medium py-2 flex items-center gap-2"><LayoutDashboard className="h-4 w-4" /> Dashboard</Link>
                <Link to="/report" onClick={() => setOpen(false)} className="text-sm font-medium py-2">Report Issue</Link>
                <Link to="/profile" onClick={() => setOpen(false)} className="text-sm font-medium py-2 flex items-center gap-2"><User className="h-4 w-4" /> Profile</Link>
                {user?.role === "admin" && <Link to="/admin" onClick={() => setOpen(false)} className="text-sm font-medium py-2 flex items-center gap-2"><Shield className="h-4 w-4" /> Admin</Link>}
                <Button variant="ghost" onClick={() => { handleLogout(); setOpen(false); }} className="justify-start"><LogOut className="h-4 w-4 mr-2" /> Logout</Button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)}><Button variant="ghost" className="w-full">Sign In</Button></Link>
                <Link to="/register" onClick={() => setOpen(false)}><Button className="w-full">Get Started</Button></Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
