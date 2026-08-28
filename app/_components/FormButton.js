"use client"

import { useFormStatus } from "react-dom"

const FormButton = () => {

    const { pending } = useFormStatus()

    return (
        <button className="mt-2 self-end rounded-full bg-accent-500 px-8 py-3 font-medium text-primary-950 hover:bg-accent-400 transition-colors">
            {pending ? "Updating..." : "Update profile"}
        </button>
    )
}

export default FormButton