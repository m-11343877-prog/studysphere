// src/app/people/page.tsx
"use client";

import { useTranslation } from "@/hooks/use-translation";
import { User } from "@/lib/types";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { School, Loader2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { getUsers } from "@/lib/firestore-service";

const UserList = ({ users, loading }: { users: User[], loading: boolean }) => {
    const { t } = useTranslation();
    
    if (loading) {
        return <div className="text-muted-foreground text-center py-8"><Loader2 className="h-6 w-6 animate-spin mx-auto"/></div>
    }

    if (users.length === 0) {
        return <p className="text-muted-foreground text-center py-8">{t('people.no_users')}</p>
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {users.map((user) => (
                <Card key={user.id} className="text-center flex flex-col">
                    <CardHeader className="p-6">
                        <Avatar className="h-24 w-24 mx-auto mb-4 border-4 border-primary/20 shadow-lg">
                            <AvatarImage src={user.avatarUrl} alt={user.displayName} />
                            <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <CardTitle className="font-headline text-xl">{user.displayName}</CardTitle>
                        <p className="text-sm text-muted-foreground">{user.name}</p>
                    </CardHeader>
                    <CardContent className="flex-grow px-6">
                        {user.school && (
                             <div className="flex items-center justify-center gap-2 text-muted-foreground">
                                <School className="h-4 w-4" />
                                <span>{user.school}</span>
                            </div>
                        )}
                    </CardContent>
                    <div className="p-4">
                        <Button variant="outline" asChild>
                           <Link href={`/profile`}>{t('people.view_profile')}</Link>
                        </Button>
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default function PeoplePage() {
  const { t } = useTranslation();
  const [teachers, setTeachers] = useState<User[]>([]);
  const [students, setStudents] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      const allUsers = await getUsers();
      setTeachers(allUsers.filter(u => u.role === 'teacher'));
      setStudents(allUsers.filter(u => u.role === 'student'));
      setLoading(false);
    }
    fetchUsers();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary mb-4">
          {t('people.title')}
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          {t('people.description')}
        </p>
      </header>

      <Tabs defaultValue="teachers">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
          <TabsTrigger value="teachers">{t('people.tabs.teachers')}</TabsTrigger>
          <TabsTrigger value="students">{t('people.tabs.students')}</TabsTrigger>
        </TabsList>
        <TabsContent value="teachers">
            <UserList users={teachers} loading={loading} />
        </TabsContent>
        <TabsContent value="students">
            <UserList users={students} loading={loading} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
