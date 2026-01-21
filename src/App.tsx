import { useEffect, useState } from "react";
import type { User } from "./types/User";
import { Autocomplete, TextField } from "@mui/material";

function formatUserName(name: string): string {
  const parts = name.split(" ");

  const titles = ["Mr.", "Mrs.", "Ms.", "Dr."];
  const suffixes = ["Jr.", "Sr.", "II", "III", "IV"];

  let title = "";
  let suffix = "";

  if (titles.includes(parts[0])) {
    title = parts.shift()!;
  }

  if (suffixes.includes(parts[parts.length - 1])) {
    suffix = parts.pop()!;
  }

  const firstName = parts[0];
  const lastName = parts.slice(1).join(" ");

  return `${lastName}${suffix ? " " + suffix : ""}, ${firstName}${
    title ? ` (${title})` : ""
  }`;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const sortedUsers = [...users].sort((a, b) => {
    const getLastName = (name: string) =>
      name.split(" ").slice(-1)[0].toLowerCase();

    return getLastName(a.name).localeCompare(getLastName(b.name));
  });

  return (
    <div style={{ padding: "2rem", maxWidth: 500 }}>
      <h1>React Autocomplete Assessment</h1>

      <Autocomplete
        options={sortedUsers}
        getOptionLabel={(option) => formatUserName(option.name)}
        onChange={(_, value) => setSelectedUser(value)}
        renderInput={(params) => (
          <TextField {...params} label="Name" />
        )}
      />

      {selectedUser && (
        <div style={{ marginTop: "1.5rem" }}>
          <strong>{formatUserName(selectedUser.name)}</strong>
          <div>{selectedUser.address.street}</div>
          <div>{selectedUser.address.suite}</div>
          <div>
            {selectedUser.address.city}, {selectedUser.address.zipcode}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
