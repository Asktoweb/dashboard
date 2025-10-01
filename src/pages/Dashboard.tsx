import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowUp, ArrowDown, TrendingUp, Activity, Eye, Target } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const healthScore = 87;
const metrics = [
  { label: "Performance", score: 92, trend: 5, icon: Activity, color: "text-success" },
  { label: "Accessibility", score: 84, trend: 2, icon: Eye, color: "text-info" },
  { label: "Usability", score: 88, trend: -3, icon: Target, color: "text-warning" },
  { label: "Engagement", score: 85, trend: 7, icon: TrendingUp, color: "text-chart-2" },
];

const trendData = [
  { date: "Mon", score: 82 },
  { date: "Tue", score: 85 },
  { date: "Wed", score: 83 },
  { date: "Thu", score: 88 },
  { date: "Fri", score: 87 },
  { date: "Sat", score: 89 },
  { date: "Sun", score: 87 },
];

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-heading font-bold">Dashboard Overview</h2>
        <p className="text-muted-foreground mt-1">Monitor your website's user experience health at a glance</p>
      </div>

      {/* Health Score */}
      <Card className="animate-slide-up">
        <CardHeader>
          <CardTitle className="font-heading">User Experience Health Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="hsl(var(--muted))"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="hsl(var(--success))"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${(healthScore / 100) * 553} 553`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-5xl font-heading font-bold">{healthScore}</span>
                <span className="text-sm text-muted-foreground">Excellent</span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-sm font-medium mb-4">7-Day Trend</h4>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--success))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--success))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[70, 100]} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="hsl(var(--success))"
                  fill="url(#scoreGradient)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <Card key={metric.label} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="text-3xl font-heading font-bold">{metric.score}</p>
                  <div className="flex items-center gap-1 text-sm">
                    {metric.trend > 0 ? (
                      <ArrowUp className="h-4 w-4 text-success" />
                    ) : (
                      <ArrowDown className="h-4 w-4 text-destructive" />
                    )}
                    <span className={metric.trend > 0 ? "text-success" : "text-destructive"}>
                      {Math.abs(metric.trend)}%
                    </span>
                    <span className="text-muted-foreground">vs last week</span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg bg-${metric.color.replace('text-', '')}/10`}>
                  <metric.icon className={`h-6 w-6 ${metric.color}`} />
                </div>
              </div>
              <Progress value={metric.score} className="mt-4" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Issues */}
      <Card className="animate-slide-up" style={{ animationDelay: "400ms" }}>
        <CardHeader>
          <CardTitle className="font-heading">Priority Issues</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { issue: "Image alt text missing on 12 images", priority: "High", category: "Accessibility" },
              { issue: "Page load time increased by 15%", priority: "Medium", category: "Performance" },
              { issue: "Mobile navigation usability concerns", priority: "Medium", category: "Usability" },
              { issue: "Color contrast ratio below WCAG standards", priority: "High", category: "Accessibility" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                <div className="flex-1">
                  <p className="font-medium">{item.issue}</p>
                  <p className="text-sm text-muted-foreground mt-1">{item.category}</p>
                </div>
                <div
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    item.priority === "High"
                      ? "bg-destructive/10 text-destructive"
                      : "bg-warning/10 text-warning"
                  }`}
                >
                  {item.priority}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
