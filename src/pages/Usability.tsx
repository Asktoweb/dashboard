import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MousePointer, Clock, Users, TrendingUp } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const engagementData = [
  { date: "Mon", bounceRate: 42, sessionDuration: 185, clicks: 12 },
  { date: "Tue", bounceRate: 38, sessionDuration: 210, clicks: 15 },
  { date: "Wed", bounceRate: 45, sessionDuration: 165, clicks: 10 },
  { date: "Thu", bounceRate: 35, sessionDuration: 235, clicks: 18 },
  { date: "Fri", bounceRate: 40, sessionDuration: 195, clicks: 14 },
  { date: "Sat", bounceRate: 48, sessionDuration: 150, clicks: 8 },
  { date: "Sun", bounceRate: 43, sessionDuration: 175, clicks: 11 },
];

const usabilityIssues = [
  {
    issue: "Call-to-action button not prominent enough",
    page: "Homepage",
    impact: "High",
    affectedUsers: "45%",
    recommendation: "Increase button size and contrast",
  },
  {
    issue: "Form field labels unclear",
    page: "Contact Page",
    impact: "Medium",
    affectedUsers: "28%",
    recommendation: "Add descriptive placeholder text",
  },
  {
    issue: "Navigation menu difficult on mobile",
    page: "All pages",
    impact: "High",
    affectedUsers: "62%",
    recommendation: "Implement hamburger menu with better touch targets",
  },
  {
    issue: "Search functionality not easily discoverable",
    page: "Header",
    impact: "Medium",
    affectedUsers: "35%",
    recommendation: "Make search icon more prominent",
  },
  {
    issue: "Long paragraphs reduce readability",
    page: "Blog posts",
    impact: "Low",
    affectedUsers: "18%",
    recommendation: "Break content into shorter paragraphs",
  },
];

const heatmapData = {
  clicks: [
    { x: 25, y: 15, intensity: 85 },
    { x: 45, y: 30, intensity: 92 },
    { x: 70, y: 45, intensity: 78 },
    { x: 50, y: 60, intensity: 95 },
    { x: 30, y: 75, intensity: 65 },
  ],
};

const Usability = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-heading font-bold">Usability & Engagement</h2>
        <p className="text-muted-foreground mt-1">Analyze user behavior and identify friction points</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Bounce Rate", value: "39.2%", icon: TrendingUp, change: "-5.3%", positive: true },
          { label: "Avg Session", value: "3m 12s", icon: Clock, change: "+18s", positive: true },
          { label: "Active Users", value: "2,847", icon: Users, change: "+12.4%", positive: true },
          { label: "Click-to-Scroll", value: "1.8", icon: MousePointer, change: "+0.2", positive: true },
        ].map((metric, index) => (
          <Card key={metric.label} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <metric.icon className="h-5 w-5 text-muted-foreground" />
                <span className={`text-sm ${metric.positive ? 'text-success' : 'text-destructive'}`}>
                  {metric.change}
                </span>
              </div>
              <p className="text-2xl font-heading font-bold">{metric.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{metric.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Engagement Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="animate-slide-up" style={{ animationDelay: "400ms" }}>
          <CardHeader>
            <CardTitle className="font-heading">Bounce Rate Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={engagementData}>
                <defs>
                  <linearGradient id="bounceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-5))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--chart-5))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" domain={[0, 100]} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="bounceRate"
                  stroke="hsl(var(--chart-5))"
                  fill="url(#bounceGradient)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="animate-slide-up" style={{ animationDelay: "500ms" }}>
          <CardHeader>
            <CardTitle className="font-heading">Session Duration (seconds)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={engagementData}>
                <defs>
                  <linearGradient id="sessionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="sessionDuration"
                  stroke="hsl(var(--chart-1))"
                  fill="url(#sessionGradient)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Heatmap Preview */}
      <Card className="animate-slide-up" style={{ animationDelay: "600ms" }}>
        <CardHeader>
          <CardTitle className="font-heading">Click Heatmap Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative bg-muted/30 rounded-lg overflow-hidden" style={{ height: "400px" }}>
            <div className="absolute inset-0 bg-gradient-to-br from-background to-muted/50 flex items-center justify-center">
              <p className="text-muted-foreground">Interactive Heatmap Visualization</p>
            </div>
            {heatmapData.clicks.map((click, index) => (
              <div
                key={index}
                className="absolute rounded-full"
                style={{
                  left: `${click.x}%`,
                  top: `${click.y}%`,
                  width: `${click.intensity}px`,
                  height: `${click.intensity}px`,
                  backgroundColor: `hsl(var(--destructive))`,
                  opacity: click.intensity / 150,
                  transform: "translate(-50%, -50%)",
                  animation: "pulse 2s infinite",
                }}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Hotspots indicate areas with highest user interaction. Larger circles represent more clicks.
          </p>
        </CardContent>
      </Card>

      {/* Usability Issues */}
      <Card className="animate-slide-up" style={{ animationDelay: "700ms" }}>
        <CardHeader>
          <CardTitle className="font-heading">Top Usability Issues</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-heading">Issue</th>
                  <th className="text-left py-3 px-4 font-heading">Page</th>
                  <th className="text-left py-3 px-4 font-heading">Impact</th>
                  <th className="text-left py-3 px-4 font-heading">Affected Users</th>
                  <th className="text-left py-3 px-4 font-heading">Recommendation</th>
                </tr>
              </thead>
              <tbody>
                {usabilityIssues.map((issue, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-3 px-4">{issue.issue}</td>
                    <td className="py-3 px-4 text-muted-foreground">{issue.page}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          issue.impact === "High"
                            ? "bg-destructive/10 text-destructive"
                            : issue.impact === "Medium"
                            ? "bg-warning/10 text-warning"
                            : "bg-info/10 text-info"
                        }`}
                      >
                        {issue.impact}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium">{issue.affectedUsers}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{issue.recommendation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Usability;
