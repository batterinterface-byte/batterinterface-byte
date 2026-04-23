"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Edit, 
  Settings, 
  Mail, 
  MapPin, 
  Calendar, 
  Link as LinkIcon,
  Grid3X3,
  Heart,
  Star,
  Download
} from "lucide-react";
import Link from "next/link";

interface ExtendedUser {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  avatar?: string | null;
  username?: string | null;
}

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const user = session?.user as ExtendedUser | undefined;

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  const stats = [
    { label: "Components", value: "12", icon: Grid3X3 },
    { label: "Likes", value: "234", icon: Heart },
    { label: "Stars", value: "89", icon: Star },
    { label: "Downloads", value: "1.2K", icon: Download },
  ];

  const recentComponents = [
    { id: "1", name: "Modern Button", likes: 45, format: "React" },
    { id: "2", name: "Profile Card", likes: 32, format: "HTML" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <Card className="mb-6">
          <CardHeader className="relative pb-0">
            <div className="absolute right-4 top-4 flex gap-2">
              <Button variant="outline" size="sm">
                <Edit className="mr-2 h-4 w-4" />
                Edit Profile
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:gap-6">
              <Avatar src={user?.avatar || null} fallback={user?.name || "U"} size="xl" className="mb-4 sm:mb-0" />
              <div className="flex-1">
                <CardTitle className="text-2xl">{user?.name || "User"}</CardTitle>
                <CardDescription className="text-base">@{user?.username || "username"}</CardDescription>
                <p className="mt-3 text-gray-700 dark:text-gray-300">
                  Full-stack developer passionate about building great products.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["React", "Next.js", "TypeScript", "Tailwind"].map((skill) => (
                    <span key={skill} className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-600 dark:bg-blue-900 dark:text-blue-400">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-1">
                <Mail className="h-4 w-4" />
                <span>{user?.email}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-1">
                <LinkIcon className="h-4 w-4" />
                <a 
                  href="https://github.com" 
                  className="text-blue-600 hover:underline dark:text-blue-400"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/username
                </a>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>Joined January 2024</span>
              </div>
            </div>

            <div className="mt-6 flex gap-6 border-t border-gray-100 pt-6 dark:border-gray-700">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center gap-2">
                    <Icon className="h-5 w-5 text-gray-500" />
                    <div>
                      <span className="font-bold text-gray-900 dark:text-white">{stat.value}</span>
                      <span className="text-gray-600 dark:text-gray-400"> {stat.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* User's Components */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">My Components</h2>
            <Button>
              <Edit className="mr-2 h-4 w-4" />
              New Component
            </Button>
          </div>
          <div className="space-y-4">
            {recentComponents.map((comp) => (
              <Card key={comp.id} variant="bordered">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{comp.name}</h3>
                      <p className="text-sm text-gray-500">Format: {comp.format}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-gray-600">
                        <Heart className="h-4 w-4" />
                        {comp.likes}
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Export
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}