"use client"

import Link from "next/link";

const NotFound = () => {

    return (
        <div>
            <h1>Page Could Not be Found..</h1>
            <button><Link href="/">Back to HomePage</Link></button>
        </div>

    )
}

export default NotFound;