"use client";

import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { redirect, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      redirect("/dashboard");
    }
  }, [isAuthenticated, isLoading]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-3xl p-8 md:p-12">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">Shadcn Admin</h1>
            <p className="text-muted-foreground text-lg">
              Production-ready admin dashboard powered by Next.js, Shadcn/UI and Better-Auth
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Core Technology</h3>
              <ul className="text-muted-foreground space-y-1">
                <li>• Next.js 14 with App Router</li>
                <li>• Shadcn/UI components</li>
                <li>• Tailwind CSS</li>
                <li>• PostgreSQL database</li>
                <li>• Better-Auth authentication</li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Key Features</h3>
              <ul className="text-muted-foreground space-y-1">
                <li>• User authentication flows</li>
                <li>• Interactive charts and data tables</li>
                <li>• Dark/light theme support</li>
                <li>• Responsive design</li>
                <li>• Customizable appearance</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-4">
            <Button 
              onClick={() => router.push("/sign-in")}
              className="w-full md:w-auto"
            >
              登录后台
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
