import React from "react";
import Lenis from "lenis";

// Components
import Canva from "../Components/Canva";
import Hunter from "../Components/Hunter";
import BigButton from "../Components/Buttons/BigButton";

// Icons
import {
  Menu,
  MoveRight,
  Play,
  Toolbox,
  Zap,
  ClockFading,
  Fuel,
  Timer,
} from "lucide-react";

const NAV_CENTER_LINKS = [
  {
    label: "HOME",
  },
  {
    label: "BIKE",
  },
  {
    label: "PERFORMANCE",
  },
  {
    label: "DESIGN",
  },
  {
    label: "GALLERY",
  },
  {
    label: "ACCESSORIES",
  },
];

const SPECS = [
  {
    icon: Toolbox,
    value: "349",
    unit: "CC",
    label: "J-SERIES ENGINE",
  },
  {
    icon: Zap,
    value: "20.2",
    unit: "BHP",
    label: "POWER",
  },
  {
    icon: ClockFading,
    value: "27",
    unit: "NM",
    label: "TORQUE",
  },
  {
    icon: Fuel,
    value: "36",
    unit: "Km/l",
    label: "MILEAGE",
  },
  {
    icon: Timer,
    value: "114",
    unit: "Km/h",
    label: "TOP SPEED",
  },
];

