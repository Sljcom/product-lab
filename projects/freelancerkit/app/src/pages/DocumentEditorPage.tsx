import { useParams } from "react-router-dom";
import DocumentEditor from "@/features/documents/DocumentEditor";
import DocumentPreview from "@/features/documents/DocumentPreview";

function DocumentEditorPage() {
  const { id } = useParams();

  if (id) {
    return <DocumentPreview />;
  }

  return <DocumentEditor />;
}

export default DocumentEditorPage;
