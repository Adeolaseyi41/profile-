import { HiMiniArrowTopRightOnSquare } from "react-icons/hi2";

const Project = () => {
  return (
    <div className="w-[1440] bg-slate-900 px-6 py-8 text-white ">
      <h2 className="text-center font-bold text-2xl">My Projects</h2>
      <div className="flex justify-center w-[300] p-4 py-8">
        <img src="public/image 770 (1).png" alt="Ngo blog" className="p-4 px-10 w-100"/>
        <div className="">
        <h2 className="text-4xl font-Extrabold" >01</h2>
        <h4 className="font-bold px-2 text-3xl w-lg">Blog Website Template</h4>
        <p className="text-base w-md">
          I'm Evren Shah Lorem Ipsum is simply dummy text of the printing and
          typesetting industry. Lorem Ipsum has been the industry's standard
          dummy text ever since the 1500s, when an unknown printer took a galley
          of type and scrambled it to specimen book. when an unknown printer
          took a galley of type and scrambled it to specimen book.
        </p>
        <HiMiniArrowTopRightOnSquare />

        </div>
      </div>
      <div className="flex justify-center w-[300] p-4 py-8"> 
        <div className="px-">

        <h2 className="font-extrabold text-4xl px-10">02</h2>
        <h4 className="font-bold px-2 text-3xl w-lg ">Tech card website template</h4>
        <p className="text-base w-md px-8">
          I'm Evren Shah Lorem Ipsum is simply dummy text of the printing and
          typesetting industry. Lorem Ipsum has been the industry's standard
          dummy text ever since the 1500s, when an unknown printer took a galley
          of type and scrambled it to specimen book. when an unknown printer
          took a galley of type and scrambled it to specimen book.
        </p>
        <HiMiniArrowTopRightOnSquare />
        </div>
        <img src="public/image 770 (2).png" alt="techacad" className="p-4 px-40 w-150" />

      </div>
      <div className="flex justisfy-center w-[300] p-4 py-8">
        <img src="public/image 770.png" alt="e-commerce" className="p-4 px-40 w-150"/>
        <div className="">

        <h2 className="font-extrabold text-4xl">03</h2>
        <h4 className="font-bold px-2 text-3xl w-lg">Euphoria - Ecommerce (Apparels) Website Template</h4>
        <p className="text-base w-md font-normal">
          I'm Evren Shah Lorem Ipsum is simply dummy text of the printing and
          typesetting industry. Lorem Ipsum has been the industry's standard
          dummy text ever since the 1500s, when an unknown printer took a galley
          of type and scrambled it to specimen book. when an unknown printer
          took a galley of type and scrambled it to specimen book.
        </p>
        <HiMiniArrowTopRightOnSquare />
        </div>

      </div>
    </div>
  );
};

export default Project;
