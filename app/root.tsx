import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useOutletContext,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import { useEffect, useState } from "react";
import {
  getCurrentUser,
  signIn as puterSignIn,
  signOut as puterSignOut,
} from "lib/puter.action";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

// using React Router - useOutletContext to pass data from root to child routes
// AuthState is the type of the data we want to pass from root to child routes
/* The `const DEFAULT_AUTH_STATE` declaration is initializing a constant variable named
`DEFAULT_AUTH_STATE` with an object value of type `AuthState`. This object contains three
properties: `isSignedIn` initialized to `false`, `userName` initialized to `null`, and `userId`
initialized to `null`. This default state object is used to define the initial authentication state
for the application. */
const DEFAULT_AUTH_STATE: AuthState = {
  isSignedIn: false,
  userName: null,
  userId: null,
};

export default function App() {
  // we will share the above defined default auth state within all the pages
  /* The line `const [authState, setAuthState] = useState<AuthState>(DEFAULT_AUTH_STATE);` in the `App`
  component is utilizing React's `useState` hook to manage state within a functional component.
  Here's a breakdown of what it does: */
  const [authState, setAuthState] = useState<AuthState>(DEFAULT_AUTH_STATE);

  /**
   * The function `refreshAuth` asynchronously retrieves the current user, updates the authentication
   * state based on the user's information, and returns a boolean indicating if the user is signed in.
   * @returns The `refreshAuth` function returns a boolean value indicating whether the user is signed
   * in or not. It returns `true` if the user is signed in and `false` if there is an error or the user
   * is not signed in.
   */
  const refreshAuth = async () => {
    try {
      const user = await getCurrentUser();

      setAuthState({
        isSignedIn: !!user,
        userName: user?.username || null,
        userId: user?.uuid || null,
      });

      return !!user;
    } catch {
      setAuthState(DEFAULT_AUTH_STATE);
      return false;
    }
  };

  // for fetching the most recent user
  useEffect(() => {
    refreshAuth();
  }, []);

  /**
   * The functions `signIn` and `signOut` handle user authentication by calling `puterSignIn` and
   * `puterSignOut` respectively, followed by updating the authentication information with
   * `refreshAuth`.
   * @returns The `signIn` and `signOut` functions are returning the result of the `refreshAuth`
   * function after the corresponding sign-in or sign-out action has been completed.
   */
  const signIn = async () => {
    await puterSignIn();
    return await refreshAuth(); // once signed in, authentication info will be updated
  };

  const signOut = async () => {
    puterSignOut();
    return await refreshAuth(); // once signed out, authentication info will be updated
  };

  return (
    <main className="min-h-screen bg-background text-foreground relative z-10">
      {/* this allows us to use below function from which ever page we want - enabling the authenticatin functionality within the navbar */}
      <Outlet context={{ ...authState, refreshAuth, signIn, signOut }} />;  
    </main>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
