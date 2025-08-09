"use client";

import {useAtom} from "jotai";
import {countAtom} from "@/app/config/atoms";

export default function Counter() {
    const [count, setCount] = useAtom(countAtom);
    return (
        <div>
            <p>Count: {count}</p>
            <button className="bg-blue-500 text-white p-2 rounded-md cursor-pointer" onClick={() => setCount((c) => c + 1)}>Increment</button>
        </div>
    );
}