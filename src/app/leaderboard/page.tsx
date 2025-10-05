// src/app/leaderboard/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "@/hooks/use-translation";
import { getUsers } from "@/lib/firestore-service";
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
import { Trophy, Award, Loader2, Gift } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const LeaderboardTable = ({ users }: { users: User[] }) => {
  const getRankColor = (rank: number) => {
    if (rank === 1) return "text-yellow-500";
    if (rank === 2) return "text-gray-400";
    if (rank === 3) return "text-yellow-700";
    return "text-muted-foreground";
  };
  const { t } = useTranslation();

  const getReward = (rank: number) => {
    if (rank === 1) return "100 StudyBucks";
    if (rank === 2) return "50 StudyBucks";
    if (rank === 3) return "25 StudyBucks";
    return null;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[80px] text-center">{t('leaderboard.columns.rank')}</TableHead>
          <TableHead>{t('leaderboard.columns.user')}</TableHead>
          <TableHead className="text-center">{t('leaderboard.columns.points')}</TableHead>
          <TableHead className="text-right">Weekly Reward</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user, index) => {
          const rank = index + 1;
          const reward = getReward(rank);
          return (
            <TableRow key={user.id}>
              <TableCell className="text-center">
                <div className="flex justify-center items-center">
                  {rank <= 3 ? (
                    <Trophy className={`h-6 w-6 ${getRankColor(rank)}`} />
                  ) : (
                    <span className="font-bold text-lg">{rank}</span>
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
              <TableCell className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <Award className="h-5 w-5 text-yellow-500" />
                  <span className="font-bold text-lg">{user.points.toLocaleString()}</span>
                </div>
              </TableCell>
              <TableCell className="text-right">
                {reward ? (
                    <div className="flex items-center justify-end gap-2 text-primary">
                        <Gift className="h-5 w-5" />
                        <span className="font-semibold">{reward}</span>
                    </div>
                ) : (
                    <span className="text-muted-foreground">-</span>
                )}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};


export default function LeaderboardPage() {
  const { t } = useTranslation();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
        setLoading(true);
        try {
            const fetchedUsers = await getUsers();
            setUsers(fetchedUsers);
        } catch (error) {
            console.error("Failed to fetch users", error);
        } finally {
            setLoading(false);
        }
    };
    fetchUsers();
  }, []);

  const teachers = users.filter(u => u.role === 'teacher');
  const students = users.filter(u => u.role === 'student');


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
          {loading ? (
             <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : (
            <Tabs defaultValue="teachers">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="teachers">{t('leaderboard.tabs.teachers')}</TabsTrigger>
                <TabsTrigger value="students">{t('leaderboard.tabs.students')}</TabsTrigger>
                </TabsList>
                <TabsContent value="teachers">
                <LeaderboardTable users={teachers} />
                </TabsContent>
                <TabsContent value="students">
                <LeaderboardTable users={students} />
                </TabsContent>
            </Tabs>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
