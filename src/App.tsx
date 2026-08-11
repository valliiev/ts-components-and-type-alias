import { useState } from "react";
import type { User } from "./data/users";

function App() {
  const [count, setCount] = useState<number>(0);
  const [name, setName] = useState<string>("frontend");
  const [isVisible, setIsVisible] = useState<boolean>(true);

  const users: User[] = [
    { id: 1, name: "asadbek" },
    { id: 2, name: "asilbek" },
  ];

  return (
    <div>
      <h2>{count}</h2>
      <p>{name}</p>

      <button onClick={() => setIsVisible(!isVisible)}>Toggle</button>

      {isVisible && <p>Visible</p>}

      <div>
        <button onClick={() => setCount(count + 1)}>plus</button>
        <button onClick={() => setCount(count - 1)}>minus</button>
      </div>

      <hr />

      <div>
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <p>{user.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
