import ProfileForm from "@/features/settings/ProfileForm";
import DataExport from "@/features/settings/DataExport";
import DeleteAccount from "@/features/settings/DeleteAccount";

function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      <ProfileForm />
      <DataExport />
      <DeleteAccount />
    </div>
  );
}

export default SettingsPage;
