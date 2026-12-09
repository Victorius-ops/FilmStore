import axios from "axios"
import React, { use, useRef, useState } from "react"
import { create } from "zustand"

// Readonly types
type User = {
    readonly id: number
    name: string
}

const user: User = {
    id: 1,
    name: "Alex"
}
user.name = "Max"
user.id = 2

// Union Types
let testid: string | number = 123

testid = 5
testid = 'asd'
testid = true

// Literal Types

// "todo" | "doing" | "done"

type Status = 
    | "todo"
    | "doing"
    | "done"
    | "banana"

let test_status: Status = "todo"
test_status = "done"
test_status = "banana"


// Task type
type TaskColumn =
    |"todo" 
    | "done" 
    | "banana"

// type alias
type Task = {
    id: number
    title: string
    column: TaskColumn
    order: number | string
}
const task: Task = {
    id: 1,
    title: "Сделать header",
    column: "todo",
    order: 0
}

// interface
interface User1 {
    name: string 
    age: number
}

const user1: User1 = {
    name: "alex",
    age: 15
}

function multiply(a: number, b: number): number {
    return a * b
}

let a = multiply(5, 2)
multiply(5, "2")

function logMessage(message: string): void {
    console.log(message)
}
logMessage("asdasd")

function greet(name: string, age?: number): string {
    if (age === undefined) {
        return `Привет, ${name}`
    } 
    return `Привет, ${name}, тебе ${age} лет`
}
greet("Gosha")

type DeleteHandler = (id: number) => void

// (id: string) => void 
const deleteTask: DeleteHandler = (id) => {
    console.log("Удалён: ", id)
}

const c = "asd"

const d: () => number = () => {
    return 500
}


// any - для этого значения не проверяй нормально, что со мной делают
let data: any = 10
data = "hello"
data = {}
data.foo.bat.baz()

// unknown

let value: unknown = 123123

if (typeof value === "string") {
    console.log(value.toUpperCase())
}

// null & undefined

type User2 = {
    name: string
}

let currentUser: User2 | null = null 

currentUser = {
    name: "Alex"
}


const [test, setTest] = useState<number>(0)

// function useState<T>(initialValue: T) {
//     //...
// }

// "Я напишу тип после каждой переменной, чтобы выглядело профессионально."

interface User12 {
    id: number
    name: string
    email: string
}

const [user12, setUser12] = useState<User12 | null>(null)

setUser12({
    id: 1,
    name: "Alex",
    email: "alex@mail.com"
})

const [tasks, setTasks] = useState<User12[]>([])


function TestA(props) {
    return (
        <div>
            
        </div>
    )
}

React.ReactNode - Всё, что React умеет нормально показать внутри JSX

<Card title="Hello">
    <>
        <p>asd</p>
        <p>asd</p>
    </>
</Card>

<button onClick={deleteUser}>Удалить</button>

HTMLInputElement
HTMLButtonElement
HTMLFormElement
HTMLDivElement
HTMLTextAreaElement
HTMLSelectElement

function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
}

<form onsubmit={handleSubmit} />

const numberRef = useRef("asd")
numberRef.current

const inputRef = useRef<HTMLInputElement>(null)


interface Todo {
    id: number 
    title: string
    completed: boolean 
}

const todo: Todo = {
    id: 1,
    title: "Learn TypeScript",
    completed: false
}

interface TodoStore {
    todos: Todo[]
    loading: boolean
    error: string | null

    addTodo: (todo: Todo) => void
    removeTodo: (id: number) => void
    // fetchTodos: () => 
}
// create<T>()(...)

const useTodoStore = create<TodoStore>()((set) => ({
    todos: [],
    loading: false,
    error: null,

    addTodo: (todo) => {
        set((state) => ({
            todos: [...state.todos, todo]
        }))
    },

    removeTodo: (id) => {
        set((state) => ({
            todos: state.todos.filter((todo) => todo.id !== id)
        }))
    },

    // fetchTodos: (todo) => {

    // },
}))

function TodoList() {
    const todos = useTodoStore((state) => state.todos)
    const removeTodo = useTodoStore((state) => state.removeTodo)

    return (
        <ul>
            {
                todos.map((todo) => (
                    <li key={todo.id}>
                        {todo.title}
                        <button onClick={() => removeTodo(todo.id)}>Delete</button>
                    </li>
                ))
            }
        </ul>
    )
}

async function getNumberLate(): Promise<number> {
    return 10
}

async function getTodos(): Promise<Todo[]> {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1/todos")
    const data: Todo[] = await response.json()
    return data
}

const response = await axios.get<Todo[]>("https://jsonplaceholder.typicode.com/users/1/todos")


type Props = {name: string; age: number}



function UseCard({name,age}:{name: string; age: number}){
const message="Hello"
return <div><h2>{name}</h2><p>{age}</p></div>
}



const unusedValue = 123

function UserCard({ name, age }: Props) {
    return <div>{name}: {age}</div>
}


const age = 18

if (age > 1000) {
    console.log("Очень взрослый пользователь")
}

// npm install --save-dev --save-exact prettier@3.9.6
// --save-dev - инструмент нужен при разработке, а не как runtime библиотека приложения
// --save-exact - зафиксировать точную версию, чтобы форматирование у команды не прыгало

// .prettierrc
// .prettierignore

// npx prettier . --write -> запуск Prettier
// npx prettier . --check 

// export function sum(a: number, b: number) {
//     return a + b
// }

// console.log(sum(2, 3))
// npm install -D vitest