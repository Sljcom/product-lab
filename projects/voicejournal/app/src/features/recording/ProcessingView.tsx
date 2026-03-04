import Spinner from "@/components/ui/Spinner";

function ProcessingView() {
  return (
    <div className="flex flex-col items-center gap-4 py-16">
      <Spinner size="lg" />
      <div className="text-center">
        <p className="text-lg font-medium text-gray-900">
          Transcribing your thoughts...
        </p>
        <p className="mt-1 text-sm text-gray-500">
          This usually takes a few seconds
        </p>
      </div>
    </div>
  );
}

export default ProcessingView;
