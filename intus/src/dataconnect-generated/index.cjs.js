const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'intus',
  location: 'us-central1'
};
exports.connectorConfig = connectorConfig;

const createHabitLogRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateHabitLog', inputVars);
}
createHabitLogRef.operationName = 'CreateHabitLog';
exports.createHabitLogRef = createHabitLogRef;

exports.createHabitLog = function createHabitLog(dcOrVars, vars) {
  return executeMutation(createHabitLogRef(dcOrVars, vars));
};

const listHabitsForUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListHabitsForUser', inputVars);
}
listHabitsForUserRef.operationName = 'ListHabitsForUser';
exports.listHabitsForUserRef = listHabitsForUserRef;

exports.listHabitsForUser = function listHabitsForUser(dcOrVars, vars) {
  return executeQuery(listHabitsForUserRef(dcOrVars, vars));
};

const updateCategoryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateCategory', inputVars);
}
updateCategoryRef.operationName = 'UpdateCategory';
exports.updateCategoryRef = updateCategoryRef;

exports.updateCategory = function updateCategory(dcOrVars, vars) {
  return executeMutation(updateCategoryRef(dcOrVars, vars));
};

const listHabitLogsForHabitAndDateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListHabitLogsForHabitAndDate', inputVars);
}
listHabitLogsForHabitAndDateRef.operationName = 'ListHabitLogsForHabitAndDate';
exports.listHabitLogsForHabitAndDateRef = listHabitLogsForHabitAndDateRef;

exports.listHabitLogsForHabitAndDate = function listHabitLogsForHabitAndDate(dcOrVars, vars) {
  return executeQuery(listHabitLogsForHabitAndDateRef(dcOrVars, vars));
};
