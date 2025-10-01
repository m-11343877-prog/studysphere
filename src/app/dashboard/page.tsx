// src/app/dashboard/page.tsx
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, UserPlus, Activity, TrendingUp, BarChart } from "lucide-react";
import { ChartContainer, ChartTooltipContent, ChartTooltip, type ChartConfig } from "@/components/ui/chart"
import { useTranslation } from "@/hooks/use-translation";
import { dummyPosts } from "@/lib/dummy-data";

const newUsersData = [
  { month: "January", newUsers: 65 },
  { month: "February", newUsers: 59 },
  { month: "March", newUsers: 80 },
  { month: "April", newUsers: 81 },
  { month: "May", newUsers: 56 },
  { month: "June", newUsers: 55 },
  { month: "July", newUsers: 40 },
];

const StatCard = ({ title, value, description, icon: Icon }: { title: string, value: string, description: string, icon: React.ElementType }) => {
    return (
        <div className="stat-card relative overflow-hidden rounded-xl p-5 text-white bg-gradient-to-br from-secondary to-accent shadow-lg transition-transform hover:-translate-y-1 hover:shadow-xl">
             <div className="relative z-10">
                <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-medium uppercase tracking-wider">{title}</p>
                    <Icon className="h-6 w-6 text-white/70" />
                </div>
                <p className="text-4xl font-bold">{value}</p>
                <p className="text-xs text-white/80 mt-1">{description}</p>
            </div>
        </div>
    )
}

export default function DashboardPage() {
    const { t } = useTranslation();

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title={t('dashboard.cards.total_users.title')} value="1,254" description={t('dashboard.cards.total_users.description')} icon={Users} />
        <StatCard title={t('dashboard.cards.new_users_month.title')} value="+184" description={t('dashboard.cards.new_users_month.description')} icon={UserPlus} />
        <StatCard title={t('dashboard.cards.total_contributions.title')} value={`${dummyPosts.length}`} description={t('dashboard.cards.total_contributions.description')} icon={TrendingUp} />
        <StatCard title={t('dashboard.cards.active_now.title')} value="+57" description={t('dashboard.cards.active_now.description')} icon={Activity} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('dashboard.chart.title')}</CardTitle>
          <CardDescription>{t('dashboard.chart.description')}</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px]">
             <ResponsiveBarChart data={newUsersData} />
        </CardContent>
      </Card>
    </div>
  );
}

const chartConfig = {
  newUsers: {
    label: "New Users",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

const ResponsiveBarChart = ({data}: {data: any[]}) => {
    return (
        <ChartContainer config={chartConfig} className="h-full w-full">
            <RechartsPrimitive.BarChart data={data} accessibilityLayer>
                <RechartsPrimitive.CartesianGrid vertical={false} />
                <RechartsPrimitive.XAxis
                    dataKey="month"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    tickFormatter={(value) => value.slice(0, 3)}
                />
                <RechartsPrimitive.YAxis />
                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                <RechartsPrimitive.Bar dataKey="newUsers" fill="hsl(var(--accent))" radius={8} />
            </RechartsPrimitive.BarChart>
        </ChartContainer>
    )
}

// Need to import this for the chart
import * as RechartsPrimitive from "recharts"
