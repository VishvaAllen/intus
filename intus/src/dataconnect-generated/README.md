# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListHabitsForUser*](#listhabitsforuser)
  - [*ListHabitLogsForHabitAndDate*](#listhabitlogsforhabitanddate)
- [**Mutations**](#mutations)
  - [*CreateHabitLog*](#createhabitlog)
  - [*UpdateCategory*](#updatecategory)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListHabitsForUser
You can execute the `ListHabitsForUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listHabitsForUser(vars: ListHabitsForUserVariables): QueryPromise<ListHabitsForUserData, ListHabitsForUserVariables>;

interface ListHabitsForUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListHabitsForUserVariables): QueryRef<ListHabitsForUserData, ListHabitsForUserVariables>;
}
export const listHabitsForUserRef: ListHabitsForUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listHabitsForUser(dc: DataConnect, vars: ListHabitsForUserVariables): QueryPromise<ListHabitsForUserData, ListHabitsForUserVariables>;

interface ListHabitsForUserRef {
  ...
  (dc: DataConnect, vars: ListHabitsForUserVariables): QueryRef<ListHabitsForUserData, ListHabitsForUserVariables>;
}
export const listHabitsForUserRef: ListHabitsForUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listHabitsForUserRef:
```typescript
const name = listHabitsForUserRef.operationName;
console.log(name);
```

### Variables
The `ListHabitsForUser` query requires an argument of type `ListHabitsForUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListHabitsForUserVariables {
  userId: UUIDString;
}
```
### Return Type
Recall that executing the `ListHabitsForUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListHabitsForUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListHabitsForUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listHabitsForUser, ListHabitsForUserVariables } from '@dataconnect/generated';

// The `ListHabitsForUser` query requires an argument of type `ListHabitsForUserVariables`:
const listHabitsForUserVars: ListHabitsForUserVariables = {
  userId: ..., 
};

// Call the `listHabitsForUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listHabitsForUser(listHabitsForUserVars);
// Variables can be defined inline as well.
const { data } = await listHabitsForUser({ userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listHabitsForUser(dataConnect, listHabitsForUserVars);

console.log(data.habits);

// Or, you can use the `Promise` API.
listHabitsForUser(listHabitsForUserVars).then((response) => {
  const data = response.data;
  console.log(data.habits);
});
```

### Using `ListHabitsForUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listHabitsForUserRef, ListHabitsForUserVariables } from '@dataconnect/generated';

// The `ListHabitsForUser` query requires an argument of type `ListHabitsForUserVariables`:
const listHabitsForUserVars: ListHabitsForUserVariables = {
  userId: ..., 
};

// Call the `listHabitsForUserRef()` function to get a reference to the query.
const ref = listHabitsForUserRef(listHabitsForUserVars);
// Variables can be defined inline as well.
const ref = listHabitsForUserRef({ userId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listHabitsForUserRef(dataConnect, listHabitsForUserVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.habits);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.habits);
});
```

## ListHabitLogsForHabitAndDate
You can execute the `ListHabitLogsForHabitAndDate` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listHabitLogsForHabitAndDate(vars: ListHabitLogsForHabitAndDateVariables): QueryPromise<ListHabitLogsForHabitAndDateData, ListHabitLogsForHabitAndDateVariables>;

interface ListHabitLogsForHabitAndDateRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListHabitLogsForHabitAndDateVariables): QueryRef<ListHabitLogsForHabitAndDateData, ListHabitLogsForHabitAndDateVariables>;
}
export const listHabitLogsForHabitAndDateRef: ListHabitLogsForHabitAndDateRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listHabitLogsForHabitAndDate(dc: DataConnect, vars: ListHabitLogsForHabitAndDateVariables): QueryPromise<ListHabitLogsForHabitAndDateData, ListHabitLogsForHabitAndDateVariables>;

interface ListHabitLogsForHabitAndDateRef {
  ...
  (dc: DataConnect, vars: ListHabitLogsForHabitAndDateVariables): QueryRef<ListHabitLogsForHabitAndDateData, ListHabitLogsForHabitAndDateVariables>;
}
export const listHabitLogsForHabitAndDateRef: ListHabitLogsForHabitAndDateRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listHabitLogsForHabitAndDateRef:
```typescript
const name = listHabitLogsForHabitAndDateRef.operationName;
console.log(name);
```

### Variables
The `ListHabitLogsForHabitAndDate` query requires an argument of type `ListHabitLogsForHabitAndDateVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListHabitLogsForHabitAndDateVariables {
  habitId: UUIDString;
  logDate: DateString;
}
```
### Return Type
Recall that executing the `ListHabitLogsForHabitAndDate` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListHabitLogsForHabitAndDateData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListHabitLogsForHabitAndDateData {
  habitLogs: ({
    id: UUIDString;
    isComplete: boolean;
    notes?: string | null;
  } & HabitLog_Key)[];
}
```
### Using `ListHabitLogsForHabitAndDate`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listHabitLogsForHabitAndDate, ListHabitLogsForHabitAndDateVariables } from '@dataconnect/generated';

// The `ListHabitLogsForHabitAndDate` query requires an argument of type `ListHabitLogsForHabitAndDateVariables`:
const listHabitLogsForHabitAndDateVars: ListHabitLogsForHabitAndDateVariables = {
  habitId: ..., 
  logDate: ..., 
};

// Call the `listHabitLogsForHabitAndDate()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listHabitLogsForHabitAndDate(listHabitLogsForHabitAndDateVars);
// Variables can be defined inline as well.
const { data } = await listHabitLogsForHabitAndDate({ habitId: ..., logDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listHabitLogsForHabitAndDate(dataConnect, listHabitLogsForHabitAndDateVars);

console.log(data.habitLogs);

// Or, you can use the `Promise` API.
listHabitLogsForHabitAndDate(listHabitLogsForHabitAndDateVars).then((response) => {
  const data = response.data;
  console.log(data.habitLogs);
});
```

### Using `ListHabitLogsForHabitAndDate`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listHabitLogsForHabitAndDateRef, ListHabitLogsForHabitAndDateVariables } from '@dataconnect/generated';

// The `ListHabitLogsForHabitAndDate` query requires an argument of type `ListHabitLogsForHabitAndDateVariables`:
const listHabitLogsForHabitAndDateVars: ListHabitLogsForHabitAndDateVariables = {
  habitId: ..., 
  logDate: ..., 
};

// Call the `listHabitLogsForHabitAndDateRef()` function to get a reference to the query.
const ref = listHabitLogsForHabitAndDateRef(listHabitLogsForHabitAndDateVars);
// Variables can be defined inline as well.
const ref = listHabitLogsForHabitAndDateRef({ habitId: ..., logDate: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listHabitLogsForHabitAndDateRef(dataConnect, listHabitLogsForHabitAndDateVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.habitLogs);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.habitLogs);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateHabitLog
You can execute the `CreateHabitLog` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createHabitLog(vars: CreateHabitLogVariables): MutationPromise<CreateHabitLogData, CreateHabitLogVariables>;

interface CreateHabitLogRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateHabitLogVariables): MutationRef<CreateHabitLogData, CreateHabitLogVariables>;
}
export const createHabitLogRef: CreateHabitLogRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createHabitLog(dc: DataConnect, vars: CreateHabitLogVariables): MutationPromise<CreateHabitLogData, CreateHabitLogVariables>;

interface CreateHabitLogRef {
  ...
  (dc: DataConnect, vars: CreateHabitLogVariables): MutationRef<CreateHabitLogData, CreateHabitLogVariables>;
}
export const createHabitLogRef: CreateHabitLogRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createHabitLogRef:
```typescript
const name = createHabitLogRef.operationName;
console.log(name);
```

### Variables
The `CreateHabitLog` mutation requires an argument of type `CreateHabitLogVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateHabitLogVariables {
  habitId: UUIDString;
  isComplete: boolean;
  logDate: DateString;
  notes?: string | null;
}
```
### Return Type
Recall that executing the `CreateHabitLog` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateHabitLogData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateHabitLogData {
  habitLog_insert: HabitLog_Key;
}
```
### Using `CreateHabitLog`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createHabitLog, CreateHabitLogVariables } from '@dataconnect/generated';

// The `CreateHabitLog` mutation requires an argument of type `CreateHabitLogVariables`:
const createHabitLogVars: CreateHabitLogVariables = {
  habitId: ..., 
  isComplete: ..., 
  logDate: ..., 
  notes: ..., // optional
};

// Call the `createHabitLog()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createHabitLog(createHabitLogVars);
// Variables can be defined inline as well.
const { data } = await createHabitLog({ habitId: ..., isComplete: ..., logDate: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createHabitLog(dataConnect, createHabitLogVars);

console.log(data.habitLog_insert);

// Or, you can use the `Promise` API.
createHabitLog(createHabitLogVars).then((response) => {
  const data = response.data;
  console.log(data.habitLog_insert);
});
```

### Using `CreateHabitLog`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createHabitLogRef, CreateHabitLogVariables } from '@dataconnect/generated';

// The `CreateHabitLog` mutation requires an argument of type `CreateHabitLogVariables`:
const createHabitLogVars: CreateHabitLogVariables = {
  habitId: ..., 
  isComplete: ..., 
  logDate: ..., 
  notes: ..., // optional
};

// Call the `createHabitLogRef()` function to get a reference to the mutation.
const ref = createHabitLogRef(createHabitLogVars);
// Variables can be defined inline as well.
const ref = createHabitLogRef({ habitId: ..., isComplete: ..., logDate: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createHabitLogRef(dataConnect, createHabitLogVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.habitLog_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.habitLog_insert);
});
```

## UpdateCategory
You can execute the `UpdateCategory` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateCategory(vars: UpdateCategoryVariables): MutationPromise<UpdateCategoryData, UpdateCategoryVariables>;

interface UpdateCategoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateCategoryVariables): MutationRef<UpdateCategoryData, UpdateCategoryVariables>;
}
export const updateCategoryRef: UpdateCategoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateCategory(dc: DataConnect, vars: UpdateCategoryVariables): MutationPromise<UpdateCategoryData, UpdateCategoryVariables>;

interface UpdateCategoryRef {
  ...
  (dc: DataConnect, vars: UpdateCategoryVariables): MutationRef<UpdateCategoryData, UpdateCategoryVariables>;
}
export const updateCategoryRef: UpdateCategoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateCategoryRef:
```typescript
const name = updateCategoryRef.operationName;
console.log(name);
```

### Variables
The `UpdateCategory` mutation requires an argument of type `UpdateCategoryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateCategoryVariables {
  id: UUIDString;
  name?: string | null;
  color?: string | null;
}
```
### Return Type
Recall that executing the `UpdateCategory` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateCategoryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateCategoryData {
  category_update?: Category_Key | null;
}
```
### Using `UpdateCategory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateCategory, UpdateCategoryVariables } from '@dataconnect/generated';

// The `UpdateCategory` mutation requires an argument of type `UpdateCategoryVariables`:
const updateCategoryVars: UpdateCategoryVariables = {
  id: ..., 
  name: ..., // optional
  color: ..., // optional
};

// Call the `updateCategory()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateCategory(updateCategoryVars);
// Variables can be defined inline as well.
const { data } = await updateCategory({ id: ..., name: ..., color: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateCategory(dataConnect, updateCategoryVars);

console.log(data.category_update);

// Or, you can use the `Promise` API.
updateCategory(updateCategoryVars).then((response) => {
  const data = response.data;
  console.log(data.category_update);
});
```

### Using `UpdateCategory`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateCategoryRef, UpdateCategoryVariables } from '@dataconnect/generated';

// The `UpdateCategory` mutation requires an argument of type `UpdateCategoryVariables`:
const updateCategoryVars: UpdateCategoryVariables = {
  id: ..., 
  name: ..., // optional
  color: ..., // optional
};

// Call the `updateCategoryRef()` function to get a reference to the mutation.
const ref = updateCategoryRef(updateCategoryVars);
// Variables can be defined inline as well.
const ref = updateCategoryRef({ id: ..., name: ..., color: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateCategoryRef(dataConnect, updateCategoryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.category_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.category_update);
});
```

