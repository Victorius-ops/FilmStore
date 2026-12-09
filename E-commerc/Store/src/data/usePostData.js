import { create } from "zustand";
import { devtools } from "zustand/middleware";

export const PostData = create(devtools((set) => ({})));
