"use client";

import {useAtomValue} from "jotai";
import {countAtom} from "@/app/config/atoms";

export default function Counter2() {
    const count = useAtomValue(countAtom);
    return (
        <div className="text-2xl font-bold">
          count: {count}
        </div>
    );
}