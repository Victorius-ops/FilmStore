import { describe, expect, it,  } from "vitest"
import { isAdult } from "./CanEnter"


describe("User age enough to enter", () => {
    it("17 is Adult", () => {
        expect(isAdult(17)).toBe(false)
    })
    it("18 is Adult", () => {
        expect(isAdult(18)).toBe(true)
    })
    it("25 is Adult", () => {
        expect(isAdult(25)).toBe(true)
    })
})