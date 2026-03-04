"use client";

import { useState } from "react";
import { useTailoring } from "@/hooks/useTailoring";
import ResumeUploader from "./ResumeUploader";
import JobDescInput from "./JobDescInput";
import MatchScore from "./MatchScore";
import TailoredResult from "./TailoredResult";
import KeywordBreakdown from "./KeywordBreakdown";
import DownloadButtons from "./DownloadButtons";
import UpgradePrompt from "./UpgradePrompt";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";

function TailorTool() {
  const {
    status,
    resumeText,
    jobDescription,
    extractedKeywords,
    originalScore,
    tailoredScore,
    tailoredText,
    keywords,
    error,
    setResumeText,
    setJobDescription,
    parseResume,
    tailor,
    reset,
  } = useTailoring();

  const [showUpgrade, setShowUpgrade] = useState(false);

  const handleJobSubmit = (jd: string) => {
    setJobDescription(jd);
  };

  const isResumeReady = resumeText !== null;
  const isJdReady = jobDescription !== null;
  const isComplete = status === "complete" && tailoredText !== null;

  return (
    <div className="space-y-8">
      {/* Step 1: Upload Resume */}
      <ResumeUploader
        onParsed={(text) => setResumeText(text)}
        parseResume={parseResume}
        isLoading={status === "parsing"}
      />

      {isResumeReady && (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3">
          <p className="text-sm font-medium text-green-700">
            Resume loaded ({resumeText.length.toLocaleString()} characters)
          </p>
        </div>
      )}

      {/* Step 2: Job Description */}
      {isResumeReady && (
        <JobDescInput
          onSubmit={handleJobSubmit}
          extractedKeywords={extractedKeywords}
          disabled={status === "tailoring"}
        />
      )}

      {/* Tailor Button */}
      {isResumeReady && isJdReady && !isComplete && (
        <div className="text-center">
          <Button
            size="lg"
            onClick={tailor}
            loading={status === "tailoring"}
            disabled={status === "tailoring"}
          >
            {status === "tailoring" ? "Tailoring your resume..." : "Tailor My Resume"}
          </Button>
          {status === "tailoring" && (
            <div className="mt-3 flex items-center justify-center gap-2">
              <Spinner size="sm" />
              <p className="text-sm text-gray-500">
                Analyzing and rewriting — this takes 10-30 seconds...
              </p>
            </div>
          )}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Results */}
      {isComplete && resumeText && tailoredText && (
        <>
          <MatchScore originalScore={originalScore} tailoredScore={tailoredScore} />
          <KeywordBreakdown keywords={keywords} />
          <TailoredResult originalText={resumeText} tailoredText={tailoredText} />
          <DownloadButtons tailoredText={tailoredText} disabled={false} />

          <div className="text-center">
            <Button variant="outline" onClick={reset}>
              Start Over
            </Button>
          </div>
        </>
      )}

      <UpgradePrompt
        open={showUpgrade}
        onClose={() => setShowUpgrade(false)}
        usesRemaining={0}
      />
    </div>
  );
}

export default TailorTool;
