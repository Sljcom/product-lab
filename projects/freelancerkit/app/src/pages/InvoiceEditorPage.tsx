import { useParams } from "react-router-dom";
import InvoiceEditor from "@/features/invoices/InvoiceEditor";
import InvoicePreview from "@/features/invoices/InvoicePreview";

function InvoiceEditorPage() {
  const { id } = useParams();

  if (id) {
    return <InvoicePreview />;
  }

  return <InvoiceEditor />;
}

export default InvoiceEditorPage;
