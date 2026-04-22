import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext<{
  isSignedIn: boolean;
  user: any;
  signIn: () => void;
  signOut: () => void;
} | null>(null);

export const MockAuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [user, setUser] = useState(null);

  const signIn = () => {
    setIsSignedIn(true);
    setUser({
      id: "1",
      firstName: "User",
      lastName: "Test",
      email: "user@test.com",
    });
  };

  const signOut = () => {
    setIsSignedIn(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isSignedIn, user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within MockAuthProvider");
  return context;
};
