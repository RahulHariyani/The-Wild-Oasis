import { getCabins } from "../_lib/data-service";
import Image from 'next/image'
import Link from "next/link"
import Filter from "../_components/Filter";

export const metadata = {
    title: "Cabins"
}

const Cabins = async ({searchParams}) => {

    var cabinsData = await getCabins();
    const querystirngparam = searchParams;

    if(querystirngparam.price=="under2000"){
       cabinsData = cabinsData.filter((cabin)=>cabin['Cabin Price']<=2000)
    }
    if(querystirngparam.price=="above2000"){
       cabinsData = cabinsData.filter((cabin)=>cabin['Cabin Price']>2000)
    }
  return (
    <section className="py-12">
      <h1 className="text-4xl font-semibold text-accent-400 mb-6">
        Our Cabins
      </h1>
      <p className="max-w-3xl text-lg text-primary-300 leading-relaxed mb-5">
        Cozy luxury cabins, fully equipped and surrounded by stunning mountain
        views. Choose the perfect retreat for your next getaway.
      </p>
      
      <div className="filter-section flex justify-end mb-8">
        <Filter/>
      </div>
      <div className="cabins-section">
        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {cabinsData.map((cabin)=>(
            <li className="flex overflow-hidden rounded-lg border border-primary-800 bg-primary-900 hover:border-accent-500 transition-colors">
                <div className="relative w-40 flex-shrink-0 bg-primary-800">
                    <Image src={cabin['Image']} width="160" height="160" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-col gap-2 p-5">
                    <span className="text-xl font-semibold text-accent-400">{cabin['Cabin Type']}</span>
                    <span className="text-sm text-primary-300 leading-relaxed line-clamp-3">{cabin['Description']}</span>
                    <span className="mt-auto text-lg font-medium text-primary-100">
                        <span className="text-accent-400">${cabin['Cabin Price']}</span>
                        <span className="text-sm text-primary-400"> / night</span>
                    </span>
                    <button><Link href={`/cabins/${cabin.id}`}>Details and Reservation</Link></button>
                </div>
            </li>
        ))}
        </ul>
      </div>
    </section>
  );
};

export default Cabins;