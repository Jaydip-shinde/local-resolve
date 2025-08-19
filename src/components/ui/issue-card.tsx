import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ChevronUp, MessageSquare, MapPin, Calendar, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface IssueCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  status: "Open" | "In Progress" | "Resolved";
  priority: "Low" | "Medium" | "High";
  upvotes: number;
  comments: number;
  location: string;
  reportedBy: string;
  reportedAt: string;
  imageUrl?: string;
  onUpvote?: () => void;
  hasUpvoted?: boolean;
}

const statusColors = {
  "Open": "bg-civic-orange/10 text-civic-orange border-civic-orange/20",
  "In Progress": "bg-civic-blue/10 text-civic-blue border-civic-blue/20", 
  "Resolved": "bg-civic-green/10 text-civic-green border-civic-green/20"
};

const priorityColors = {
  "Low": "bg-civic-gray/10 text-civic-gray border-civic-gray/20",
  "Medium": "bg-civic-orange/10 text-civic-orange border-civic-orange/20",
  "High": "bg-destructive/10 text-destructive border-destructive/20"
};

export const IssueCard = ({
  id,
  title,
  description,
  category,
  status,
  priority,
  upvotes,
  comments,
  location,
  reportedBy,
  reportedAt,
  imageUrl,
  onUpvote,
  hasUpvoted = false
}: IssueCardProps) => {
  return (
    <Card className="hover:shadow-hover-civic transition-all duration-300 bg-gradient-card border-border/50 group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className={statusColors[status]}>
              {status}
            </Badge>
            <Badge variant="outline" className={priorityColors[priority]}>
              {priority}
            </Badge>
            <Badge variant="outline" className="bg-muted text-muted-foreground">
              {category}
            </Badge>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onUpvote}
            className={cn(
              "flex flex-col items-center p-2 h-auto",
              hasUpvoted && "text-primary bg-primary/5"
            )}
          >
            <ChevronUp className={cn("w-4 h-4", hasUpvoted && "fill-current")} />
            <span className="text-xs font-medium">{upvotes}</span>
          </Button>
        </div>
        
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {imageUrl && (
          <div className="rounded-lg overflow-hidden">
            <img 
              src={imageUrl} 
              alt={title}
              className="w-full h-40 object-cover"
            />
          </div>
        )}
        
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <MapPin className="w-3 h-3" />
              <span>{location}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MessageSquare className="w-3 h-3" />
              <span>{comments}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              <User className="w-3 h-3" />
              <span>{reportedBy}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>{reportedAt}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};