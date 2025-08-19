export interface Issue {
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
}

export const sampleIssues: Issue[] = [
  {
    id: "1",
    title: "Large Pothole on Main Street",
    description: "There's a significant pothole near the intersection of Main Street and Oak Avenue that's causing damage to vehicles and creating a safety hazard for cyclists.",
    category: "Road Infrastructure",
    status: "Open",
    priority: "High",
    upvotes: 23,
    comments: 8,
    location: "Main St & Oak Ave",
    reportedBy: "Sarah Johnson",
    reportedAt: "2 days ago"
  },
  {
    id: "2", 
    title: "Broken Streetlight Creating Safety Concern",
    description: "The streetlight at the corner of Elm Street has been out for over a week, making it dangerous for pedestrians walking at night.",
    category: "Street Lighting",
    status: "In Progress",
    priority: "Medium",
    upvotes: 15,
    comments: 4,
    location: "Elm St & 5th Ave",
    reportedBy: "Mike Chen",
    reportedAt: "5 days ago"
  },
  {
    id: "3",
    title: "Overflowing Garbage Bins in Central Park",
    description: "The trash bins near the playground area are consistently overflowing, attracting pests and creating an unsanitary environment for families.",
    category: "Waste Management",
    status: "Open",
    priority: "Medium",
    upvotes: 31,
    comments: 12,
    location: "Central Park Playground",
    reportedBy: "Lisa Rodriguez",
    reportedAt: "1 day ago"
  },
  {
    id: "4",
    title: "Water Leak on Pine Street Sidewalk",
    description: "There's been a persistent water leak coming from underneath the sidewalk on Pine Street, creating a slip hazard and wasting water.",
    category: "Water Infrastructure",
    status: "Resolved",
    priority: "High",
    upvotes: 18,
    comments: 6,
    location: "Pine St (near #245)",
    reportedBy: "David Thompson",
    reportedAt: "1 week ago"
  },
  {
    id: "5",
    title: "Graffiti on Community Center Wall",
    description: "Vandalism on the east wall of the community center needs to be cleaned to maintain the building's appearance and community pride.",
    category: "Public Property",
    status: "Open",
    priority: "Low",
    upvotes: 7,
    comments: 2,
    location: "Community Center",
    reportedBy: "Anna Martinez",
    reportedAt: "3 days ago"
  },
  {
    id: "6",
    title: "Damaged Playground Equipment",
    description: "The swing set at Riverside Park has a broken chain and the slide has a sharp edge that could injure children. Immediate attention needed.",
    category: "Parks & Recreation",
    status: "In Progress", 
    priority: "High",
    upvotes: 42,
    comments: 15,
    location: "Riverside Park",
    reportedBy: "Tom Wilson",
    reportedAt: "4 days ago"
  }
];

export const issueCategories = [
  "Road Infrastructure",
  "Street Lighting",
  "Waste Management", 
  "Water Infrastructure",
  "Public Property",
  "Parks & Recreation",
  "Traffic & Transportation",
  "Public Safety",
  "Environmental",
  "Other"
];