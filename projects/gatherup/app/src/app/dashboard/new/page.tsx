import { EventForm } from "./EventForm";

export const metadata = {
  title: "Create Event",
};

export default function NewEventPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900">Create New Event</h1>
      <p className="mt-1 text-sm text-gray-500">
        Fill in the details and share the link with your guests.
      </p>
      <div className="mt-8">
        <EventForm />
      </div>
    </div>
  );
}
