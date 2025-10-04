import { CreateHabitLogData, CreateHabitLogVariables, ListHabitsForUserData, ListHabitsForUserVariables, UpdateCategoryData, UpdateCategoryVariables, ListHabitLogsForHabitAndDateData, ListHabitLogsForHabitAndDateVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateHabitLog(options?: useDataConnectMutationOptions<CreateHabitLogData, FirebaseError, CreateHabitLogVariables>): UseDataConnectMutationResult<CreateHabitLogData, CreateHabitLogVariables>;
export function useCreateHabitLog(dc: DataConnect, options?: useDataConnectMutationOptions<CreateHabitLogData, FirebaseError, CreateHabitLogVariables>): UseDataConnectMutationResult<CreateHabitLogData, CreateHabitLogVariables>;

export function useListHabitsForUser(vars: ListHabitsForUserVariables, options?: useDataConnectQueryOptions<ListHabitsForUserData>): UseDataConnectQueryResult<ListHabitsForUserData, ListHabitsForUserVariables>;
export function useListHabitsForUser(dc: DataConnect, vars: ListHabitsForUserVariables, options?: useDataConnectQueryOptions<ListHabitsForUserData>): UseDataConnectQueryResult<ListHabitsForUserData, ListHabitsForUserVariables>;

export function useUpdateCategory(options?: useDataConnectMutationOptions<UpdateCategoryData, FirebaseError, UpdateCategoryVariables>): UseDataConnectMutationResult<UpdateCategoryData, UpdateCategoryVariables>;
export function useUpdateCategory(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateCategoryData, FirebaseError, UpdateCategoryVariables>): UseDataConnectMutationResult<UpdateCategoryData, UpdateCategoryVariables>;

export function useListHabitLogsForHabitAndDate(vars: ListHabitLogsForHabitAndDateVariables, options?: useDataConnectQueryOptions<ListHabitLogsForHabitAndDateData>): UseDataConnectQueryResult<ListHabitLogsForHabitAndDateData, ListHabitLogsForHabitAndDateVariables>;
export function useListHabitLogsForHabitAndDate(dc: DataConnect, vars: ListHabitLogsForHabitAndDateVariables, options?: useDataConnectQueryOptions<ListHabitLogsForHabitAndDateData>): UseDataConnectQueryResult<ListHabitLogsForHabitAndDateData, ListHabitLogsForHabitAndDateVariables>;
