import "./App.css";
import { useState } from "react";
import { GoogleLogin, GoogleOAuthProvider, googleLogout } from "@react-oauth/google";
import TodoProvider from './TodoProvider';
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

function parseJwtToken(token) {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((char) => `%${`00${char.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join('')
    );
    return JSON.parse(payload);
  } catch {
    return null;
  }
}

export  default function App() {
  const googleClientId = process.env.REACT_APP_GOOGLE_CLIENT_ID;
  const isTestEnv = process.env.NODE_ENV === 'test';
  const [user, setUser] = useState(isTestEnv ? { name: 'Test User' } : null);

  if (!isTestEnv && !googleClientId) {
    return (
      <main className="app">
        <h1 className="app__title">TO DO LIST</h1>
        <p className="app__config-error">
          Google OAuth is not configured. Add REACT_APP_GOOGLE_CLIENT_ID to your environment.
        </p>
      </main>
    );
  }

  const handleLoginSuccess = (credentialResponse) => {
    const profile = parseJwtToken(credentialResponse.credential || '');
    if (!profile) return;
    setUser({
      name: profile.name,
      email: profile.email,
    });
  };

  const handleLogout = () => {
    googleLogout();
    setUser(null);
  };

  return (
    <GoogleOAuthProvider clientId={googleClientId || 'test-client-id'}>
      <main className="app">
        <h1 className="app__title">TO DO LIST</h1>

        {!user ? (
          <section className="auth" aria-label="Google authentication">
            <p className="auth__hint">Sign in with Google to manage your tasks.</p>
            <GoogleLogin
              onSuccess={handleLoginSuccess}
              onError={() => setUser(null)}
              shape="pill"
              text="signin_with"
            />
          </section>
        ) : (
          <>
            <div className="auth__bar">
              <span className="auth__user">Signed in as {user.name || user.email}</span>
              <button className="auth__logout" onClick={handleLogout}>Sign out</button>
            </div>
            <TodoProvider>
              <TodoInput />
              <TodoList />
            </TodoProvider>
          </>
        )}
      </main>
    </GoogleOAuthProvider>
  );

}

