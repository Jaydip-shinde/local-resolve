import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { IssueCard } from "@/components/ui/issue-card";
import { sampleIssues, issueCategories, Issue } from "@/data/sampleIssues";
import { Search, Filter, MapPin, TrendingUp } from "lucide-react";

const Issues = () => {
  const [issues, setIssues] = useState<Issue[]>(sampleIssues);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("newest");

  const handleUpvote = (issueId: string) => {
    setIssues(prevIssues =>
      prevIssues.map(issue =>
        issue.id === issueId
          ? { ...issue, upvotes: issue.upvotes + 1 }
          : issue
      )
    );
  };

  // Filter and sort issues
  const filteredAndSortedIssues = issues
    .filter(issue => {
      const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           issue.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           issue.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || issue.category === selectedCategory;
      const matchesStatus = selectedStatus === "all" || issue.status === selectedStatus;
      
      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "upvotes":
          return b.upvotes - a.upvotes;
        case "priority":
          const priorityOrder = { "High": 3, "Medium": 2, "Low": 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case "newest":
        default:
          return new Date(b.reportedAt).getTime() - new Date(a.reportedAt).getTime();
      }
    });

  const statusCounts = {
    all: issues.length,
    open: issues.filter(i => i.status === "Open").length,
    "in-progress": issues.filter(i => i.status === "In Progress").length,
    resolved: issues.filter(i => i.status === "Resolved").length
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Community Issues</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse and engage with issues reported by your community members
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-card p-4 rounded-lg border border-border/50 text-center">
            <div className="text-2xl font-bold text-foreground">{statusCounts.all}</div>
            <div className="text-sm text-muted-foreground">Total Issues</div>
          </div>
          <div className="bg-gradient-card p-4 rounded-lg border border-border/50 text-center">
            <div className="text-2xl font-bold text-civic-orange">{statusCounts.open}</div>
            <div className="text-sm text-muted-foreground">Open</div>
          </div>
          <div className="bg-gradient-card p-4 rounded-lg border border-border/50 text-center">
            <div className="text-2xl font-bold text-civic-blue">{statusCounts["in-progress"]}</div>
            <div className="text-sm text-muted-foreground">In Progress</div>
          </div>
          <div className="bg-gradient-card p-4 rounded-lg border border-border/50 text-center">
            <div className="text-2xl font-bold text-civic-green">{statusCounts.resolved}</div>
            <div className="text-sm text-muted-foreground">Resolved</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-gradient-card p-6 rounded-lg border border-border/50 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Search</label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search issues..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Category</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="All categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {issueCategories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Status</label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="Open">Open</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Sort By</label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="upvotes">Most Upvoted</SelectItem>
                  <SelectItem value="priority">Priority</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">
              Showing {filteredAndSortedIssues.length} issues
            </h2>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Filtered by: {selectedCategory !== "all" && selectedCategory}, {selectedStatus !== "all" && selectedStatus}
              </span>
            </div>
          </div>
        </div>

        {/* Issues Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedIssues.map((issue) => (
            <IssueCard
              key={issue.id}
              {...issue}
              onUpvote={() => handleUpvote(issue.id)}
            />
          ))}
        </div>

        {filteredAndSortedIssues.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No issues found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Issues;