import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, Calendar, TrendingUp, FileJson, FileSpreadsheet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { saveAs } from "file-saver";
import Papa from "papaparse";
import { useState } from "react";

const initialReports = [
  {
    title: "Weekly Website Health Report",
    date: "Jan 15 - Jan 21, 2025",
    type: "Weekly",
    status: "Ready",
    metrics: { performance: 92, accessibility: 84, usability: 88, overall: 87 },
  },
  {
    title: "Monthly Performance Analysis",
    date: "December 2024",
    type: "Monthly",
    status: "Ready",
    metrics: { performance: 89, accessibility: 82, usability: 86, overall: 85 },
  },
  {
    title: "Accessibility Audit Report",
    date: "Jan 10, 2025",
    type: "Audit",
    status: "Ready",
    metrics: { performance: 0, accessibility: 84, usability: 0, overall: 84 },
  },
  {
    title: "Usability Improvements Report",
    date: "Jan 5, 2025",
    type: "Analysis",
    status: "Ready",
    metrics: { performance: 0, accessibility: 0, usability: 88, overall: 88 },
  },
];

const comparisonData = [
  { period: "Current Week", score: 87, change: "+2" },
  { period: "Last Week", score: 85, change: "+1" },
  { period: "2 Weeks Ago", score: 84, change: "-3" },
  { period: "3 Weeks Ago", score: 87, change: "+4" },
];


