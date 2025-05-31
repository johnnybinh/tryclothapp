import homescreen from "/homescreen.png";

const Tryon = () => {
  return (
    <div className="w-screen h-screen  flex justify-center items-center px-24">
      <div className="w-1/3  overflow-hidden relative gap-2 flex justify-center">
        {" "}
        <img
          src={homescreen}
          className="-translate-y-12 h-180 w-fit "
          alt="phone"
        />
      </div>
      <div className="w-1/2 flex flex-col justify-end gap-4 items-center">
        <h1 className="font-bold text-5xl">Your virtual fitting room!</h1>
        <p className=" text-3xl flex flex-col">
          Try on clothes in seconds—anytime, anywhere!
        </p>
      </div>
    </div>
  );
};

export default Tryon;
