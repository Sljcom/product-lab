import type { Database } from "./database";

export type Client = Database["public"]["Tables"]["clients"]["Row"];
export type ClientInsert = Database["public"]["Tables"]["clients"]["Insert"];
export type ClientUpdate = Database["public"]["Tables"]["clients"]["Update"];
export type Pet = Database["public"]["Tables"]["pets"]["Row"];
export type PetInsert = Database["public"]["Tables"]["pets"]["Insert"];
export type PetUpdate = Database["public"]["Tables"]["pets"]["Update"];

export interface Medication {
  name: string;
  dose: string;
  timing: string;
}

export interface ClientWithPets extends Client {
  pets: Pet[];
}
