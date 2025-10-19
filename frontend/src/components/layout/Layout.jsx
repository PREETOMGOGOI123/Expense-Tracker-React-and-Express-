import Navbar from './Navbar'
import SideBar from './Sidebar'
export default function Layout({ children }) {
    return (
        <div className=" min-h-screen bg-base-200 p-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div className="col-span-1 md:col-span-2">
                    <Navbar />
                </div>

                <div className="col-span-1 md:col-span-2">
                    <SideBar>
                        {children}
                    </SideBar>
                </div>

                {/* <div className="col-span-1">
                    <div class="card bg-secondary text-secondary-content shadow-xl">
                        <main class="card-body">
                            {children}
                        </main>
                    </div>
                </div> */}
            </div>
        </div>
    )
}