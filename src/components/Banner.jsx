import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";

const Banner = () => {
  return (
    <div className="flex p-9">
      <div className=" p-4">
       <div className="w-80">
        <h1 claaName="text-4xl">Hello I am Adenusi Adeola.</h1>
        <h2 className="text-2xl w-60">Frontend developer Based in Nigeria</h2>
       </div>
       <div>
        <p className="text-xs  h-5 w-86">
          I'm Adenusi Adeola Lorem Ipsum is simply dummy text of the printing and
          typesetting industry. Lorem Ipsum has been the industry's standard
          dummy text ever since the 1500s, when an unknown printer took a galley
          of type and scrambled it to specimen book.
        </p>
       </div>
      </div>
      <div className="flex gap-8 absolute top-99 left-12">
        <FaGithub  />
        <FaLinkedinIn/>
      </div>
      <div className="relative size-89 ">
        <img src="public/WhatsApp Image 2025-04-07 at 09.49.16_ee90d2c6.jpg" alt="" className="h-70 relative left-70"/>
      </div>
    </div>
  );
};

export default Banner;
