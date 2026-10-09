import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, test} from "vitest";
import { Greeting } from "./Greetin";
import userEvent from "@testing-library/user-event";

afterEach(() => {
    cleanup()
})

test("shows the user name", () => {
    render(<Greeting name="Alex" />)

    expect(
        screen.getByRole("heading", { name: "Hello, Alex" })
    ).toBeInTheDocument()
})

test("increments count after clicking +1", async () => {
    const user = userEvent.setup()
    render(<Greeting name="Alex" />)

    expect(screen.getByText("Count: 0")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "+1" }))

    expect(screen.getByText("Count: 1")).toBeInTheDocument()
})