function Landing() {
  const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.1,
  });

  return (
    <div className="w-full h-fit relative overflow-hidden">
      {/* PAGE 1 */}
      <div className="w-full min-h-fit flex flex-col relative overflow-hidden rounded-b-2xl shadow-2xl">
        {/* Hunter  */}
        <div className="w-full h-full absolute top-1/2 -translate-y-1/2 right-0 z-1">
          <img
            className="w-fit h-[160vh] mt-[-8vw] ml-auto mr-[14vw]"
            src="/Images/Hunter.png"
            alt="Hunter"
          />
        </div>

        {/* HUNTER BG */}
        <div className="h-[110vh] absolute bottom-0 right-0 z-0">
          <img
            className="w-full h-full"
            src="/Images/Hunter_Bg.png"
            alt="Hunter_Background"
          />
        </div>

        {/* NAVIGATION BAR */}
        <nav className="w-full h-fit flex justify-between items-center px-[1.5vw] pr-[2.5vw] py-[0.5vw] z-10">
          {/* LEFT */}
          <div className="w-[8vw]">
            <img
              className="w-full object-cover"
              src="/Images/Logo.png"
              alt="Royal Enfield Logo"
            />
          </div>

          {/* CENTER */}
          <div className="flex items-start gap-[3.5vw]">
            {NAV_CENTER_LINKS.map((e, i) => (
              <div
                key={i}
                className="flex flex-col gap-[0.5vw] justify-center items-center"
              >
                <h6
                  className={`text-[0.65vw] font-extrabold font-[Inter] ${
                    i !== 0 ? "text-[#31333a]" : "text-[#121820]"
                  }`}
                >
                  {e.label}
                </h6>

                {i === 0 && (
                  <hr className="w-full border-[1.6px] border-blue-600 rounded-full" />
                )}
              </div>
            ))}
          </div>

          {/* RIGHT */}
          <div className="flex items-center justify-center gap-[0.5vw]">
            <h6 className="text-[0.65vw] font-extrabold font-[Inter] text-gray-900">
              MENU
            </h6>
            <Menu className="text-gray-900" />
          </div>
        </nav>

        {/* MAIN HERO CONTENT */}
        <div className="w-full h-full px-[4vw] py-[2.5vw]">
          <h6 className="font-[League_Gothic] text-[1.2vw] text-[#31333a] tracking-[0.3vw] mb-[1.5vw] ml-[0.9vw]">
            BUILT FOR THE STREETS
          </h6>

          <h1 className="font-[League_Gothic] text-[20vw] text-[#121820] tracking-[-0.5vw] leading-[15vw]">
            HUNTER
          </h1>

          <h1 className="font-[League_Gothic] text-[16vw] [-webkit-text-stroke:0.12vw_#6790C4] text-transparent tracking-[-0.5vw] leading-[13vw] mt-[1vw]">
            350
          </h1>

          <h4 className="font-[Inter] text-[1.2vw] text-[#31333a] leading-[1.8vw] mt-[1.5vw]">
            Light. Agile. UnStoppable. <br />
            The Hunter 350 is your ultimate <br />
            partner for every street you own.
          </h4>

          <div className="w-fit flex justify-center items-center gap-[1vw] mt-[1.5vw] relative z-10">
            <BigButton size={"md"} icon={MoveRight}>
              EXPLORE THE BIKE
            </BigButton>

            <button className="group text-[#0A0F1D] text-[0.75vw] font-[Inter] font-bold flex justify-center items-center gap-[1vw] py-[1vw] px-[2.5vw] cursor-pointer transition-all duration-300 hover:-translate-y-1">
              WATCH VIDEO
              <div
                className="
            p-[0.75vw] border border-[#0A0F1D] rounded-full
            transition-all duration-300 ease-out
            group-hover:scale-110
            group-hover:rotate-12
            group-hover:bg-[#0A0F1D]
          "
              >
                <Play
                  size={12}
                  fill="currentColor"
                  stroke="currentColor"
                  className="
              transition-all duration-300
              group-hover:text-white
              group-hover:scale-110
            "
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* PAGE 2 */}
      <div className="w-full h-[100vh] min-h-fit px-16 py-10 relative overflow-hidden">
        {/* SPECS */}
        <div className="w-full h-[17vh] bg-white flex justify-between items-center px-14 rounded-2xl shadow-xl">
          {SPECS.map((spec, index) => {
            const Icon = spec.icon;

            return (
              <React.Fragment key={spec.label}>
                <div className="flex justify-center items-center gap-[2vw]">
                  <Icon
                    strokeWidth={1.5}
                    className="w-[2vw] h-[2vw] text-[#31333a]"
                  />

                  <div className="flex flex-col justify-center items-start gap-[0.5vw]">
                    <div className="flex justify-center items-end gap-0.5">
                      <h4 className="font-[League_Gothic] text-[3vw] text-[#121820] leading-[2.5vw]">
                        {spec.value}
                      </h4>

                      <h6 className="font-[League_Gothic] text-[1.5vw] text-[#121820] leading-[1vw]">
                        {spec.unit}
                      </h6>
                    </div>

                    <h6 className="font-[Inter] font-semibold text-[0.8vw] text-[#31333a] leading-[1vw]">
                      {spec.label}
                    </h6>
                  </div>
                </div>

                {index !== SPECS.length - 1 && (
                  <div className="w-[0.1vw] h-[3.5vw] rounded-full bg-gray-200"></div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* PERFORMANCE SECTION */}
        <div className="w-full py-10">
          <div className="w-full h-[55vh] bg-white rounded-2xl shadow-xl overflow-hidden flex">
            {/* LEFT */}
            <div className="w-[38%] h-full flex flex-col justify-center px-14">
              <h6 className="font-[League_Gothic] text-[1vw] tracking-[6px] text-[#31333a]">
                ENGINEERED FOR
              </h6>

              <h2 className="font-[League_Gothic] text-[4vw] text-[#121820] leading-[3.5vw] mt-3">
                PURE PERFORMANCE.
              </h2>

              <div className="w-[3vw] h-[0.15vw] bg-blue-600 rounded-full mt-6"></div>

              <p className="font-[Inter] text-[0.95vw] text-[#31333a] leading-[1.8vw] mt-8">
                The 349cc J-series engine delivers refined power with a punchy
                character. Smooth in the city, thrilling on the open road.
              </p>

              <BigButton
                size={"md"}
                icon={MoveRight}
                variant={"outlined"}
                className={"w-fit mt-10"}
              >
                DISCOVER PERFORMANCE
              </BigButton>
            </div>

            {/* RIGHT */}
            <div className="w-[62%] h-full">
              <img
                className="w-full h-full object-cover"
                src="/Images/Engine.jpg"
                alt="Engine"
              />
            </div>
          </div>
        </div>

        {/* COLOR VARIANTS */}
        <div className="w-full py-6">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h6 className="font-[League_Gothic] text-[1vw] tracking-[6px] text-[#31333a]">
                CHOOSE YOUR VIBE
              </h6>

              <h2 className="font-[League_Gothic] text-[3.5vw] text-[#121820] leading-none mt-2">
                COLOR VARIANTS
              </h2>

              <div className="w-[3vw] h-[0.15vw] bg-blue-600 rounded-full mt-5"></div>
            </div>

            <BigButton
              size={"md"}
              icon={MoveRight}
              variant={"ghost"}
              className={"w-fit mt-10"}
            >
              VIEW ALL COLORS
            </BigButton>
          </div>

          <div className="flex justify-between gap-6">
            {[
              {
                image: "/Images/Blue.jpg",
                color: "REBEL BLUE",
                dot: "#3B82F6",
              },
              {
                image: "/Images/Grey.jpg",
                color: "DAPPER GREY",
                dot: "#9CA3AF",
              },
              {
                image: "/Images/Black.jpg",
                color: "FACTORY BLACK",
                dot: "#000",
              },
              {
                image: "/Images/Green.jpg",
                color: "METRO GREEN",
                dot: "#556B2F",
              },
            ].map((bike, index) => (
              <div
                key={index}
                className="group w-[24%] bg-white rounded-xl p-8 shadow-lg
                           border border-transparent
                           hover:border hover:border-blue-400
                           hover:shadow-2xl hover:-translate-y-2
                           hover:scale-[1.03]
                           transition-all duration-300 ease-out
                           cursor-pointer"
              >
                <img
                  src={bike.image}
                  alt="Bikes"
                  className="w-fit h-[18vh] mx-auto object-contain
                             rounded-2xl shadow-xl
                             group-hover:scale-110
                             transition-transform duration-500 ease-out"
                />

                <div className="flex items-center gap-4 mt-6">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ background: bike.dot }}
                  ></div>

                  <h6 className="font-[Inter] text-[0.85vw] font-medium">
                    {bike.color}
                  </h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PAGE 3 */}
      <div className="w-full relative overflow-hidden">
        {/* EXPERIENCE SECTION */}
        <div className="w-full h-[55vh] mt-16 flex">
          {/* LEFT */}
          <div className="w-1/2 h-full overflow-hidden">
            <img
              src="/Images/Rider.jpg"
              alt="Rider"
              className="w-full h-[102%] object-cover"
            />
          </div>

          {/* RIGHT */}
          <div className="w-1/2 h-full bg-[#F5F5F5] flex flex-col justify-center px-20">
            <h2 className="font-[League_Gothic] text-[4vw] text-[#121820] leading-[3.5vw]">
              OWN EVERY STREET. <br />
              RIDE WITHOUT LIMITS.
            </h2>

            <div className="w-[3vw] h-[0.15vw] bg-blue-600 rounded-full mt-6"></div>

            <p className="font-[Inter] text-[0.95vw] text-[#31333a] leading-[1.8vw] mt-8">
              Lightweight. Nimble. Built to cut through traffic and turn every
              ride into freedom.
            </p>

            <BigButton
              size={"md"}
              icon={MoveRight}
              variant={"outlined"}
              className={"w-fit mt-10"}
            >
              EXPLORE THE EXPERIENCE
            </BigButton>
          </div>
        </div>

        <footer className="w-full px-16 py-10 flex justify-between items-center">
          <img src="/Images/Logo.png" className="w-[150px]" alt="" />

          <div className="flex gap-16">
            <h6 className="font-[Inter] text-[0.8vw] font-semibold">BIKE</h6>
            <h6 className="font-[Inter] text-[0.8vw] font-semibold">SERVICE</h6>
            <h6 className="font-[Inter] text-[0.8vw] font-semibold">RIDES</h6>
            <h6 className="font-[Inter] text-[0.8vw] font-semibold">
              STORE LOCATOR
            </h6>
            <h6 className="font-[Inter] text-[0.8vw] font-semibold">SUPPORT</h6>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default Landing;
