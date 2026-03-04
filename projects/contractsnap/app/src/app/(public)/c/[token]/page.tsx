import type { Metadata } from "next";
import SigningView from "./SigningView";

export const metadata: Metadata = {
  title: "Sign Contract",
  description: "Review and sign this contract securely with ContractSnap.",
};

export default function PublicContractPage() {
  return <SigningView />;
}
