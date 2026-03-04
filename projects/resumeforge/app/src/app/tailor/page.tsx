import type { Metadata } from "next";
import TailorTool from "./TailorTool";

export const metadata: Metadata = {
  title: "Tailor Your Resume",
  description:
    "Upload your resume and paste a job description to get a tailored resume with ATS keyword matching in seconds.",
};

export default function TailorPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Tailor Your Resume</h1>
        <p className="mt-2 text-gray-600">
          Upload your resume, paste the job description, and let AI do the rest.
        </p>
      </div>
      <TailorTool />
    </div>
  );
}
