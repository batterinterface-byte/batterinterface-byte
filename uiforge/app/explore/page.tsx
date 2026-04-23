"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { 
  Heart, 
  GitFork, 
  Download as DownloadIcon,
  Eye,
  Code,
  ExternalLink,
  Search,
  Filter,
  Grid3X3,
  List
} from "lucide-react";
import Link from "next/link";

const sampleComponents = [
  {
    id: "1",
    name: "Modern Button",
    description: "A sleek button with gradient background and hover effects",
    author: { name: "Sarah Chen", username: "sarahc", avatar: null },
    tags: ["button", "gradient", "hover"],
    format: "react" as const,
    likes: 234,
    forks: 45,
    thumbnail: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    code: `<button className="...">Click me</button>`
  },
  {
    id: "2",
    name: "Profile Card",
    description: "User profile card with avatar, name, and social links",
    author: { name: "Alex Rivera", username: "alexr", avatar: null },
    tags: ["card", "profile", "social"],
    format: "html" as const,
    likes: 189,
    forks: 32,
    thumbnail: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    code: `<div class="profile-card">...</div>`
  },
  {
    id: "3",
    name: "Notification Badge",
    description: "Animated notification badge with pulse effect",
    author: { name: "Jordan Lee", username: "jordanl", avatar: null },
    tags: ["badge", "notification", "animation"],
    format: "tailwind" as const,
    likes: 156,
    forks: 28,
    thumbnail: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    code: `<span class="badge">3</span>`
  },
  {
    id: "4",
    name: "Search Bar",
    description: "Clean search input with icon and focus ring",
    author: { name: "Maya Patel", username: "mayap", avatar: null },
    tags: ["input", "search", "form"],
    format: "react" as const,
    likes: 312,
    forks: 67,
    thumbnail: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    code: `<input type="search" />`
  },
  {
    id: "5",
    name: "Price Card",
    description: "Pricing table with feature list and CTA button",
    author: { name: "Chris Wong", username: "chrisw", avatar: null },
    tags: ["pricing", "card", "business"],
    format: "html" as const,
    likes: 278,
    forks: 54,
    thumbnail: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    code: `<div class="price-card">...</div>`
  },
  {
    id: "6",
    name: "Loading Spinner",
    description: "Custom SVG spinner with customizable color",
    author: { name: "Sam Taylor", username: "samt", avatar: null },
    tags: ["loading", "svg", "animation"],
    format: "react" as const,
    likes: 445,
    forks: 89,
    thumbnail: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
    code: `<Spinner />`
  },
];

export default function ExplorePage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const allTags = Array.from(new Set(sampleComponents.flatMap(c => c.tags)));

  const filteredComponents = sampleComponents.filter(comp => {
    const matchesSearch = comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         comp.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTags = selectedTags.length === 0 || selectedTags.some(tag => comp.tags.includes(tag));
    return matchesSearch && matchesTags;
  });

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">Explore Components</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Discover and fork UI components from the community
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              placeholder="Search components..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-md border border-gray-300 pl-10 pr-4 py-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Filters
            </Button>
            <div className="flex rounded-md border border-gray-200 dark:border-gray-700">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="icon"
                className="rounded-r-none"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="icon"
                className="rounded-l-none"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Tag Filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`rounded-full px-3 py-1 text-sm transition-colors ${
                selectedTags.includes(tag)
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Components Grid */}
        {viewMode === "grid" ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredComponents.map((comp) => (
              <Card key={comp.id} variant="bordered" className="overflow-hidden group hover:shadow-lg transition-shadow">
                <div 
                  className="h-48 w-full"
                  style={{ background: comp.thumbnail }}
                />
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{comp.name}</CardTitle>
                      <CardDescription className="mt-1">{comp.description}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Avatar src={comp.author.avatar} fallback={comp.author.name} size="sm" />
                    <div>
                      <p className="text-sm font-medium">{comp.author.name}</p>
                      <p className="text-xs text-gray-500">@{comp.author.username}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    {comp.tags.map(tag => (
                      <span key={tag} className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex items-center justify-between border-t border-gray-100 bg-gray-50 px-4 py-3 dark:border-gray-700 dark:bg-gray-800">
                  <div className="flex items-center gap-3">
                    <Button variant="ghost" size="sm" className="gap-1">
                      <Heart className="h-4 w-4" />
                      {comp.likes}
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-1">
                      <GitFork className="h-4 w-4" />
                      {comp.forks}
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-1">
                      <Eye className="h-4 w-4" />
                      Preview
                    </Button>
                  </div>
                  <Link href={`/editor?component=${comp.id}`}>
                    <Button size="sm">
                      <Code className="mr-2 h-4 w-4" />
                      Fork & Edit
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredComponents.map((comp) => (
              <Card key={comp.id} variant="bordered" className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div 
                      className="h-24 w-24 rounded-lg flex-shrink-0"
                      style={{ background: comp.thumbnail }}
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{comp.name}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{comp.description}</p>
                        </div>
                        <span className="rounded-md bg-blue-100 px-2 py-1 text-xs text-blue-600 dark:bg-blue-900 dark:text-blue-400">
                          {comp.format.toUpperCase()}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">
                        <button className="flex items-center gap-1 hover:text-red-500">
                          <Heart className="h-4 w-4" />
                          {comp.likes}
                        </button>
                        <button className="flex items-center gap-1 hover:text-blue-500">
                          <GitFork className="h-4 w-4" />
                          {comp.forks}
                        </button>
                        <span>by {comp.author.name}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <DownloadIcon className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                      <Link href={`/editor?component=${comp.id}`}>
                        <Button size="sm">Edit</Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}