import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MapPin, Users, TrendingUp, MessageSquare, Plus } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-hero text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.1),transparent_50%)]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Make Your City
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-civic-green-light">
              More Responsive
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Report local issues, track their progress, and collaborate with your community 
            to build better neighborhoods. From potholes to streetlight failures.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/report">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4 h-auto">
                <Plus className="w-5 h-5 mr-2" />
                Report an Issue
              </Button>
            </Link>
            <Link to="/issues">
              <Button size="lg" variant="outline" className="text-lg px-8 py-4 h-auto border-white/30 text-white hover:bg-white/10">
                <MapPin className="w-5 h-5 mr-2" />
                Browse Issues
              </Button>
            </Link>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-civic-green-light" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Location-Based</h3>
              <p className="text-blue-100">Tag issues with GPS precision for accurate reporting</p>
            </div>

            <div className="text-center animate-slide-up" style={{ animationDelay: "0.4s" }}>
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-civic-green-light" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Community Driven</h3>
              <p className="text-blue-100">Upvote and discuss issues with fellow citizens</p>
            </div>

            <div className="text-center animate-slide-up" style={{ animationDelay: "0.6s" }}>
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-civic-green-light" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
              <p className="text-blue-100">Follow issues from report to resolution</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;