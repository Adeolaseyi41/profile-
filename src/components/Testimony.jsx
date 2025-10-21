import { RxAvatar } from "react-icons/rx";

const Testimony = () => {
  return (
    <div className="flex flex-col p-10 w-5xl">
      <h2 className="text-2xl text-center font-bold">My Testimonial</h2>
      <div className="flex flex-row gap-10 p-6">
        <div className="border w-sm p-4 rounded-3xl">
          <RxAvatar className="text-4xl mx-20" />
          <p>
            I recently had to jump on 10+ different calls across eight different
            countries to find the right owner.
          </p>
          <span className=" border border-solid w-lg h-1"></span>
          <h3 className="font-bold">smith joes</h3>
        </div>
        <div className="border w-sm p-4 rounded-3xl bg-slate-900 text-white">
          <RxAvatar className="text-4xl mx-20" />
          <p>
            I recently had to jump on 10+ different calls across eight different
            countries to find the right owner.
          </p>
          <span className="border border-solid bg-slate-900 h-1 w-lg"></span>
          <h3 className="font-bold ">Willso Dan</h3>
        </div>
        <div className="border w-sm p-4 rounded-3xl">
          <RxAvatar className="text-4xl mx=20" />
          <p>
            I recently had to jump on 10+ different calls across eight different
            countries to find the right owner.
          </p>
          <span className="border border-solid bg-slate-900 h-1 2-lg"></span>
          <h3 className="font-bold">Willso Dan</h3>
        </div>
      </div>
    </div>
  );
};

export default Testimony;
