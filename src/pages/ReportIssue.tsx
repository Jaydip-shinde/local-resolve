import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { issueCategories } from "@/data/sampleIssues";
import { MapPin, Camera, Send, AlertCircle, CheckCircle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const ReportIssue = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    priority: "",
    location: "",
    image: null as File | null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, image: e.target.files![0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast({
      title: "Issue Reported Successfully!",
      description: "Your issue has been submitted and will be reviewed by local authorities.",
    });

    // Reset form
    setFormData({
      title: "",
      description: "",
      category: "",
      priority: "",
      location: "",
      image: null
    });

    setIsSubmitting(false);
  };

  const isFormValid = formData.title && formData.description && formData.category && formData.location;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Report an Issue</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Help improve your community by reporting local issues. Your report will be reviewed and addressed by the appropriate authorities.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Info Card */}
          <Card className="bg-civic-blue-light/10 border-civic-blue/20 mb-8">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-civic-blue mt-0.5" />
                <div>
                  <h3 className="font-semibold text-civic-blue mb-1">Reporting Guidelines</h3>
                  <ul className="text-sm text-civic-blue/80 space-y-1">
                    <li>• Be specific and provide clear details about the issue</li>
                    <li>• Include exact location information when possible</li>
                    <li>• Attach photos if they help illustrate the problem</li>
                    <li>• Select appropriate category and priority level</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Report Form */}
          <Card className="bg-gradient-card border-border/50 shadow-card-civic">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">Issue Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Title */}
                <div>
                  <Label htmlFor="title" className="text-sm font-medium text-foreground">
                    Issue Title *
                  </Label>
                  <Input
                    id="title"
                    placeholder="Brief, descriptive title of the issue"
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    required
                    className="mt-1"
                  />
                </div>

                {/* Description */}
                <div>
                  <Label htmlFor="description" className="text-sm font-medium text-foreground">
                    Description *
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Provide detailed information about the issue, including any safety concerns or impact on the community"
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    required
                    rows={4}
                    className="mt-1"
                  />
                </div>

                {/* Category and Priority */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-foreground">Category *</Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select issue category" />
                      </SelectTrigger>
                      <SelectContent>
                        {issueCategories.map(category => (
                          <SelectItem key={category} value={category}>{category}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-foreground">Priority Level</Label>
                    <Select value={formData.priority} onValueChange={(value) => handleInputChange("priority", value)}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low - Minor inconvenience</SelectItem>
                        <SelectItem value="Medium">Medium - Moderate concern</SelectItem>
                        <SelectItem value="High">High - Safety risk or urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <Label htmlFor="location" className="text-sm font-medium text-foreground">
                    Location *
                  </Label>
                  <div className="relative mt-1">
                    <MapPin className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="location"
                      placeholder="Street address, intersection, or landmark"
                      value={formData.location}
                      onChange={(e) => handleInputChange("location", e.target.value)}
                      required
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Image Upload */}
                <div>
                  <Label className="text-sm font-medium text-foreground">
                    Photo (Optional)
                  </Label>
                  <div className="mt-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label
                      htmlFor="image-upload"
                      className="cursor-pointer flex items-center justify-center w-full p-6 border-2 border-dashed border-border rounded-lg hover:border-primary/50 transition-colors"
                    >
                      <div className="text-center">
                        <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-foreground">
                          {formData.image ? formData.image.name : "Click to upload a photo"}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Photos help authorities understand the issue better
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <Button
                    type="submit"
                    disabled={!isFormValid || isSubmitting}
                    className="w-full text-lg py-6 h-auto"
                    size="lg"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Submitting Report...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Send className="w-5 h-5" />
                        <span>Submit Issue Report</span>
                      </div>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Success Message */}
          <Card className="mt-8 bg-civic-green-light/10 border-civic-green/20">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-civic-green mt-0.5" />
                <div>
                  <h3 className="font-semibold text-civic-green mb-1">What happens next?</h3>
                  <ul className="text-sm text-civic-green/80 space-y-1">
                    <li>• Your report will be reviewed and categorized by our team</li>
                    <li>• Relevant authorities will be notified and assigned to address the issue</li>
                    <li>• You can track the progress on the Issues page</li>
                    <li>• Community members can upvote and comment on your report</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ReportIssue;