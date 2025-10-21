import { FaLinkedin } from "react-icons/fa6";
import { FaGithubSquare } from "react-icons/fa";
import { TiSocialFacebookCircular } from "react-icons/ti";
import { SlSocialGoogle } from "react-icons/sl";

const Cardrows = () => {
  return (
    <div className="flex gap-29 px-15 py-14 ">
      <form action="" className="flex flex-col ">
        <div className="flex flex-col p-3 px-12 gap-2">

        <input type="text" placeholder="your name" className="h-12 w-96 border rounded-s-lg p-3" />
        <input type="email" name="" id="" placeholder="Email" className="h-12 w-96 border rounded-s-lg p-3" />
        <input type="text" placeholder="Your webisite(if exists) " className="h-12 w-96 border rounded-s-lg p-3" />
        <input type="text" name="" id="" placeholder="How can i help you?*" className="h-12 w-96 border rounded-s-lg p-3" />
        </div>
        <div className="flex flex-row gap-2 px-12 p-1.5">
        <button className="bg-black border-amber-200 text-white h-14 w-40 text-base rounded-md">Get in touch</button>
          <FaLinkedin  className="border w-14 h-14"/>
          <FaGithubSquare className="border w-14 h-14 bg-slate-800 text-white" />
          <TiSocialFacebookCircular  className="border w-14 h-14"/>
          <SlSocialGoogle className="border w-14 h-14" />
        </div>
      </form>
      <div className=" ">
        <h3 className="font-extrabold text-4xl w-xl">
            Let talk for something special
        </h3>
        <p className="font-normal w-80 text-sm ">I seek to push the limits of creativity to create high-engaging, user-friendly, 
            and memorable interactive experiences.</p>
        <h4 className="font-semibold text-lg ">adeolaseyi41@gmail.com</h4>
        <span className="font-semibold text-base ">+2348133009716</span>
      
      </div>
    </div>
  );
};

export default Cardrows;
