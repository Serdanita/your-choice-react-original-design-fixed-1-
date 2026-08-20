import React, { useEffect, useState } from "react";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import FirestoreCRUD from "./components/FirestoreCRUD";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div>
      <h1>Firebase Authentication + Firestore Demo</h1>

      {/* Authentication */}
      <SignUp />
      <Login />

      {/* Show logged-in user */}
      {user ? (
        <p>Logged in as: {user.email}</p>
      ) : (
        <p>No user logged in</p>
      )}

      {/* Firestore CRUD */}
      <FirestoreCRUD />
    </div>
  );
}

export default App;
