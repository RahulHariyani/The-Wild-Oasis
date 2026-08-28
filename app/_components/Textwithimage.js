import Image from "next/image"

const Textwithimage = ({text,img,imageposition}) =>{

    const imageOnRight = imageposition == "right";

    return(
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center my-16">
            <div className={`text-lg leading-relaxed text-primary-300 space-y-4 ${imageOnRight ? "md:order-1" : "md:order-2"}`}>
                {text}
            </div>
            <div className={`overflow-hidden rounded-lg ${imageOnRight ? "md:order-2" : "md:order-1"}`}>
                <Image src={img} alt="" className="w-full h-auto object-cover" />
            </div>
        </section>
    )
}

export default Textwithimage