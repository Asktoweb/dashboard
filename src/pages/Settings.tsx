import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Globe, Bell, Mail, Trash2, Plus, Edit2 } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { toast } from "@/components/ui/use-toast";

const initialWebsites = [
  { id: 1, name: "example.com", url: "https://example.com", status: "Active" },
  { id: 2, name: "demo-site.com", url: "https://demo-site.com", status: "Active" },
  { id: 3, name: "test-app.io", url: "https://test-app.io", status: "Paused" },
];

const Settings = () => {
  const { theme, setTheme } = useTheme();
  const [websites, setWebsites] = useState(initialWebsites);
  const [websiteDialogOpen, setWebsiteDialogOpen] = useState(false);
  const [websiteDialogMode, setWebsiteDialogMode] = useState<'add' | 'edit'>("add");
  const [websiteDialogData, setWebsiteDialogData] = useState<any>({ name: '', url: '', status: 'Active', id: null });
  const [account, setAccount] = useState({ name: "John Doe", email: "user@asktoweb.com" });
  const [accountEdit, setAccountEdit] = useState(account);

  // Website dialog handlers
  const openAddWebsite = () => {
    setWebsiteDialogMode('add');
    setWebsiteDialogData({ name: '', url: '', status: 'Active', id: null });
    setWebsiteDialogOpen(true);
  };
  const openEditWebsite = (site: any) => {
    setWebsiteDialogMode('edit');
    setWebsiteDialogData(site);
    setWebsiteDialogOpen(true);
  };
  const handleWebsiteDialogSave = () => {
    if (websiteDialogMode === 'add') {
      setWebsites([{ ...websiteDialogData, id: Date.now() }, ...websites]);
      toast({
        title: "Website added",
        description: `The website '${websiteDialogData.name}' was added successfully.`,
      });
    } else {
      setWebsites(websites.map(w => w.id === websiteDialogData.id ? websiteDialogData : w));
      toast({
        title: "Website updated",
        description: `The website '${websiteDialogData.name}' was updated successfully.`,
      });
    }
    setWebsiteDialogOpen(false);
  };
  const handleDeleteWebsite = (id: number) => {
    const deleted = websites.find(w => w.id === id);
    setWebsites(websites.filter(w => w.id !== id));
    toast({
      title: "Website deleted",
      description: deleted ? `The website '${deleted.name}' was deleted successfully.` : "Website deleted successfully.",
    });
  };

  // Account info handlers
  const handleAccountChange = (e: any) => {
    setAccountEdit({ ...accountEdit, [e.target.name]: e.target.value });
  };
  const handleAccountSave = () => {
    setAccount(accountEdit);
    toast({
      title: "Account updated",
      description: "Your account information was saved successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-heading font-bold">Settings</h2>
        <p className="text-muted-foreground mt-1">Manage your account and monitoring preferences</p>
      </div>

      {/* Site Management */}
      <Card className="animate-slide-up">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-heading flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Monitored Websites
            </CardTitle>
            <Button className="gap-2" onClick={openAddWebsite}>
              <Plus className="h-4 w-4" />
              Add Website
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {websites.map((site) => (
              <div key={site.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-lg bg-muted/50 border border-border">
                <div>
                  <h4 className="font-heading font-semibold">{site.name}</h4>
                  <p className="text-sm text-muted-foreground">{site.url}</p>
                </div>
                <div className="flex flex-row items-center gap-2 sm:gap-3 mt-2 sm:mt-0">
                  <Badge variant={site.status === "Active" ? "default" : "secondary"} className="shrink-0">{site.status}</Badge>
                  <Button size="sm" variant="outline" className="flex-shrink-0" onClick={() => openEditWebsite(site)}>
                    <Edit2 className="h-4 w-4" />
                    <span className="hidden xs:inline ml-1">Edit</span>
                  </Button>
                  <Button size="sm" variant="ghost" className="flex-shrink-0" onClick={() => handleDeleteWebsite(site.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                    <span className="hidden xs:inline ml-1">Delete</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Website Add/Edit Dialog */}
      <Dialog open={websiteDialogOpen} onOpenChange={setWebsiteDialogOpen}>
        <DialogContent className="max-w-md w-full">
          <DialogHeader>
            <DialogTitle>{websiteDialogMode === 'add' ? 'Add Website' : 'Edit Website'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="website-name">Website Name</Label>
              <Input id="website-name" value={websiteDialogData.name} onChange={e => setWebsiteDialogData({ ...websiteDialogData, name: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website-url">Website URL</Label>
              <Input id="website-url" value={websiteDialogData.url} onChange={e => setWebsiteDialogData({ ...websiteDialogData, url: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website-status">Status</Label>
              <select id="website-status" className="w-full p-2 rounded-md border border-input bg-background" value={websiteDialogData.status} onChange={e => setWebsiteDialogData({ ...websiteDialogData, status: e.target.value })}>
                <option value="Active">Active</option>
                <option value="Paused">Paused</option>
              </select>
            </div>
            <Button className="w-full" onClick={handleWebsiteDialogSave}>{websiteDialogMode === 'add' ? 'Add Website' : 'Update Website'}</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Theme Settings */}
      <Card className="animate-slide-up" style={{ animationDelay: "100ms" }}>
        <CardHeader>
          <CardTitle className="font-heading">Appearance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="theme-toggle">Dark Mode</Label>
              <p className="text-sm text-muted-foreground">Toggle between light and dark theme</p>
            </div>
            <Switch
              id="theme-toggle"
              checked={theme === "dark"}
              onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
            />
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card className="animate-slide-up" style={{ animationDelay: "200ms" }}>
        <CardHeader>
          <CardTitle className="font-heading flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="email-alerts">Email Alerts</Label>
              <p className="text-sm text-muted-foreground">Receive email notifications for critical issues</p>
            </div>
            <Switch id="email-alerts" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="weekly-report">Weekly Reports</Label>
              <p className="text-sm text-muted-foreground">Get a weekly summary of your website health</p>
            </div>
            <Switch id="weekly-report" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="anomaly-detection">Anomaly Detection Alerts</Label>
              <p className="text-sm text-muted-foreground">Get notified when sudden performance drops occur</p>
            </div>
            <Switch id="anomaly-detection" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="recommendations">AI Recommendations</Label>
              <p className="text-sm text-muted-foreground">Receive automated improvement suggestions</p>
            </div>
            <Switch id="recommendations" defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Account Settings */}
      <Card className="animate-slide-up" style={{ animationDelay: "300ms" }}>
        <CardHeader>
          <CardTitle className="font-heading flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Account Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="account-email">Email Address</Label>
            <Input id="account-email" name="email" type="email" value={accountEdit.email} onChange={handleAccountChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="account-name">Full Name</Label>
            <Input id="account-name" name="name" type="text" value={accountEdit.name} onChange={handleAccountChange} />
          </div>
          <Button className="mt-4" onClick={handleAccountSave}>Save Changes</Button>
        </CardContent>
      </Card>

      {/* Monitoring Settings */}
      <Card className="animate-slide-up" style={{ animationDelay: "400ms" }}>
        <CardHeader>
          <CardTitle className="font-heading">Monitoring Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="check-frequency">Check Frequency</Label>
            <select id="check-frequency" className="w-full p-2 rounded-md border border-input bg-background">
              <option value="15">Every 15 minutes</option>
              <option value="30">Every 30 minutes</option>
              <option value="60" selected>Every hour</option>
              <option value="360">Every 6 hours</option>
              <option value="1440">Daily</option>
            </select>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="real-time">Real-time Monitoring</Label>
              <p className="text-sm text-muted-foreground">Monitor website health continuously</p>
            </div>
            <Switch id="real-time" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="competitor">Competitor Benchmarking</Label>
              <p className="text-sm text-muted-foreground">Compare your metrics with industry standards</p>
            </div>
            <Switch id="competitor" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
