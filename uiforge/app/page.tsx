import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/layout/logo";
import { 
  Zap, 
  Palette, 
  Code2, 
  Download, 
  ArrowRight,
  FileCode,
  Layers,
  Sparkles
} from "lucide-react";

export default function HomePage() {
  const features = [
    {
      icon: Palette,
      title: "Visual Editor",
      description: "Drag, drop, and style components with our intuitive live editor. No coding required to get started.",
    },
    {
      icon: Code2,
      title: "Real-Time Code",
      description: "See your changes instantly reflected in the code panel. Export clean, production-ready code.",
    },
    {
      icon: Layers,
      title: "Component Library",
      description: "Browse thousands of community-crafted components. Fork, customize, and make them yours.",
    },
    {
      icon: Download,
      title: "Multi-Format Export",
      description: "Export to HTML, React, Tailwind CSS, or Android XML. One design, endless possibilities.",
    },
    {
      icon: Sparkles,
      title: "SVG Icon Editor",
      description: "Create and edit SVG icons visually. Upload, modify, and export as React components.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Built on Next.js 16 with Turbopack. Instant previews, blazing-fast performance.",
    },
  ];

  const stats = [
    { label: "Components", value: "10K+" },
    { label: "Icons", value: "5K+" },
    { label: "Export Downloads", value: "100K+" },
    { label: "Community Members", value: "5K+" },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50/50 via-white to-purple-50/50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-32 left-10 h-96 w-96 rounded-full bg-blue-400 blur-3xl filter"></div>
          <div className="absolute bottom-32 right-10 h-96 w-96 rounded-full bg-purple-400 blur-3xl filter"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <div className="mb-8">
              <Logo size="lg" />
            </div>
            <h1 className="mb-6 max-w-4xl text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
              Craft Beautiful UI
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Without Writing Code
              </span>
            </h1>
            <p className="mb-8 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
              UIForge is a visual design platform that lets you create, customize, and export UI components, 
              icons, and layouts. Drag, drop, tweak, and get production-ready code in seconds.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/editor">
                <Button size="lg" className="gap-2">
                  Start Creating
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/explore">
                <Button variant="outline" size="lg">
                  Explore Gallery
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-gray-200 bg-white py-12 dark:border-gray-700 dark:bg-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">{stat.value}</div>
                <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
              Everything You Need to Build Fast
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-300">
              From idea to production code — all in one platform. No design skills required.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} variant="elevated" className="group hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="mb-4 inline-flex rounded-lg bg-gradient-to-br from-blue-100 to-purple-100 p-3 dark:from-blue-900 dark:to-purple-900">
                      <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-gray-200 bg-gray-50 py-24 dark:border-gray-700 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">
              How UIForge Works
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600 dark:bg-blue-900 dark:text-blue-400">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Choose or Create</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Browse our library or start from scratch with the visual editor.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 text-2xl font-bold text-purple-600 dark:bg-purple-900 dark:text-purple-400">
                2
              </div>
              <h3 className="mb-2 text-xl font-semibold">Customize</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Adjust colors, spacing, fonts, and more with real-time preview.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-2xl font-bold text-green-600 dark:bg-green-900 dark:text-green-400">
                3
              </div>
              <h3 className="mb-2 text-xl font-semibold">Export & Use</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Download clean code in your preferred format and drop it into your project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-16 text-center shadow-xl">
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              Ready to Build Something Beautiful?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-blue-100">
              Join thousands of developers and designers creating UIs faster than ever.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/editor">
                <Button size="lg" variant="secondary" className="gap-2">
                  <FileCode className="h-4 w-4" />
                  Open Editor
                </Button>
              </Link>
              <Link href="/explore">
                <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                  Browse Components
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-12 dark:border-gray-700 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Logo size="md" />
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            © 2024 UIForge. Crafted with ❤️ for designers and developers.
          </p>
          <div className="mt-4 flex justify-center gap-4">
            <Link href="#" className="text-sm text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
              Documentation
            </Link>
            <Link href="#" className="text-sm text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
              GitHub
            </Link>
            <Link href="#" className="text-sm text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
              Community
            </Link>
            <Link href="#" className="text-sm text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}