import { ImProfile } from "react-icons/im";
const Footer = () => {
    return ( 
        <div className="flex p-3 justify-between w-[1440] px-4 py-3 bg-slate-900 text-white">
            <div className="text-center justify-center">
            <h4 className="  font-bond text-2xl"> <ImProfile className="inline text-base "/> Persona</h4>

            </div>
            <div className="px-4 text-center justify-center">
                <span className="text-base font-semibold">@ 2025 persona</span>
                <p>made in figma</p>
            </div>
        </div>

     );
}
 
export default Footer;