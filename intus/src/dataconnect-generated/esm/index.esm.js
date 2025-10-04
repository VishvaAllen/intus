import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'intus',
  location: 'us-central1'
};

export const createHabitLogRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateHabitLog', inputVars);
}
createHabitLogRef.operationName = 'CreateHabitLog';

export function createHabitLog(dcOrVars, vars) {
  return executeMutation(createHabitLogRef(dcOrVars, vars));
}

export const listHabitsForUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListHabitsForUser', inputVars);
}
listHabitsForUserRef.operationName = 'ListHabitsForUser';

export function listHabitsForUser(dcOrVars, vars) {
  return executeQuery(listHabitsForUserRef(dcOrVars, vars));
}

export const updateCategoryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateCategory', inputVars);
}
updateCategoryRef.operationName = 'UpdateCategory';

export function updateCategory(dcOrVars, vars) {
  return executeMutation(updateCategoryRef(dcOrVars, vars));
}

export const listHabitLogsForHabitAndDateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListHabitLogsForHabitAndDate', inputVars);
}
listHabitLogsForHabitAndDateRef.operationName = 'ListHabitLogsForHabitAndDate';

export function listHabitLogsForHabitAndDate(dcOrVars, vars) {
  return executeQuery(listHabitLogsForHabitAndDateRef(dcOrVars, vars));
}

