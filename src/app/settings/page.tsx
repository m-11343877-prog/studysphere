// src/app/settings/page.tsx
"use client";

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
import { useSettings } from "@/contexts/settings-context";
import { useTranslation } from "@/hooks/use-translation";

export default function SettingsPage() {
    const { theme, setTheme, language, setLanguage } = useSettings();
    const { t } = useTranslation();

    // A simple mock save function
    const handleSave = () => {
        alert("Preferences saved!");
    };

    return (
        <div className="container mx-auto max-w-3xl px-4 py-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold font-headline">{t('settings.title')}</h1>
                <p className="text-muted-foreground">{t('settings.description')}</p>
            </header>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>{t('settings.general.title')}</CardTitle>
                        <CardDescription>
                            {t('settings.general.description')}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="language" className="flex flex-col space-y-1">
                                <span>{t('settings.general.language.label')}</span>
                                <span className="font-normal leading-snug text-muted-foreground">
                                    {t('settings.general.language.description')}
                                </span>
                            </Label>
                            <Select value={language} onValueChange={(value) => setLanguage(value as 'en' | 'ms' | 'zh' | 'ta')}>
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
                                 <span>{t('settings.general.email_notifications.label')}</span>
                                 <span className="font-normal leading-snug text-muted-foreground">
                                     {t('settings.general.email_notifications.description')}
                                 </span>
                             </Label>
                            <Switch id="email-notifications" defaultChecked />
                         </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>{t('settings.appearance.title')}</CardTitle>
                        <CardDescription>
                            {t('settings.appearance.description')}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="theme" className="flex flex-col space-y-1">
                                <span>{t('settings.appearance.theme.label')}</span>
                                <span className="font-normal leading-snug text-muted-foreground">
                                    {t('settings.appearance.theme.description')}
                                </span>
                            </Label>
                             <Select value={theme} onValueChange={(value) => setTheme(value as 'light' | 'dark' | 'system')}>
                                <SelectTrigger id="theme" className="w-[200px]">
                                    <SelectValue placeholder="Select theme" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="light">{t('settings.appearance.theme.light')}</SelectItem>
                                    <SelectItem value="dark">{t('settings.appearance.theme.dark')}</SelectItem>
                                    <SelectItem value="system">{t('settings.appearance.theme.system')}</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                 <div className="flex justify-end">
                    <Button onClick={handleSave}>{t('settings.save_button')}</Button>
                </div>
            </div>
        </div>
    );
}
