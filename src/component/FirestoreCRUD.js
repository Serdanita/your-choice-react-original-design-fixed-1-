import React, { useState, useEffect } from "react";
import { db } from "../firebase"; 
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";

export default function FirestoreCRUD() {
  const [users, setUsers] = useState([]);
  const usersCollection = collection(db, "users"); // Collection name: users

  //  Add Data
  const addUser = async () => {
    await addDoc(usersCollection, { name: "ឆន", email: "chan@example.com" });
    alert("User added!");
    fetchUsers();
  };

  // Read Data
  const fetchUsers = async () => {
    const snapshot = await getDocs(usersCollection);
    setUsers(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  };

  // Update Data
  const updateUser = async (id) => {
    const userDoc = doc(db, "users", id);
    await updateDoc(userDoc, { name: "ឆន Updated" });
    alert("User updated!");
    fetchUsers();
  };

  // Delete Data
  const deleteUser = async (id) => {
    const userDoc = doc(db, "users", id);
    await deleteDoc(userDoc);
    alert("User deleted!");
    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ margin: "20px" }}>
      <h2>Firestore CRUD Demo</h2>
      <button onClick={addUser}>Add User</button>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
            <button onClick={() => updateUser(user.id)}>Update</button>
            <button onClick={() => deleteUser(user.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
