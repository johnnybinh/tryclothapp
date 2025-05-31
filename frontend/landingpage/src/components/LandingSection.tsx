import { Button } from "./ui/button";
import homescreen from "/homescreen.png";

const LandingSection = () => {
  return (
    <div className="p-12 flex flex-col items-center">
      <div id="heading" className="flex flex-col gap-4">
        <div className="text-3xl font-bold flex flex-col items-center gap-1">
          TryClothApp
          <p className="text-xl font-medium">
            Your all-in-one solution for shopping and virtual try-ons.
          </p>
          <div className="w-32 ">
            <Button className="w-full font-semibold" disabled>
              Github
            </Button>
          </div>
        </div>
        <div className="w-screen  overflow-hidden relative gap-2 flex justify-center">
          <img
            src={homescreen}
            className="-translate-y-10 h-160 w-fit "
            alt="phone"
          />
          <img
            src={homescreen}
            className="-translate-y-10 h-160 w-fit "
            alt="phone"
          />
          <img
            src={homescreen}
            className="-translate-y-10 h-160 w-fit "
            alt="phone"
          />
          <img
            src={homescreen}
            className="-translate-y-10 h-160 w-fit "
            alt="phone"
          />
        </div>
      </div>
    </div>
  );
};

export default LandingSection;
