import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
    return (
        <div className="container mx-auto max-w-3xl px-4 py-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold font-headline">Settings</h1>
                <p className="text-muted-foreground">Manage your account and site settings.</p>
            </header>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>General</CardTitle>
                        <CardDescription>
                            Update your language and notification preferences.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="language" className="flex flex-col space-y-1">
                                <span>Language</span>
                                <span className="font-normal leading-snug text-muted-foreground">
                                    Set your preferred language for the user interface.
                                </span>
                            </Label>
                            <Select defaultValue="en">
                                <SelectTrigger id="language" className="w-[200px]">
                                    <SelectValue placeholder="Select language" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="en">English</SelectItem>
                                    <SelectItem value="ms">Bahasa Melayu</SelectItem>
                                    <SelectItem value="zh">中文</SelectItem>
                                    <SelectItem value="ta">தமிழ்</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <Separator />
                         <div className="flex items-center justify-between">
                             <Label htmlFor="email-notifications" className="flex flex-col space-y-1">
                                 <span>Email Notifications</span>
                                 <span className="font-normal leading-snug text-muted-foreground">
                                     Receive emails about new replies and important updates.
                                 </span>
                             </Label>
                            <Switch id="email-notifications" defaultChecked />
                         </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Appearance</CardTitle>
                        <CardDescription>
                            Customize the look and feel of the application.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="theme" className="flex flex-col space-y-1">
                                <span>Theme</span>
                                <span className="font-normal leading-snug text-muted-foreground">
                                    Choose between light and dark mode.
                                </span>
                            </Label>
                             <Select defaultValue="system">
                                <SelectTrigger id="theme" className="w-[200px]">
                                    <SelectValue placeholder="Select theme" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="light">Light</SelectItem>
                                    <SelectItem value="dark">Dark</SelectItem>
                                    <SelectItem value="system">System</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                 <div className="flex justify-end">
                    <Button>Save Preferences</Button>
                </div>
            </div>
        </div>
    );
}
