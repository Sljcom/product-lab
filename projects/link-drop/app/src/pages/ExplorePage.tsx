import { Sidebar } from "@/components/Sidebar";
import { ExploreView } from "@/features/explore/ExploreView";
import { useAuth } from "@/hooks/useAuth";

export function ExplorePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)]">
      {isAuthenticated && <Sidebar />}
      <main className={`flex-1 p-6 ${isAuthenticated ? "lg:ml-64" : ""}`}>
        <div className="mx-auto max-w-4xl">
          <ExploreView />
        </div>
      </main>
    </div>
  );
}
