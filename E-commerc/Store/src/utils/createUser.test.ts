import { expect, test } from "vitest"
import { createUser } from "./createUser"

let user = {
    name:"Alex",
    active: true
}
test("Return new user", () => {
    expect(createUser("Alex")).toEqual(user)
})