import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Bar, BarChart } from "recharts";
import { Activity, Clock, Zap, Server } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const pageLoadData = [
  { time: "00:00", load: 1.2, response: 0.3 },
  { time: "04:00", load: 1.5, response: 0.4 },
  { time: "08:00", load: 2.1, response: 0.6 },
  { time: "12:00", load: 2.8, response: 0.8 },
  { time: "16:00", load: 2.3, response: 0.5 },
  { time: "20:00", load: 1.8, response: 0.4 },
];

const deviceData = [
  { device: "Desktop", score: 95 },
  { device: "Mobile", score: 82 },
  { device: "Tablet", score: 88 },
];

const browserData = [
  { browser: "Chrome", score: 93 },
  { browser: "Firefox", score: 91 },
  { browser: "Safari", score: 89 },
  { browser: "Edge", score: 92 },
];

const coreWebVitals = [
  { name: "LCP (Largest Contentful Paint)", value: "1.8s", target: "2.5s", score: 92, color: "success" },
  { name: "FID (First Input Delay)", value: "45ms", target: "100ms", score: 95, color: "success" },
  { name: "CLS (Cumulative Layout Shift)", value: "0.05", target: "0.1", score: 90, color: "success" },
  { name: "TTFB (Time to First Byte)", value: "320ms", target: "600ms", score: 88, color: "success" },
];

const Performance = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-heading font-bold">Performance Monitoring</h2>
        <p className="text-muted-foreground mt-1">Track loading times, responsiveness, and technical metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Avg Page Load", value: "2.1s", icon: Clock, change: "-12%" },
          { label: "Response Time", value: "450ms", icon: Zap, change: "-8%" },
          { label: "Uptime", value: "99.9%", icon: Server, change: "+0.1%" },
          { label: "Performance Score", value: "92", icon: Activity, change: "+5%" },
        ].map((metric, index) => (
          <Card key={metric.label} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <metric.icon className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm text-success">{metric.change}</span>
              </div>
              <p className="text-2xl font-heading font-bold">{metric.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{metric.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Core Web Vitals */}
      <Card className="animate-slide-up" style={{ animationDelay: "400ms" }}>
        <CardHeader>
          <CardTitle className="font-heading">Core Web Vitals</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {coreWebVitals.map((vital) => (
              <div key={vital.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{vital.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Current: <span className="font-semibold">{vital.value}</span> | Target: {vital.target}
                    </p>
                  </div>
                  <span className="text-2xl font-heading font-bold text-success">{vital.score}</span>
                </div>
                <Progress value={vital.score} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Load Time Trends */}
      <Card className="animate-slide-up" style={{ animationDelay: "500ms" }}>
        <CardHeader>
          <CardTitle className="font-heading">Page Load Time & Response (24h)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={pageLoadData}>
              <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" label={{ value: 'Seconds', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="load"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                name="Page Load Time"
              />
              <Line
                type="monotone"
                dataKey="response"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                name="Response Time"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Device & Browser Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="animate-slide-up" style={{ animationDelay: "600ms" }}>
          <CardHeader>
            <CardTitle className="font-heading">Device Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={deviceData}>
                <XAxis dataKey="device" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="hsl(var(--chart-3))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="animate-slide-up" style={{ animationDelay: "700ms" }}>
          <CardHeader>
            <CardTitle className="font-heading">Browser Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={browserData}>
                <XAxis dataKey="browser" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Performance;
