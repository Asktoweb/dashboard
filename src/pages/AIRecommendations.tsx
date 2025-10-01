import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Download, Image, Zap, Eye, Filter } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { saveAs } from "file-saver";

const recommendations = [
  {
    category: "Performance",
    icon: Zap,
    color: "text-chart-1",
    items: [
      {
        title: "Optimize hero image size",
        description: "The main hero image (hero-banner.jpg) is 2.4MB. Compress to WebP format to reduce size by 70%.",
        impact: "High",
        effort: "Low",
        estimatedImprovement: "+8 performance points",
      },
      {
        title: "Enable lazy loading for images",
        description: "12 images are loaded immediately. Implement lazy loading to improve initial page load time.",
        impact: "High",
        effort: "Medium",
        estimatedImprovement: "+12 performance points",
      },
      {
        title: "Minify CSS and JavaScript",
        description: "Unminified assets detected. Minification can reduce file sizes by approximately 35%.",
        impact: "Medium",
        effort: "Low",
        estimatedImprovement: "+5 performance points",
      },
      {
        title: "Implement browser caching",
        description: "Set cache headers for static assets to reduce repeat load times.",
        impact: "Medium",
        effort: "Low",
        estimatedImprovement: "+4 performance points",
      },
    ],
  },
  {
    category: "Accessibility",
    icon: Eye,
    color: "text-chart-2",
    items: [
      {
        title: "Add alt text to images",
        description: "12 images are missing descriptive alt attributes. This affects screen reader users.",
        impact: "High",
        effort: "Low",
        estimatedImprovement: "+10 accessibility points",
      },
      {
        title: "Increase color contrast on CTA buttons",
        description: "Primary buttons have contrast ratio of 3.8:1. Increase to meet WCAG AA standard of 4.5:1.",
        impact: "High",
        effort: "Low",
        estimatedImprovement: "+6 accessibility points",
      },
      {
        title: "Add ARIA labels to form inputs",
        description: "Contact form inputs lack explicit labels for assistive technologies.",
        impact: "Medium",
        effort: "Low",
        estimatedImprovement: "+5 accessibility points",
      },
    ],
  },
  {
    category: "Usability",
    icon: Filter,
    color: "text-chart-3",
    items: [
      {
        title: "Improve mobile navigation",
        description: "Menu items are too close together on mobile devices. Increase touch target size to minimum 44x44px.",
        impact: "High",
        effort: "Medium",
        estimatedImprovement: "-15% bounce rate",
      },
      {
        title: "Add breadcrumb navigation",
        description: "Users on deep pages have difficulty navigating back. Implement breadcrumb trail.",
        impact: "Medium",
        effort: "Medium",
        estimatedImprovement: "+20% engagement",
      },
      {
        title: "Clarify form error messages",
        description: "Generic error messages confuse users. Provide specific guidance on how to fix errors.",
        impact: "Medium",
        effort: "Low",
        estimatedImprovement: "+10% form completion",
      },
    ],
  },
];

const AIRecommendations = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogDetails, setDialogDetails] = useState<any>(null);

  // Export all recommendations as a .doc file
  const handleExportDoc = () => {
    let docContent = `AI-Powered Recommendations\n\n`;
    recommendations.forEach((cat) => {
      docContent += `Category: ${cat.category}\n`;
      cat.items.forEach((item, idx) => {
        docContent += `  ${idx + 1}. ${item.title}\n`;
        docContent += `     Description: ${item.description}\n`;
        docContent += `     Impact: ${item.impact}\n`;
        docContent += `     Effort: ${item.effort}\n`;
        docContent += `     Estimated Improvement: ${item.estimatedImprovement}\n`;
      });
      docContent += `\n`;
    });
    const blob = new Blob([docContent], { type: "application/msword" });
    saveAs(blob, "ai-recommendations.doc");
  };

  const filteredRecommendations = selectedCategory
    ? recommendations.filter((rec) => rec.category === selectedCategory)
    : recommendations;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold flex items-center gap-2">
            <Sparkles className="h-8 w-8" />
            AI-Powered Recommendations
          </h2>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">Automated insights to improve your website</p>
        </div>
        <Button className="gap-2 w-full sm:w-auto" onClick={handleExportDoc}>
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Category Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-2 w-full">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              size="sm"
            >
              All Categories
            </Button>
            {recommendations.map((rec) => (
              <Button
                key={rec.category}
                variant={selectedCategory === rec.category ? "default" : "outline"}
                onClick={() => setSelectedCategory(rec.category)}
                size="sm"
                className="gap-2"
              >
                <rec.icon className="h-4 w-4" />
                {rec.category}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations by Category */}
      <div className="space-y-6">
        {filteredRecommendations.map((category, catIndex) => (
          <Card key={category.category} className="animate-slide-up" style={{ animationDelay: `${catIndex * 100}ms` }}>
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <category.icon className={`h-6 w-6 ${category.color}`} />
                {category.category} Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {category.items.map((item, index) => (
                  <div key={index} className="p-4 rounded-lg bg-muted/50 border border-border">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <h4 className="font-heading font-semibold text-lg">{item.title}</h4>
                      <div className="flex gap-2 flex-wrap">
                        <Badge
                          variant={item.impact === "High" ? "destructive" : "secondary"}
                          className={item.impact === "High" ? "" : "bg-warning/10 text-warning"}
                        >
                          {item.impact} Impact
                        </Badge>
                        <Badge variant="outline">
                          {item.effort} Effort
                        </Badge>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-3">{item.description}</p>
                    <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-2">
                      <span className="text-sm font-medium text-success">
                        Est. Improvement: {item.estimatedImprovement}
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full xs:w-auto"
                        onClick={() => {
                          setDialogDetails({
                            ...item,
                            category: category.category,
                          });
                          setDialogOpen(true);
                        }}
                      >
                        View Details
                      </Button>
                    </div>
      {/* Details Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md w-full">
          <DialogHeader>
            <DialogTitle>{dialogDetails?.title}</DialogTitle>
          </DialogHeader>
          {dialogDetails && (
            <div className="space-y-2">
              <div className="text-xs text-muted-foreground">Category: <span className="font-medium">{dialogDetails.category}</span></div>
              <div className="text-sm">{dialogDetails.description}</div>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge variant={dialogDetails.impact === "High" ? "destructive" : "secondary"} className={dialogDetails.impact === "High" ? "" : "bg-warning/10 text-warning"}>{dialogDetails.impact} Impact</Badge>
                <Badge variant="outline">{dialogDetails.effort} Effort</Badge>
                <Badge variant="outline" className="text-success">{dialogDetails.estimatedImprovement}</Badge>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Stats */}
      <Card className="animate-slide-up" style={{ animationDelay: "300ms" }}>
        <CardHeader>
          <CardTitle className="font-heading">Recommendation Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Total Recommendations", value: "10", color: "text-foreground" },
              { label: "High Priority", value: "6", color: "text-destructive" },
              { label: "Quick Wins", value: "7", color: "text-success" },
              { label: "Est. Score Gain", value: "+23", color: "text-chart-1" },
            ].map((stat, index) => (
              <div key={index} className="text-center p-4 rounded-lg bg-muted/30">
                <p className={`text-3xl font-heading font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIRecommendations;
