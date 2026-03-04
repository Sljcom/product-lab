import { Link } from "react-router-dom";
import { Mail, Building, ChevronRight } from "lucide-react";
import type { Client } from "@/types/client";
import { getInitials } from "@/lib/utils";

interface ClientCardProps {
  client: Client;
}

function ClientCard({ client }: ClientCardProps) {
  return (
    <Link
      to={`/clients/${client.id}`}
      className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-primary-200 hover:bg-primary-50/30"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
        {getInitials(client.name)}
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-medium text-gray-900">{client.name}</p>
        <div className="mt-0.5 flex items-center gap-3 text-sm text-gray-500">
          <span className="flex items-center gap-1 truncate">
            <Mail className="h-3.5 w-3.5" />
            {client.email}
          </span>
          {client.company && (
            <span className="flex items-center gap-1 truncate">
              <Building className="h-3.5 w-3.5" />
              {client.company}
            </span>
          )}
        </div>
      </div>
      <ChevronRight className="h-5 w-5 text-gray-400" />
    </Link>
  );
}

export default ClientCard;
