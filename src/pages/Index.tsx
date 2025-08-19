import Navigation from "@/components/ui/navigation";
import HeroSection from "@/components/ui/hero-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { IssueCard } from "@/components/ui/issue-card";
import { sampleIssues } from "@/data/sampleIssues";
import { Link } from "react-router-dom";
import { MapPin, Users, TrendingUp, ArrowRight, Star, Shield, Clock } from "lucide-react";

const Index = () => {
  // Get featured issues (high priority and high engagement)
  const featuredIssues = sampleIssues
    .filter(issue => issue.upvotes > 15 || issue.priority === "High")
    .slice(0, 3);

  const stats = {
    totalIssues: sampleIssues.length,
    resolvedIssues: sampleIssues.filter(i => i.status === "Resolved").length,
    totalUpvotes: sampleIssues.reduce((sum, issue) => sum + issue.upvotes, 0),
    activeReporters: new Set(sampleIssues.map(i => i.reportedBy)).size
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Making a Real Impact</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our community is actively working together to improve local conditions and quality of life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-civic-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-civic-blue" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{stats.totalIssues}</div>
              <div className="text-sm text-muted-foreground">Issues Reported</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-civic-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-civic-green" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{stats.resolvedIssues}</div>
              <div className="text-sm text-muted-foreground">Issues Resolved</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-civic-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-civic-orange" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{stats.totalUpvotes}</div>
              <div className="text-sm text-muted-foreground">Community Upvotes</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-civic-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-civic-blue" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{stats.activeReporters}</div>
              <div className="text-sm text-muted-foreground">Active Citizens</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Issues */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Featured Issues</h2>
              <p className="text-muted-foreground">High-priority and trending issues in your community</p>
            </div>
            <Link to="/issues">
              <Button variant="outline" className="flex items-center space-x-2">
                <span>View All Issues</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredIssues.map((issue) => (
              <IssueCard key={issue.id} {...issue} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gradient-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">How CivicPulse Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple steps to make your voice heard and create positive change in your community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center border-border/50 shadow-card-civic">
              <CardHeader>
                <div className="w-12 h-12 bg-civic-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-civic-blue">1</span>
                </div>
                <CardTitle className="text-xl">Report an Issue</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Spot a problem in your neighborhood? Report it with photos, location details, and a clear description.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-border/50 shadow-card-civic">
              <CardHeader>
                <div className="w-12 h-12 bg-civic-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-civic-green">2</span>
                </div>
                <CardTitle className="text-xl">Community Engagement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Fellow citizens can upvote, comment, and add additional information to help prioritize important issues.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-border/50 shadow-card-civic">
              <CardHeader>
                <div className="w-12 h-12 bg-civic-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-civic-orange">3</span>
                </div>
                <CardTitle className="text-xl">Track Resolution</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Local authorities review reports and update status as they work to resolve issues in your community.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join your neighbors in building a better community. Every report, every upvote, every comment helps create positive change.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/report">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4 h-auto">
                <MapPin className="w-5 h-5 mr-2" />
                Report Your First Issue
              </Button>
            </Link>
            <Link to="/issues">
              <Button size="lg" variant="outline" className="text-lg px-8 py-4 h-auto border-white/30 text-white hover:bg-white/10">
                <Star className="w-5 h-5 mr-2" />
                Explore Community Issues
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-muted/30 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">CivicPulse</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Empowering communities through civic engagement and transparency.
            </p>
            <p className="text-sm text-muted-foreground">
              © 2024 CivicPulse. Building better communities together.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
