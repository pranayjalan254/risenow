import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Offline - Rise Now",
  description: "You are currently offline",
};

export default function Offline() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">You are offline</h1>
        <p className="text-muted-foreground">
          Please check your internet connection
        </p>
      </div>
    </div>
  );
}
