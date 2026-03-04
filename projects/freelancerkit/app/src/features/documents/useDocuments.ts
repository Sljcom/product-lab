import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type { FreelancerDocument, DocumentFormData } from "@/types/document";

async function fetchDocuments(): Promise<FreelancerDocument[]> {
  const { data, error } = await supabase
    .from("documents")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data as FreelancerDocument[];
}

async function fetchDocument(id: string): Promise<FreelancerDocument> {
  const { data, error } = await supabase
    .from("documents")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data as FreelancerDocument;
}

async function createDocument(formData: DocumentFormData): Promise<FreelancerDocument> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("documents")
    .insert({ ...formData, user_id: user.id })
    .select()
    .single();
  if (error) throw error;
  return data as FreelancerDocument;
}

async function updateDocument({
  id,
  ...formData
}: Partial<DocumentFormData> & { id: string }): Promise<FreelancerDocument> {
  const { data, error } = await supabase
    .from("documents")
    .update({ ...formData, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data as FreelancerDocument;
}

async function updateDocumentStatus({
  id,
  status,
}: {
  id: string;
  status: string;
}): Promise<void> {
  const updates: Record<string, string> = {
    status,
    updated_at: new Date().toISOString(),
  };
  if (status === "sent") {
    updates.sent_at = new Date().toISOString();
  }
  const { error } = await supabase
    .from("documents")
    .update(updates)
    .eq("id", id);
  if (error) throw error;
}

export function useDocuments() {
  const queryClient = useQueryClient();

  const list = useQuery({
    queryKey: ["documents"],
    queryFn: fetchDocuments,
  });

  const create = useMutation({
    mutationFn: createDocument,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["documents"] });
    },
  });

  const update = useMutation({
    mutationFn: updateDocument,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["documents"] });
    },
  });

  const updateStatus = useMutation({
    mutationFn: updateDocumentStatus,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["documents"] });
    },
  });

  return { list, create, update, updateStatus };
}

export function useDocument(id: string) {
  return useQuery({
    queryKey: ["documents", id],
    queryFn: () => fetchDocument(id),
    enabled: !!id,
  });
}
