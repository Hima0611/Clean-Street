import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, FileText, Eye, Users, ArrowRight, CheckCircle, Clock, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import heroCity from "@/assets/hero-city.jpg";
import issuePothole from "@/assets/issue-pothole.jpg";
import issueGarbage from "@/assets/issue-garbage.jpg";
import issueStreetlight from "@/assets/issue-streetlight.jpg";
import issueWater from "@/assets/issue-water.jpg";

const steps = [
  { icon: FileText, title: "Report", desc: "Submit civic issues with photos and location details", image: issuePothole },
  { icon: Clock, title: "Track", desc: "Monitor real-time progress and status updates", image: issueStreetlight },
  { icon: TrendingUp, title: "Community Impact", desc: "See collective action driving real change", image: issueGarbage },
];

const stats = [
  { value: "12,400+", label: "Issues Reported" },
  { value: "8,900+", label: "Issues Resolved" },
  { value: "45,000+", label: "Active Citizens" },
  { value: "120+", label: "Cities Covered" },
];

const issueTypes = [
  { title: "Potholes", image: issuePothole, count: 3420 },
  { title: "Garbage", image: issueGarbage, count: 2890 },
  { title: "Street Lights", image: issueStreetlight, count: 1560 },
  { title: "Water Issues", image: issueWater, count: 2130 },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroCity} alt="Clean smart city" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>
        <div className="container relative mx-auto px-4 py-24 md:py-36">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl">
              Make Your City{" "}
              <span className="text-primary">Cleaner & Smarter</span>

            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl max-w-2xl mx-auto leading-relaxed">
              Report civic issues, track resolutions, and collaborate with your community to build better neighborhoods. Your voice drives real change.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/report">
                <Button size="lg" className="gap-2 px-8 h-12 text-base bg-gradient-to-r from-[#4CAF50] to-[#3d8b40] border-0 text-white shadow-lg hover:opacity-90 transition-opacity">

                  <MapPin className="h-5 w-5" /> Report an Issue
                </Button>
              </Link>
              <Link to="/community">
                <Button size="lg" variant="outline" className="gap-2 px-8 h-12 text-base bg-card/80 backdrop-blur-sm">
                  <Eye className="h-5 w-5" /> View Community Reports
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats strip */}
     {/*
 <section className="border-y bg-card">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-2xl md:text-3xl font-bold text-gradient">{s.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>*/}


      {/* Issue Types Gallery */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold">What We Track</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Common civic issues reported by citizens like you</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {issueTypes.map((type, i) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-2xl border bg-card shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden"
              >
                <div className="aspect-square overflow-hidden">
                  <img src={type.image} alt={type.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-semibold">{type.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{type.count.toLocaleString()} reported</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold">How It Works</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Three simple steps to make your city better</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative rounded-2xl border bg-card p-6 text-center shadow-card hover:shadow-card-hover transition-all duration-300 group"
              >
                <div className="aspect-video rounded-xl overflow-hidden mb-5">
                  <img src={step.image} alt={step.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <span className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">{i + 1}</span>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <img src={heroCity} alt="Smart city" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#4CAF50] to-[#3d8b40] opacity-90" />

            <div className="relative p-10 md:p-16 text-center text-primary-foreground">
              <Users className="mx-auto h-12 w-12 mb-6 opacity-80" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the Movement</h2>
              <p className="mb-8 text-lg opacity-90 max-w-xl mx-auto">Be part of a growing community making cities safer, cleaner, and more livable for everyone.</p>
              <Link to="/register">
                <Button size="lg" variant="secondary" className="gap-2 h-12 px-8 text-base font-semibold">
                  Get Started <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-10">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <img
  src="/green.png"
  alt="Logo"
  className="h-16 w-auto object-contain"
/>

            <span className="text-[#4CAF50] font-bold">
  Clean Street
</span>

          </div>
          <p className="text-sm text-muted-foreground">© 2026 Clean Street. Making cities better, together.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
