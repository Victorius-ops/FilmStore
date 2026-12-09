function TypeScript2 {

type User = {
  id: string
  name: string
  age: number
}
type SuperUser = {
   readonly id: string
    name: string
    age: number
    avatar?: string
    role:   
        | "user"
        | "moderator" 
        | "admin"
}
type userInFunction = {
  name: string
  age: number
  role: "user" | "admin"

}
type createUser = (User: userInFunction) => userInFunction
type deleteUser = () => void
type getUserName = (id: string) => string
type DeleteHandler = (id: string) => void
const handleDelete: DeleteHandler = function() {

}

handleDelete(123)
handleDelete("user-1")

type Profile = {
  name: string
  description?: string
}
function printDescription(profile: Profile) {
  if (profile.description ) {
  return profile.description.toUpperCase()}
  else {
    return "Описание отсутствует"
  }
}
let selectedProfile: Profile | null = null
selectedProfile = {
  name: "Alex",
  description: "hasJob"
}

let data: unknown = {
  name: "Alex"
}

console.log(data.user.profile.avatar.url.toUpperCase()) // При указании any TypeScript не проверяет соответсвие новых данных изначальному типу\переменной

let value: unknown = "hello"
if (typeof value === "string") {
console.log(value.toUpperCase())} 
else {
  console.log("Невернное значение")
}

interface User1 {
userName: String
age: number
isAdmin: boolean
rating: number | null
}
let user:User1 = {
    userName: true,
    age: "Thenty-six",
    isAdmin: 1,
    rating: null
}

const product = {
  title: "iPhone 17",
  price: 1200,
  inStock: true
}

product.price = "1300" // Ошибка потому что ожидался формат string

product.inStock = "yes" // Ошибка потому что  ожидался формат boolean

console.log(product.name) // Ошибка потому что в объекте product отсутсвует свойство name

product.title = 123 // Ошибка потому что  ожидался формат number

// Исправленный вариант
product.price = 1300

product.inStock = true

console.log(product.title)

product.title = "123"

const numbers: number[] = [10, 20, 30]
numbers.push("100") //Ошибка возникает при попытке добавить string к массиву number


let Users1:User = {
    id: "1",
    name: "Alex",
    age: 12
}
let Users2:User ={ 
    id: "2",
    name: "Oleg",
    age: 21
}
let Users3:User = {
    id: "3",
    name: "German",
    age: 126
}
const users: User[] = [Users1, Users2, Users3]
users.push({
  id: "4",
  name: "Alex",
  age: "20" //Ошибка возникает при попытке добавить string к свойству number
}) 
users.map((user) => {
  console.log(user.name)
}) // .map не меняет свойства объекта, только просматривет все значения

let SuperUsers1:SuperUser = {
    id: "1",
    name: "Gerthruda",
    age: 29,
    role: "user"
}
let SuperUsers2:SuperUser ={ 
    id: "2",
    name: "Maximilian",
    avatar: "RomeMan",
    age: 56,
    role: "admin"
}
let SuperUsers3:SuperUser = {
    id: "3",
    name: "Lionela",
    age: 19,
    role: "moderator" 
}
SuperUsers1.id = "new-id" // id имеет свойство readonly, переменную можно объявить только единожды
SuperUsers2.role = "superadmin" // роли "superadmin" не прописана в типе 
SuperUsers3.avatar = 123 // Ожидалось значение string патыемся указать number

type TaskStatus =
  | "todo"
  | "doing"
  | "done"

type Task = {
  id: string
  title: string
  status: TaskStatus
  order: number
  completed: boolean
}

const task1: Task = {
  id: "one", //Получили:number Ожидалось: string Причина: некоректный тип данных

  title: "Сделать Header",
  status: "doing", //Получили: string 'doign' Ожидалось: string  "todo" или "doing" или"done" Причина: опечатка в названии

  order: 1, //Получили:string Ожидалось: number Причина: некоректный тип данных 

  completed: false //Получили:string Ожидалось: boolean Причина: некоректный тип данных 

}

const task2: Task = {
  id: "2",
  title: 'Найти ошибки в TS', // Получили: void  Ожидалось: string Причина: Отсутсвовало обязательное в типе "Task" свойство "title"
  status: "todo",
  order: 2,
  completed: true
}



    return(
        <>
        <h1>Test</h1></>
    )
}