const Reports = () => {
  const [reports, setReports] = useState(initialReports);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogDetails, setDialogDetails] = useState<any>(null);

  // Generate a new report with random metrics
  const handleGenerateReport = () => {
    const now = new Date();
    const newReport = {
      title: `Generated Report (${now.toLocaleDateString()})`,
      date: now.toLocaleDateString(),
      type: "Generated",
      status: "Ready",
      metrics: {
        performance: Math.floor(Math.random() * 21) + 80, // 80-100
        accessibility: Math.floor(Math.random() * 21) + 80,
        usability: Math.floor(Math.random() * 21) + 80,
        overall: Math.floor(Math.random() * 21) + 80,
      },
    };
    setReports([newReport, ...reports]);
  };

  // Export all reports as CSV
  const handleExportCSV = () => {
    const csv = Papa.unparse(
      reports.map((r) => ({
        Title: r.title,
        Date: r.date,
        Type: r.type,
        Status: r.status,
        Performance: r.metrics.performance,
        Accessibility: r.metrics.accessibility,
        Usability: r.metrics.usability,
        Overall: r.metrics.overall,
      }))
    );
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "reports.csv");
  };

  // Export all reports as JSON
  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(reports, null, 2)], { type: "application/json" });
    saveAs(blob, "reports.json");
  };

  // Download a single report as CSV
  const handleDownloadCSV = (report: any) => {
    const csv = Papa.unparse([
      {
        Title: report.title,
        Date: report.date,
        Type: report.type,
        Status: report.status,
        Performance: report.metrics.performance,
        Accessibility: report.metrics.accessibility,
        Usability: report.metrics.usability,
        Overall: report.metrics.overall,
      },
    ]);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, `${report.title.replace(/\s+/g, "_")}.csv`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold">Reports & Export</h2>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">Generate and download comprehensive website health reports</p>
        </div>
        <Button className="gap-2 w-full sm:w-auto" onClick={handleGenerateReport}>
          <FileText className="h-4 w-4" />
          Generate New Report
        </Button>
      </div>

      {/* Export Options */}
      <Card className="animate-slide-up">
        <CardHeader>
          <CardTitle className="font-heading">Export Current Data</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Button onClick={handleExportCSV} className="gap-2">
              <Download className="h-4 w-4" />
              Export as CSV
            </Button>
            <Button onClick={handleExportJSON} variant="outline" className="gap-2">
              <FileSpreadsheet className="h-4 w-4" />
              Export as JSON
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Export includes all current metrics, charts, and recommendations
          </p>
        </CardContent>
      </Card>

      {/* Recent Reports */}
      <Card className="animate-slide-up" style={{ animationDelay: "100ms" }}>
        <CardHeader>
          <CardTitle className="font-heading">Recent Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reports.map((report, index) => (
              <div key={index} className="p-4 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-heading font-semibold text-lg">{report.title}</h4>
                    <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {report.date}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{report.type}</Badge>
                    <Badge className="bg-success/10 text-success">{report.status}</Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                  {report.metrics.overall > 0 && (
                    <div className="text-center p-3 rounded bg-background">
                      <p className="text-2xl font-heading font-bold">{report.metrics.overall}</p>
                      <p className="text-xs text-muted-foreground mt-1">Overall Score</p>
                    </div>
                  )}
                  {report.metrics.performance > 0 && (
                    <div className="text-center p-3 rounded bg-background">
                      <p className="text-2xl font-heading font-bold text-chart-1">{report.metrics.performance}</p>
                      <p className="text-xs text-muted-foreground mt-1">Performance</p>
                    </div>
                  )}
                  {report.metrics.accessibility > 0 && (
                    <div className="text-center p-3 rounded bg-background">
                      <p className="text-2xl font-heading font-bold text-chart-2">{report.metrics.accessibility}</p>
                      <p className="text-xs text-muted-foreground mt-1">Accessibility</p>
                    </div>
                  )}
                  {report.metrics.usability > 0 && (
                    <div className="text-center p-3 rounded bg-background">
                      <p className="text-2xl font-heading font-bold text-chart-3">{report.metrics.usability}</p>
                      <p className="text-xs text-muted-foreground mt-1">Usability</p>
                    </div>
                  )}
                </div>

                <div className="flex flex-col xs:flex-row gap-2">
                  <Button size="sm" variant="outline" className="gap-2 w-full xs:w-auto" onClick={() => handleDownloadCSV(report)}>
                    <Download className="h-3 w-3" />
                    Download CSV
                  </Button>
                  <Button size="sm" variant="outline" className="w-full xs:w-auto" onClick={() => { setDialogDetails(report); setDialogOpen(true); }}>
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
              <div className="text-xs text-muted-foreground">Date: <span className="font-medium">{dialogDetails.date}</span></div>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge variant="outline">{dialogDetails.type}</Badge>
                <Badge className="bg-success/10 text-success">{dialogDetails.status}</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                <div className="text-center p-2 rounded bg-background">
                  <p className="text-lg font-heading font-bold">{dialogDetails.metrics?.overall}</p>
                  <p className="text-xs text-muted-foreground mt-1">Overall Score</p>
                </div>
                <div className="text-center p-2 rounded bg-background">
                  <p className="text-lg font-heading font-bold text-chart-1">{dialogDetails.metrics?.performance}</p>
                  <p className="text-xs text-muted-foreground mt-1">Performance</p>
                </div>
                <div className="text-center p-2 rounded bg-background">
                  <p className="text-lg font-heading font-bold text-chart-2">{dialogDetails.metrics?.accessibility}</p>
                  <p className="text-xs text-muted-foreground mt-1">Accessibility</p>
                </div>
                <div className="text-center p-2 rounded bg-background">
                  <p className="text-lg font-heading font-bold text-chart-3">{dialogDetails.metrics?.usability}</p>
                  <p className="text-xs text-muted-foreground mt-1">Usability</p>
                </div>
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

      {/* Comparison Report */}
      <Card className="animate-slide-up" style={{ animationDelay: "200ms" }}>
        <CardHeader>
          <CardTitle className="font-heading flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Before/After Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-[500px] w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-heading">Period</th>
                  <th className="text-center py-3 px-4 font-heading">Overall Score</th>
                  <th className="text-center py-3 px-4 font-heading">Change</th>
                  <th className="text-right py-3 px-4 font-heading">Action</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((data, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-3 px-4 font-medium">{data.period}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-2xl font-heading font-bold">{data.score}</span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`font-semibold ${
                          data.change.startsWith("+") ? "text-success" : "text-destructive"
                        }`}
                      >
                        {data.change}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Button size="sm" variant="outline">
                        Compare
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Scheduled Reports */}
      <Card className="animate-slide-up" style={{ animationDelay: "300ms" }}>
        <CardHeader>
          <CardTitle className="font-heading">Scheduled Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: "Weekly Health Report", frequency: "Every Monday 9:00 AM", enabled: true },
              { name: "Monthly Analysis", frequency: "1st of each month", enabled: true },
              { name: "Accessibility Audit", frequency: "Every 2 weeks", enabled: false },
            ].map((scheduled, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <div>
                  <p className="font-medium">{scheduled.name}</p>
                  <p className="text-sm text-muted-foreground">{scheduled.frequency}</p>
                </div>
                <Badge variant={scheduled.enabled ? "default" : "outline"}>
                  {scheduled.enabled ? "Enabled" : "Disabled"}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;
