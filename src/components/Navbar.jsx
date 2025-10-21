import { ImProfile } from "react-icons/im";
import { PiMouseRightClickBold } from "react-icons/pi";


const Navbar = () => {
    return ( 
        <header className="flex p-8 justify-between text-black bg-slate-400">
            <div className="text-center justify-center">
                <h1 className="p-4 font-black text-2xl"> <ImProfile className="inline text-base"/>Persona</h1>
            </div> 
            <ul className="flex flex-row gap-15 text-center p-3">
                <li>About me</li>
                <li>Skills</li>
                <li>Projects</li>
                <li>Contact me</li>
            </ul>
            <button className="p-2 h-10  text-white text-sm border-black bg-slate-950">Resume <PiMouseRightClickBold  className="inline text-base "/></button>
        </header>
);
}
 
export default Navbar;     