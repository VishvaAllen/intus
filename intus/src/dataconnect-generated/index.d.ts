import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Category_Key {
  id: UUIDString;
  __typename?: 'Category_Key';
}

export interface CreateHabitLogData {
  habitLog_insert: HabitLog_Key;
}

export interface CreateHabitLogVariables {
  habitId: UUIDString;
  isComplete: boolean;
  logDate: DateString;
  notes?: string | null;
}

export interface HabitLog_Key {
  id: UUIDString;
  __typename?: 'HabitLog_Key';
}

export interface Habit_Key {
  id: UUIDString;
  __typename?: 'Habit_Key';
}

export interface ListHabitLogsForHabitAndDateData {
  habitLogs: ({
    id: UUIDString;
    isComplete: boolean;
    notes?: string | null;
  } & HabitLog_Key)[];
}

export interface ListHabitLogsForHabitAndDateVariables {
  habitId: UUIDString;
  logDate: DateString;
}

export interface ListHabitsForUserData {
  habits: ({
    id: UUIDString;
    name: string;
    description?: string | null;
    frequency: string;
    reminderTime?: string | null;
    category?: {
      id: UUIDString;
      name: string;
      color?: string | null;
    } & Category_Key;
  } & Habit_Key)[];
}

export interface ListHabitsForUserVariables {
  userId: UUIDString;
}

export interface UpdateCategoryData {
  category_update?: Category_Key | null;
}

export interface UpdateCategoryVariables {
  id: UUIDString;
  name?: string | null;
  color?: string | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateHabitLogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateHabitLogVariables): MutationRef<CreateHabitLogData, CreateHabitLogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateHabitLogVariables): MutationRef<CreateHabitLogData, CreateHabitLogVariables>;
  operationName: string;
}
export const createHabitLogRef: CreateHabitLogRef;

export function createHabitLog(vars: CreateHabitLogVariables): MutationPromise<CreateHabitLogData, CreateHabitLogVariables>;
export function createHabitLog(dc: DataConnect, vars: CreateHabitLogVariables): MutationPromise<CreateHabitLogData, CreateHabitLogVariables>;

interface ListHabitsForUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListHabitsForUserVariables): QueryRef<ListHabitsForUserData, ListHabitsForUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListHabitsForUserVariables): QueryRef<ListHabitsForUserData, ListHabitsForUserVariables>;
  operationName: string;
}
export const listHabitsForUserRef: ListHabitsForUserRef;

export function listHabitsForUser(vars: ListHabitsForUserVariables): QueryPromise<ListHabitsForUserData, ListHabitsForUserVariables>;
export function listHabitsForUser(dc: DataConnect, vars: ListHabitsForUserVariables): QueryPromise<ListHabitsForUserData, ListHabitsForUserVariables>;

interface UpdateCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateCategoryVariables): MutationRef<UpdateCategoryData, UpdateCategoryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateCategoryVariables): MutationRef<UpdateCategoryData, UpdateCategoryVariables>;
  operationName: string;
}
export const updateCategoryRef: UpdateCategoryRef;

export function updateCategory(vars: UpdateCategoryVariables): MutationPromise<UpdateCategoryData, UpdateCategoryVariables>;
export function updateCategory(dc: DataConnect, vars: UpdateCategoryVariables): MutationPromise<UpdateCategoryData, UpdateCategoryVariables>;

interface ListHabitLogsForHabitAndDateRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListHabitLogsForHabitAndDateVariables): QueryRef<ListHabitLogsForHabitAndDateData, ListHabitLogsForHabitAndDateVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListHabitLogsForHabitAndDateVariables): QueryRef<ListHabitLogsForHabitAndDateData, ListHabitLogsForHabitAndDateVariables>;
  operationName: string;
}
export const listHabitLogsForHabitAndDateRef: ListHabitLogsForHabitAndDateRef;

export function listHabitLogsForHabitAndDate(vars: ListHabitLogsForHabitAndDateVariables): QueryPromise<ListHabitLogsForHabitAndDateData, ListHabitLogsForHabitAndDateVariables>;
export function listHabitLogsForHabitAndDate(dc: DataConnect, vars: ListHabitLogsForHabitAndDateVariables): QueryPromise<ListHabitLogsForHabitAndDateData, ListHabitLogsForHabitAndDateVariables>;

