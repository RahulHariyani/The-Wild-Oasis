"use client"

import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation"

const Filter = () => {

    const parms = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    function handleClick(filter){
        const searchparms = new URLSearchParams(parms)
        searchparms.set("price",filter)
        router.replace(`${pathname}?${searchparms.toString()}`)
    }

    const activeFilter = parms.get("price") ?? "all";

    const buttonClass = (value) =>
        `px-5 py-2 text-sm font-medium transition-colors ${
            activeFilter === value
                ? "bg-accent-500 text-primary-950"
                : "text-primary-200 hover:bg-primary-800"
        }`;

    return (
        <div className="inline-flex overflow-hidden rounded-lg border border-primary-800 divide-x divide-primary-800">
            <button onClick={()=>handleClick("all")} className={buttonClass("all")}>Show All</button>
            <button onClick={()=>handleClick("under2000")} className={buttonClass("under2000")}>Under 2000</button>
            <button onClick={()=>handleClick("above2000")} className={buttonClass("above2000")}>Above 2000</button>
        </div>
    )
}

export default Filter