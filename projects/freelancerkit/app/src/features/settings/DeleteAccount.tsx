import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { deleteAccount } from "./useSettings";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";

function DeleteAccount() {
  const navigate = useNavigate();
  const [confirmation, setConfirmation] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (confirmation !== "DELETE") return;
    setLoading(true);
    try {
      await deleteAccount();
      navigate("/");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Deletion failed");
      setLoading(false);
    }
  }

  return (
    <Card>
      <h2 className="mb-2 text-lg font-semibold text-red-600">
        Delete Account
      </h2>
      <p className="mb-4 text-sm text-gray-500">
        Permanently delete your account and all associated data. This action
        cannot be undone.
      </p>
      <div className="space-y-3">
        <Input
          label='Type "DELETE" to confirm'
          value={confirmation}
          onChange={(e) => setConfirmation(e.target.value)}
          placeholder="DELETE"
        />
        <Button
          variant="danger"
          onClick={handleDelete}
          disabled={confirmation !== "DELETE"}
          loading={loading}
        >
          <Trash2 className="mr-1.5 h-4 w-4" />
          Delete My Account
        </Button>
      </div>
    </Card>
  );
}

export default DeleteAccount;
