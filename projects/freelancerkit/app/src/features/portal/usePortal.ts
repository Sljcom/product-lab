import { useQuery } from "@tanstack/react-query";
import { getPortalClient } from "@/lib/supabase";
import type { Client } from "@/types/client";
import type { FreelancerDocument } from "@/types/document";
import type { Invoice } from "@/types/invoice";
import type { Project } from "@/types/project";

interface PortalData {
  client: Client;
  documents: FreelancerDocument[];
  invoices: Invoice[];
  projects: Project[];
}

async function fetchPortalData(
  clientId: string,
  token: string,
): Promise<PortalData> {
  const portal = getPortalClient(token);

  const [clientRes, docsRes, invoicesRes, projectsRes] = await Promise.all([
    portal.from("clients").select("*").eq("id", clientId).single(),
    portal.from("documents").select("*").eq("client_id", clientId),
    portal
      .from("invoices")
      .select("*, items:invoice_items(*)")
      .eq("client_id", clientId),
    portal
      .from("projects")
      .select("*, tasks(*)")
      .eq("client_id", clientId),
  ]);

  if (clientRes.error) throw clientRes.error;

  return {
    client: clientRes.data as Client,
    documents: (docsRes.data ?? []) as FreelancerDocument[],
    invoices: (invoicesRes.data ?? []) as Invoice[],
    projects: (projectsRes.data ?? []) as Project[],
  };
}

export function usePortal(clientId: string, token: string) {
  return useQuery({
    queryKey: ["portal", clientId, token],
    queryFn: () => fetchPortalData(clientId, token),
    enabled: !!clientId && !!token,
  });
}
