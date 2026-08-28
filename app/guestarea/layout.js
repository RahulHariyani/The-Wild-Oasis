import Sidebar from "@/app/_components/Sidebar"

const Layout = ({ children }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-[16rem_1fr] gap-8 py-8">
            <section>
                <Sidebar />
            </section>
            <div className="min-w-0">{children}</div>
        </div>
    )
}

export default Layout