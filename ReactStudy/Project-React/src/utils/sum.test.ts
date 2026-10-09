import { describe, expect, it, test } from "vitest"
import { sum, correctFormat, isAdult } from "./sum"

it("returns 5 when adding 2 and 3", () => {
    expect(sum(2, 3)).toBe(5)
})

describe("user data", () => {
    test("return correct object" , () => {
        let user = {
            name:"Alex",
            age: 23,
            city: "Pskov"
        }
        expect(correctFormat(user)).toEqual(user)
    })
})

describe("User Adult", () => {
    test("17 - Not Adult", () => {
        expect(isAdult(17)).toBe(false)
    })
    test("18 - Equal Adult", () => {
        expect(isAdult(18)).toBe(true)
    })
    test("20 - Adult", () => {
        expect(isAdult(20)).toBe(true)
    })
})

// toBeTruthy
// ""
// "asd"
// null 
// false
// let name = {}

// if (name?.name) {

// }
// .toBe - ждём точного значение
// .toEqual - Объект/массив по структуре данных
// expect(user).toEqual({ name: "Alex" })
// .toBeTruthy - Является ли значение truthy, JS превращается в true при приведении к boolean
// expect(result).toBeTruthy()
// .toContain - Массив/строка содержит элемент
// expect([1,2,3]).toContain(2)