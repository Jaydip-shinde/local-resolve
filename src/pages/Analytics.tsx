import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { sampleIssues } from "@/data/sampleIssues";
import { BarChart3, TrendingUp, MapPin, Clock, Users, CheckCircle } from "lucide-react";

const Analytics = () => {
  // Calculate analytics from sample data
  const totalIssues = sampleIssues.length;
  const openIssues = sampleIssues.filter(i => i.status === "Open").length;
  const inProgressIssues = sampleIssues.filter(i => i.status === "In Progress").length;
  const resolvedIssues = sampleIssues.filter(i => i.status === "Resolved").length;
  
  const totalUpvotes = sampleIssues.reduce((sum, issue) => sum + issue.upvotes, 0);
  const totalComments = sampleIssues.reduce((sum, issue) => sum + issue.comments, 0);
  
  // Category breakdown
  const categoryBreakdown = sampleIssues.reduce((acc, issue) => {
    acc[issue.category] = (acc[issue.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Priority breakdown
  const priorityBreakdown = sampleIssues.reduce((acc, issue) => {
    acc[issue.priority] = (acc[issue.priority] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const resolutionRate = Math.round((resolvedIssues / totalIssues) * 100);
  const avgUpvotesPerIssue = Math.round(totalUpvotes / totalIssues);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Community Analytics</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Track civic engagement and issue resolution trends in your community
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-card border-border/50 shadow-card-civic">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Issues</p>
                  <p className="text-3xl font-bold text-foreground">{totalIssues}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-civic-blue" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-border/50 shadow-card-civic">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Resolution Rate</p>
                  <p className="text-3xl font-bold text-civic-green">{resolutionRate}%</p>
                </div>
                <CheckCircle className="w-8 h-8 text-civic-green" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-border/50 shadow-card-civic">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Community Engagement</p>
                  <p className="text-3xl font-bold text-civic-orange">{totalUpvotes}</p>
                  <p className="text-xs text-muted-foreground">Total Upvotes</p>
                </div>
                <Users className="w-8 h-8 text-civic-orange" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-border/50 shadow-card-civic">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg. Upvotes</p>
                  <p className="text-3xl font-bold text-civic-blue">{avgUpvotesPerIssue}</p>
                  <p className="text-xs text-muted-foreground">Per Issue</p>
                </div>
                <TrendingUp className="w-8 h-8 text-civic-blue" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Status Breakdown */}
          <Card className="bg-gradient-card border-border/50 shadow-card-civic">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-civic-blue" />
                <span>Issue Status Breakdown</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Open Issues</span>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="bg-civic-orange/10 text-civic-orange border-civic-orange/20">
                    {openIssues}
                  </Badge>
                  <div className="w-32 bg-muted rounded-full h-2">
                    <div 
                      className="bg-civic-orange h-2 rounded-full" 
                      style={{ width: `${(openIssues / totalIssues) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">In Progress</span>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="bg-civic-blue/10 text-civic-blue border-civic-blue/20">
                    {inProgressIssues}
                  </Badge>
                  <div className="w-32 bg-muted rounded-full h-2">
                    <div 
                      className="bg-civic-blue h-2 rounded-full" 
                      style={{ width: `${(inProgressIssues / totalIssues) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Resolved</span>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="bg-civic-green/10 text-civic-green border-civic-green/20">
                    {resolvedIssues}
                  </Badge>
                  <div className="w-32 bg-muted rounded-full h-2">
                    <div 
                      className="bg-civic-green h-2 rounded-full" 
                      style={{ width: `${(resolvedIssues / totalIssues) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Priority Distribution */}
          <Card className="bg-gradient-card border-border/50 shadow-card-civic">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-civic-orange" />
                <span>Priority Distribution</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(priorityBreakdown).map(([priority, count]) => {
                const percentage = (count / totalIssues) * 100;
                const colorMap = {
                  "High": "bg-destructive",
                  "Medium": "bg-civic-orange", 
                  "Low": "bg-civic-gray"
                };
                
                return (
                  <div key={priority} className="flex items-center justify-between">
                    <span className="text-sm font-medium">{priority} Priority</span>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="bg-muted text-foreground">
                        {count}
                      </Badge>
                      <div className="w-32 bg-muted rounded-full h-2">
                        <div 
                          className={`${colorMap[priority as keyof typeof colorMap]} h-2 rounded-full`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Category Breakdown */}
        <Card className="bg-gradient-card border-border/50 shadow-card-civic">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-civic-green" />
              <span>Issues by Category</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(categoryBreakdown)
                .sort(([,a], [,b]) => b - a)
                .map(([category, count]) => {
                  const percentage = (count / totalIssues) * 100;
                  
                  return (
                    <div key={category} className="p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">{category}</span>
                        <Badge variant="outline" className="bg-background text-foreground">
                          {count}
                        </Badge>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-gradient-primary h-2 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {percentage.toFixed(1)}% of total issues
                      </p>
                    </div>
                  );
                })}
            </div>
          </CardContent>
        </Card>

        {/* Community Engagement Insights */}
        <Card className="mt-8 bg-gradient-card border-border/50 shadow-card-civic">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-civic-blue" />
              <span>Community Engagement Insights</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-civic-blue/5 rounded-lg">
                <div className="text-2xl font-bold text-civic-blue mb-1">{totalComments}</div>
                <div className="text-sm text-muted-foreground">Total Comments</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {(totalComments / totalIssues).toFixed(1)} avg per issue
                </div>
              </div>
              
              <div className="text-center p-4 bg-civic-green/5 rounded-lg">
                <div className="text-2xl font-bold text-civic-green mb-1">
                  {sampleIssues.filter(i => i.upvotes > 20).length}
                </div>
                <div className="text-sm text-muted-foreground">High Impact Issues</div>
                <div className="text-xs text-muted-foreground mt-1">20+ upvotes</div>
              </div>
              
              <div className="text-center p-4 bg-civic-orange/5 rounded-lg">
                <div className="text-2xl font-bold text-civic-orange mb-1">
                  {new Set(sampleIssues.map(i => i.reportedBy)).size}
                </div>
                <div className="text-sm text-muted-foreground">Active Reporters</div>
                <div className="text-xs text-muted-foreground mt-1">Unique contributors</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;