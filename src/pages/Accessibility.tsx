import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, XCircle, AlertCircle, Eye } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const wcagChecklist = [
  { category: "Perceivable", items: [
    { check: "Text alternatives for images", status: "fail", details: "12 images missing alt text" },
    { check: "Captions for video content", status: "pass", details: "All videos have captions" },
    { check: "Adaptable content structure", status: "pass", details: "Semantic HTML used correctly" },
    { check: "Color contrast ratios", status: "attention", details: "3 elements below 4.5:1 ratio" },
  ]},
  { category: "Operable", items: [
    { check: "Keyboard navigation", status: "pass", details: "All interactive elements accessible" },
    { check: "Focus indicators", status: "pass", details: "Clear focus states present" },
    { check: "Skip navigation links", status: "pass", details: "Skip to main content available" },
    { check: "Page titles descriptive", status: "pass", details: "All pages have unique titles" },
  ]},
  { category: "Understandable", items: [
    { check: "Language declared", status: "pass", details: "lang attribute set correctly" },
    { check: "Predictable navigation", status: "pass", details: "Consistent navigation patterns" },
    { check: "Input field labels", status: "attention", details: "2 forms missing labels" },
    { check: "Error identification", status: "pass", details: "Clear error messages present" },
  ]},
  { category: "Robust", items: [
    { check: "Valid HTML markup", status: "pass", details: "No validation errors" },
    { check: "ARIA landmarks used", status: "pass", details: "Proper ARIA roles applied" },
    { check: "Compatible with assistive tech", status: "pass", details: "Tested with screen readers" },
  ]},
];

const contrastIssues = [
  { element: "Button.primary on hero section", current: "3.8:1", required: "4.5:1", priority: "High" },
  { element: "Footer link text", current: "4.2:1", required: "4.5:1", priority: "Medium" },
  { element: "Placeholder text in search", current: "4.1:1", required: "4.5:1", priority: "Medium" },
];

const screenReaderCompat = [
  { reader: "NVDA", version: "2023.1", status: "Excellent", issues: 0 },
  { reader: "JAWS", version: "2023", status: "Good", issues: 2 },
  { reader: "VoiceOver", version: "macOS 13", status: "Excellent", issues: 0 },
  { reader: "TalkBack", version: "Android 13", status: "Good", issues: 1 },
];

const Accessibility = () => {
  const totalChecks = wcagChecklist.reduce((acc, cat) => acc + cat.items.length, 0);
  const passedChecks = wcagChecklist.reduce(
    (acc, cat) => acc + cat.items.filter(item => item.status === "pass").length,
    0
  );
  const complianceScore = Math.round((passedChecks / totalChecks) * 100);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-heading font-bold">Accessibility Audits</h2>
        <p className="text-muted-foreground mt-1">Ensure your website is accessible to all users</p>
      </div>

      {/* Overall Score */}
      <Card className="animate-slide-up">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-heading font-semibold">WCAG 2.1 Compliance Score</h3>
              <p className="text-muted-foreground text-sm">
                {passedChecks} of {totalChecks} checks passed
              </p>
            </div>
            <div className="text-5xl font-heading font-bold text-success">{complianceScore}%</div>
          </div>
          <Progress value={complianceScore} className="mt-4 h-3" />
        </CardContent>
      </Card>

      {/* WCAG Checklist */}
      <div className="space-y-4">
        {wcagChecklist.map((category, catIndex) => (
          <Card key={category.category} className="animate-slide-up" style={{ animationDelay: `${(catIndex + 1) * 100}ms` }}>
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <Eye className="h-5 w-5" />
                {category.category}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {category.items.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                    {item.status === "pass" && <CheckCircle2 className="h-5 w-5 text-success mt-0.5" />}
                    {item.status === "fail" && <XCircle className="h-5 w-5 text-destructive mt-0.5" />}
                    {item.status === "attention" && <AlertCircle className="h-5 w-5 text-warning mt-0.5" />}
                    <div className="flex-1">
                      <p className="font-medium">{item.check}</p>
                      <p className="text-sm text-muted-foreground mt-1">{item.details}</p>
                    </div>
                    <Badge
                      variant={item.status === "pass" ? "outline" : "default"}
                      className={
                        item.status === "pass"
                          ? "bg-success/10 text-success"
                          : item.status === "fail"
                          ? "bg-destructive/10 text-destructive"
                          : "bg-warning/10 text-warning"
                      }
                    >
                      {item.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Contrast Issues */}
      <Card className="animate-slide-up" style={{ animationDelay: "500ms" }}>
        <CardHeader>
          <CardTitle className="font-heading">Color Contrast Issues</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-heading">Element</th>
                  <th className="text-left py-3 px-4 font-heading">Current Ratio</th>
                  <th className="text-left py-3 px-4 font-heading">Required</th>
                  <th className="text-left py-3 px-4 font-heading">Priority</th>
                </tr>
              </thead>
              <tbody>
                {contrastIssues.map((issue, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-3 px-4">{issue.element}</td>
                    <td className="py-3 px-4 font-mono">{issue.current}</td>
                    <td className="py-3 px-4 font-mono">{issue.required}</td>
                    <td className="py-3 px-4">
                      <Badge variant={issue.priority === "High" ? "destructive" : "secondary"}>
                        {issue.priority}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Screen Reader Compatibility */}
      <Card className="animate-slide-up" style={{ animationDelay: "600ms" }}>
        <CardHeader>
          <CardTitle className="font-heading">Screen Reader Compatibility</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {screenReaderCompat.map((reader, index) => (
              <div key={index} className="p-4 rounded-lg bg-muted/50">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium">{reader.reader}</h4>
                    <p className="text-sm text-muted-foreground">{reader.version}</p>
                  </div>
                  <Badge
                    variant={reader.status === "Excellent" ? "outline" : "secondary"}
                    className={reader.status === "Excellent" ? "bg-success/10 text-success" : ""}
                  >
                    {reader.status}
                  </Badge>
                </div>
                <p className="text-sm mt-2">
                  {reader.issues === 0 ? "No issues detected" : `${reader.issues} minor issues found`}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Accessibility;
