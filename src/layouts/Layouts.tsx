import { Outlet } from "react-router-dom";
import ComponentsNavbar from "../components/Navbar";


export default function Layouts() {
    return (
        <>
            <ComponentsNavbar />
            <Outlet />
        </>
    )
}
