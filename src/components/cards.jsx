import { FaJs } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { SiGithubactions } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaHtml5 } from "react-icons/fa";
import { SiCsswizardry } from "react-icons/si";
import { PiFigmaLogoFill } from "react-icons/pi";





const cards = () => {
    return ( 
        <div className="flex p-6 flex-col">
            <h3 className="justify-center font-bold text-4xl  text-center ">MY SKILLS</h3>
            <div className="flex flex-row-2 p-5 text-8xl  gap-10 px-4 ">
                <FaJs className="border "/>
                <FaReact className="border"/>
                <SiGithubactions className="border"/>
                <RiTailwindCssFill className="border"/>
                <FaHtml5 ClassName="border"/>
                <SiCsswizardry className="border"/>
                <PiFigmaLogoFill className="border"/>




            </div>
        </div>
        
     );
}
 
export default cards;
<div>
    <h3>MY SKILLS</h3>
</div>

