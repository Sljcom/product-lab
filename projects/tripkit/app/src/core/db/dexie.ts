import Dexie, { type Table } from "dexie";
import type { Trip, Activity } from "@/types/trip";
import type { Proposal, Vote } from "@/types/vote";
import type { Task } from "@/types/task";
import type { Expense, ExpenseSplit } from "@/types/expense";

export class TripKitDB extends Dexie {
  trips!: Table<Trip, string>;
  activities!: Table<Activity, string>;
  proposals!: Table<Proposal, string>;
  votes!: Table<Vote, string>;
  tasks!: Table<Task, string>;
  expenses!: Table<Expense, string>;
  expense_splits!: Table<ExpenseSplit, string>;

  constructor() {
    super("tripkit");
    this.version(1).stores({
      trips: "id, created_by, updated_at",
      activities: "id, trip_id, day_index, order_index",
      proposals: "id, trip_id, status, created_by",
      votes: "id, proposal_id, user_id",
      tasks: "id, trip_id, assignee_id, status",
      expenses: "id, trip_id, paid_by",
      expense_splits: "id, expense_id, user_id",
    });
  }
}

export const db = new TripKitDB();
