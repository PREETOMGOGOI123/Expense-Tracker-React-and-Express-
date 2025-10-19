export default function Sidebar({ children }) {

    return (
        <div className="drawer lg:drawer-open border-2 border-neutral rounded-lg">
            <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col items-center justify-start py-30">
                {children}
                <label htmlFor="my-drawer-3" className="btn drawer-button lg:hidden">
                    Open drawer
                </label>
            </div>
            <div className="drawer-side border-r-[0.2px] border-neutral">
                <label htmlFor="my-drawer-3" aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="menu bg-base min-h-full w-80 px-10 py-20 gap-20">
                    {/* Sidebar content here */}
                    <li><a className="text-neutral-content text-xl shadow-md shadow-indigo-400 w-40 rounded-md">Dashboard</a></li>
                    <li><a className="text-neutral-content text-xl shadow-md shadow-indigo-400 w-40 rounded-md">Expenses</a></li>
                    <li><a className="text-neutral-content text-xl shadow-md shadow-indigo-400 w-40 rounded-md">Categories</a></li>
                    <li><a className="text-neutral-content text-xl shadow-md shadow-indigo-400 w-40 rounded-md">Reports</a></li>
                </ul>
            </div>
        </div>
    )
}