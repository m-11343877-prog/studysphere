// src/app/leaderboard/page.tsx
"use client";

import { useTranslation } from "@/hooks/use-translation";
import { User } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Award, Loader2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEffect, useState } from "react";
import { getUsers } from "@/lib/firestore-service";

const LeaderboardTable = ({ users, loading }: { users: User[], loading: boolean }) => {
  const getRankColor = (rank: number) => {
    if (rank === 1) return "text-yellow-500";
    if (rank === 2) return "text-gray-400";
    if (rank === 3) return "text-yellow-700";
    return "text-muted-foreground";
  };
  const { t } = useTranslation();

  if (loading) {
    return <div className="text-center py-8"><Loader2 className="h-6 w-6 animate-spin mx-auto"/></div>
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[80px] text-center">{t('leaderboard.columns.rank')}</TableHead>
          <TableHead>{t('leaderboard.columns.user')}</TableHead>
          <TableHead className="text-right">{t('leaderboard.columns.points')}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user, index) => (
          <TableRow key={user.id}>
            <TableCell className="text-center">
              <div className="flex justify-center items-center">
                {index < 3 ? (
                  <Trophy className={`h-6 w-6 ${getRankColor(index + 1)}`} />
                ) : (
                  <span className="font-bold text-lg">{index + 1}</span>
                )}
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={user.avatarUrl} alt={user.displayName} />
                  <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{user.displayName}</p>
                  <p className="text-sm text-muted-foreground">{user.name}</p>
                </div>
              </div>
            </TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-2">
                <Award className="h-5 w-5 text-yellow-500" />
                <span className="font-bold text-lg">{user.points.toLocaleString()}</span>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};


export default function LeaderboardPage() {
  const { t } = useTranslation();
  const [teachers, setTeachers] = useState<User[]>([]);
  const [students, setStudents] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
        setLoading(true);
        const allUsers = await getUsers();
        const sortedUsers = [...allUsers].sort((a,b) => b.points - a.points);
        setTeachers(sortedUsers.filter(u => u.role === 'teacher'));
        setStudents(sortedUsers.filter(u => u.role === 'student'));
        setLoading(false);
    }
    fetchUsers();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary mb-4">
          {t('leaderboard.title')}
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          {t('leaderboard.description')}
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>{t('leaderboard.table_title')}</CardTitle>
          <CardDescription>{t('leaderboard.table_description')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="teachers">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="teachers">{t('leaderboard.tabs.teachers')}</TabsTrigger>
              <TabsTrigger value="students">{t('leaderboard.tabs.students')}</TabsTrigger>
            </TabsList>
            <TabsContent value="teachers">
              <LeaderboardTable users={teachers} loading={loading} />
            </TabsContent>
            <TabsContent value="students">
              <LeaderboardTable users={students} loading={loading} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
