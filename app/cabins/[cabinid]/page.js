import {getCabinById} from "@/app/_lib/data-service"
import Image from "next/image"
import TextExpander from "@/app/_components/TextExpander"

export async function generateMetadata({params}) {
    const meta = await getCabinById(params.cabinid)

    return {title : `Cabin ${meta.id}`}
}

export const revalidate = 0;

const CabinDetailsPage = async ({params}) =>{

    const cabindata = await getCabinById(params.cabinid)
    
    return (
        <div className="max-w-5xl mx-auto py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 rounded-lg border border-primary-800 bg-primary-900 overflow-hidden">
                <div className="relative min-h-[300px] bg-primary-800">
                    <Image
                        src={cabindata['Image']}
                        alt={cabindata['Cabin Type']}
                        fill
                        className="object-cover"
                    />
                </div>

                <div className="flex flex-col gap-5 p-8">
                    <h1 className="text-4xl font-semibold text-accent-400">
                        {cabindata['Cabin Type']}
                    </h1>

                
                        <TextExpander>{cabindata['Description']}</TextExpander>
                    

                    <p className="mt-auto text-2xl font-medium text-primary-100">
                        <span className="text-accent-400">${cabindata['Cabin Price']}</span>
                        <span className="text-base text-primary-400"> / night</span>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default CabinDetailsPage