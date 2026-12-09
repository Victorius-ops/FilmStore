import { useState, ChangeEvent } from "react";

type UserCardProps = {
  name: string;
  age?: number;
};

type User = {
  id: number;
  name: string;
  password: string;
};

type Tasks = {
  id: number;
  title: string;
  column: string;
  order: number;
};

type Product = {
  id: number;
  title: string;
  price: number;
};

type Users = {
  name: string;
  age: number;
  hobby: string;
  role: "user" | "moderator" | "admin";
};

function UserCard2({ name, age }: UserCardProps) {
  // const [data1, setData1] = useState(null)
  // const [user, setUser] = useState<User | null>(null)
  const [tasks, setTasks] = useState<Tasks[]>([]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    console.log(event.currentTarget.value);
  }

  function add(a: number, b: number): number {
    return a + b;
  }

  function sayHello(name: string): void {
    console.log("Hello");
  }

  let number: (number | string)[] = [1, 23, 4, "123"];

  const [users, setUsers] = useState<Users[] | null>(null);

  const user_obj = {
    name: "Oleg",
    age: 40,
    hobby: "Swimming",
    role: "admin",
  };

  setUsers([user_obj]);
  // "user" | "moderator" | "admin"

  const response = await apiClient.get<Product[]>("/products");

  setTasks([
    {
      id: 1,
      title: "Сделать Header",
      column: "todo",
      order: 0,
    },
  ]);

  return (
    <div>
      <input type="text" onChange={handleChange} />
      <input
        type="text"
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          console.log(event.currentTarget.value);
        }}
      />
      {name} - {age}
      {/* <button onClick={() => setData1(data1 + 1)}></button>
            {data1} */}
    </div>
  );
}
export default UserCard2;
