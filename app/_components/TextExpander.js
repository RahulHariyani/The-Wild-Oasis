"use client"

import { useState } from "react"


const TextExpander = ({children}) =>{

    const[isExpander, setIsExpanded] = useState(false)

    function handleClick() {
        setIsExpanded(prev=>prev?false:true)
    }

    console.log(isExpander)

    return(
        <p className="text-lg leading-relaxed text-primary-300">
            {isExpander ? children : children.split(" ").slice(0, 40).join(" ")+ "..."}
            <br/>
            <button onClick={handleClick}>Show More</button>
        </p>
    )
}

export default TextExpander