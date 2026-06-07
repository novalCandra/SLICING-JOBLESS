export default function ComponentsNavbar() {
    return (
        <nav className="bg-transparent px-60 py-5 w-full">
            <div className="flex md:flex-row sm:flex-row  justify-between items-center">
                <h1 className="text-2xl font-plusJakarta">Jobless</h1>
                {/* Layout LIST */}
                <div className="flex flex-row justify-between px-5 py-1 cursor-pointer">
                    <ul className="flex md:flex-row sm:flex-col space-x-36">
                        <li className="font-plusJakarta font-bold">Home</li>
                        <li className="font-plusJakarta">Discover</li>
                        <li className="font-plusJakarta">Post a Job</li>
                        <li className="font-plusJakarta">Contact Us</li>
                    </ul>
                </div>
                <button className="px-5 py-3 border-2 border-gray-300 rounded-lg cursor-pointer font-plusJakarta">Sign in</button>
                {/* END Layout LIST */}
            </div>
        </nav>
    )
}
