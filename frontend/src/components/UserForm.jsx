import { useState, useEffect } from "react";
import axios from "axios";

export default function UserForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);

  const submit = async () => {
    await axios.post("http://localhost:8000/users", { name, email });
    loadUsers();
  };

  const loadUsers = async () => {
    const res = await axios.get("http://localhost:8000/users");
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div>
      <input
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      /><br/><br/>
      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      /><br/><br/>
      <button onClick={submit}>Submit</button>

      <h2>User List</h2>
      {users.map((u) => (
        <p key={u.id}>{u.name} - {u.email}</p>
      ))}
    </div>
  );
}
