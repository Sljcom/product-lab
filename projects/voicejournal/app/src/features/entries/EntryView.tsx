import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, Edit3, Check, X } from "lucide-react";
import { useEntry, useDeleteEntry, useUpdateEntry } from "./useEntries";
import MoodBadge from "@/components/MoodBadge";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Spinner from "@/components/ui/Spinner";
import { formatEntryDate, formatDuration } from "@/lib/format";

function EntryView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: entry, isLoading } = useEntry(id);
  const deleteEntry = useDeleteEntry();
  const updateEntry = useUpdateEntry();

  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!entry) {
    return (
      <div className="py-16 text-center">
        <p className="text-gray-500">Entry not found</p>
        <Button variant="ghost" onClick={() => navigate("/journal")}>
          Back to Journal
        </Button>
      </div>
    );
  }

  function handleEdit() {
    if (!entry) return;
    setEditText(entry.formatted_entry);
    setEditing(true);
  }

  function handleSaveEdit() {
    if (!entry) return;
    updateEntry.mutate(
      { id: entry.id, updates: { formatted_entry: editText } },
      { onSuccess: () => setEditing(false) }
    );
  }

  function handleDelete() {
    if (!entry) return;
    deleteEntry.mutate(entry.id, {
      onSuccess: () => navigate("/journal"),
    });
  }

  return (
    <div>
      <button
        onClick={() => navigate("/journal")}
        className="mb-4 flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="size-4" />
        Back
      </button>

      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400">
            {formatEntryDate(entry.created_at)} &middot;{" "}
            {formatDuration(entry.duration_seconds)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {entry.mood_secondary.map((mood) => (
            <MoodBadge key={mood} mood={mood} size="sm" showEmoji={false} />
          ))}
          <MoodBadge mood={entry.mood_primary} />
        </div>
      </div>

      {editing ? (
        <div>
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="w-full rounded-xl border border-gray-300 p-4 text-base leading-relaxed text-gray-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            rows={10}
          />
          <div className="mt-3 flex gap-2">
            <Button size="sm" onClick={handleSaveEdit} loading={updateEntry.isPending}>
              <Check className="mr-1 size-4" />
              Save
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>
              <X className="mr-1 size-4" />
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-gray-100 bg-white p-5">
          <p className="whitespace-pre-wrap text-base leading-relaxed text-gray-800">
            {entry.formatted_entry}
          </p>
        </div>
      )}

      {entry.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-6 flex gap-2">
        {!editing && (
          <Button variant="ghost" size="sm" onClick={handleEdit}>
            <Edit3 className="mr-1 size-4" />
            Edit
          </Button>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowDeleteModal(true)}
        >
          <Trash2 className="mr-1 size-4 text-red-500" />
          <span className="text-red-500">Delete</span>
        </Button>
      </div>

      <Modal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Entry"
      >
        <p className="text-sm text-gray-600">
          Are you sure you want to delete this journal entry? This action cannot
          be undone.
        </p>
        <div className="mt-4 flex gap-2 justify-end">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowDeleteModal(false)}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={handleDelete}
            loading={deleteEntry.isPending}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default EntryView;
