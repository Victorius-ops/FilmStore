import { expect, test, describe, it } from "vitest"
import { multiply } from "./multiply."

describe("Product of two numbers", () => {
    it("Product of 2 and 3", () => {
        expect(multiply(2,3)).toBe(6)
    })
    it("Product of 5 and 5", () => {
        expect(multiply(5,5)).toBe(25)
    })
    it("Product of 10 and 0", () => {
        expect(multiply(10,0)).toBe(0)
    })
})
