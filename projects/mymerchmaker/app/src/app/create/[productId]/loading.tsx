import { DesignStudioSkeleton } from "@/components/skeletons/DesignStudioSkeleton";

export default function CreateLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <DesignStudioSkeleton />
    </div>
  );
}
