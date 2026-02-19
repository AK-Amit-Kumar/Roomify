// definition of types for the application
/* The `interface AuthState` in TypeScript is defining a type structure for the `AuthState` object. It
specifies that an `AuthState` object should have three properties: */
interface AuthState {
    isSignedIn: boolean;
    userName: string | null;
    userId: string | null;
}

/**
 * The type `AuthContext` defines properties and methods related to user authentication.
 * @property {boolean} isSignedIn - The `isSignedIn` property in the `AuthContext` type indicates
 * whether a user is currently signed in or not. It is a boolean value that is `true` if the user is
 * signed in and `false` if the user is not signed in.
 * @property {string | null} userName - The `userName` property in the `AuthContext` type represents
 * the name of the user who is currently signed in. It is a string type that can either hold the user's
 * name or be `null` if no user is signed in.
 * @property {string | null} userId - The `userId` property in the `AuthContext` type represents the
 * unique identifier of the authenticated user. It is of type `string | null`, which means it can
 * either hold a string value representing the user's ID or be `null` if no user is currently
 * authenticated.
 * @property refreshAuth - The `refreshAuth` function is a method that can be called to refresh the
 * authentication status of the user. It returns a `Promise<boolean>` indicating whether the
 * authentication was successfully refreshed.
 * @property signOut - The `signOut` property in the `AuthContext` type is a function that returns a
 * `Promise<boolean>`. This function is used to sign the user out of the application or service, and it
 * returns a boolean value indicating whether the sign out operation was successful.
 * @property signIn - The `signIn` property in the `AuthContext` type is a function that returns a
 * `Promise<boolean>`. This function is likely used to handle the sign-in process for a user. When
 * called, it should initiate the sign-in process and return a promise that resolves to a boolean value
 * indicating whether
 */
type AuthContext = {
    isSignedIn: boolean;
    userName: string | null;
    userId: string | null;
    refreshAuth: () => Promise<boolean>;
    signOut: () => Promise<boolean>;
    signIn: () => Promise<boolean>;
}