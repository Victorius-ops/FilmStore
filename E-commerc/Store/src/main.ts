// Readonly types
type User = {
  readonly id: number;
  name: string;
};

const user: User = {
  id: 1,
  name: "Alex",
};
user.name = "Max";
user.id = 2;

// Union Types
let testid: string | number = 123;

testid = 5;
testid = "asd";
testid = true;

// Literal Types

// "todo" | "doing" | "done"

type Status = "todo" | "doing" | "done" | "banana";

let test_status: Status = "todo";
test_status = "done";
test_status = "banana";

// Task type
type TaskColumn = "todo" | "done" | "banana";

// type alias
type Task = {
  id: number;
  title: string;
  column: TaskColumn;
  order: number | string;
};
const task: Task = {
  id: 1,
  title: "Сделать header",
  column: "todo",
  order: 0,
};

// interface
interface User1 {
  name: string;
  age: number;
}

const user1: User1 = {
  name: "alex",
  age: 15,
};

function multiply(a: number, b: number): number {
  return a * b;
}

let a = multiply(5, 2);
multiply(5, "2");

function logMessage(message: string): void {
  console.log(message);
}
logMessage("asdasd");

function greet(name: string, age?: number): string {
  if (age === undefined) {
    return `Привет, ${name}`;
  }
  return `Привет, ${name}, тебе ${age} лет`;
}
greet("Gosha");

type DeleteHandler = (id: number) => void;

// (id: string) => void
const deleteTask: DeleteHandler = (id) => {
  console.log("Удалён: ", id);
};

const c = "asd";

const d: () => number = () => {
  return 500;
};

// any - для этого значения не проверяй нормально, что со мной делают
let data: any = 10;
data = "hello";
data = {};
data.foo.bat.baz();

// unknown

let value: unknown = 123123;

if (typeof value === "string") {
  console.log(value.toUpperCase());
}

// null & undefined

type User2 = {
  name: string;
};

// let currentUser: User2 | null = null

// currentUser = {
//     name: "Alex"
// }

// type User55 = {
//     id: number
//     name: string
//     email: string
// }

// interface User66 {
//     id: number
//     title: string
//     email: string
// }

// const user1: User55 = {
//     id: 1,
//     name: "alex",
//     email: "alex@mail.com"
// }

interface Product {
  id: number;
  title: string;
  price: number;
}

type Product2 = {
  id: number;
  title: string;
  price: number;
};

string | number;
"loading" | "success" | "error";

const phone: Product2 = {
  id: 1,
  title: "iPhone",
  price: 900,
};

interface User12312 {
  id: number;
  name: string;
}

interface Admin extends User12312 {
  permissions: string[];
  isAdmin: boolean;
  dateAdminStart: string;
}

type User123123 = {
  id: number;
  name: string;
  test: User12312;
};

type Permissions = {
  permissions: string[];
};

type Admin2 = User123123 & Permissions;

const admin: Admin = {
  id: 1,
  // name: "alex",
  permissions: ["users:ban", "posts:delete"],
  isAdmin: true,
  dateAdminStart: "04.09.2026",
};

function printId(id: string | number) {
  if (typeof id === "string") {
    console.log();
  }
}

interface User9 {
  id: number;
  name: string;
}

let currentUser: User9 | null = null;

if (currentUser !== null) {
  console.log(currentUser?.name);
}

// function getFirst<ItemType>(
//     items: ItemType[]
// ): ItemType {
//     return items[0]
// }

function getFirst<T>(items: T[]): T {
  return items[0];
}

const wordSearch = getFirst([123, "Alex", true]);

interface User10 {
  id: number;
  name: string;
}

const users: User10[] = [
  {
    id: 1,
    name: "Alex",
  },
  {
    id: 2,
    name: "Oleg",
  },
];

const firstUser = getFirst(users);
firstUser.name;

const [tasks, setTasks] = useState<Task[]>([]);

function getFirst<Item>(items: Item[]): Item {
  return items[0];
}

function getValue(value: string): string {
  return value;
}
function getNumber(value: number): number {
  return value;
}
const result = getValue("Hello");
getValue(100);

function getValue2<T>(value: T): T {
  return value;
}
// T - Type
// function getValue<КАКОЙ_ТО_ТИП>(
//     value: КАКОЙ_ТО_ТИП
// ): КАКОЙ_ТО_ТИП {
//     return value
// }
Box<string>;
Box<number>;
Box<User>;
Box<T>;
Generic - Шаблон.getValue2<string>(10);
