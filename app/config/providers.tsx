import React from "react";
import {Provider as JotaiProvider} from "jotai";

export default function Providers({children}: React.PropsWithChildren) {
    return <JotaiProvider>{children}</JotaiProvider>;
}