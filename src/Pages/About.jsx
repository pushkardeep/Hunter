import React from "react";
import { Link } from "react-router-dom";

// Icons 
import {
  MoveRight,
  ArrowUpRight,
  Compass,
  Zap,
  ShieldCheck,
  Flag,
} from "lucide-react";

// Components
import Footer from "../Components/Common/Footer";
import BigButton from "../Components/Buttons/BigButton";

const VALUES = [
  {
    icon: Compass,
    title: "BUILT TO EXPLORE",
    description:
      "Every journey is an opportunity to discover something new. We believe in making every ride an unforgettable experience.",
  },
  {
    icon: Zap,
    title: "PURE PERFORMANCE",
    description:
      "Designed to deliver an exciting riding experience with the perfect balance of power, agility, and control.",
  },
  {
    icon: ShieldCheck,
    title: "BUILT TO LAST",
    description:
      "Crafted with attention to detail, reliability, and the spirit of adventure that defines every Royal Enfield.",
  },
  {
    icon: Flag,
    title: "FREEDOM TO RIDE",
    description:
      "We believe the best roads are the ones waiting to be discovered. Ride your way, at your own pace.",
  },
];

function About() {
  return (
    <div className="w-full min-h-screen bg-[#F5F5F5] overflow-hidden">
      {/* INTRODUCTION */}
      <section className="w-full px-[7vw] py-[12vh]">
        <div className="w-full flex items-center gap-[7vw]">
          {/* IMAGE */}
          <div className="w-[50%] h-[65vh] rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/Images/Rider.jpg"
              alt="Hunter rider experience"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* CONTENT */}
          <div className="w-[50%]">
            <h6 className="font-[League_Gothic] text-[1vw] tracking-[0.4vw] text-[#31333a]">
              THE SPIRIT OF RIDING
            </h6>

            <h2 className="font-[League_Gothic] text-[5vw] text-[#121820] leading-[0.9] mt-5">
              IT'S NOT
              <br />
              JUST ABOUT
              <br />
              THE DESTINATION.
            </h2>

            <div className="w-[4vw] h-[0.2vw] bg-blue-600 rounded-full mt-7" />

            <p className="font-[Inter] text-[0.9vw] leading-[1.9vw] text-[#555b65] mt-8">
              Riding is about the moments in between. The open roads, unexpected
              turns, new places, and the freedom to go wherever life takes you.
            </p>

            <p className="font-[Inter] text-[0.9vw] leading-[1.9vw] text-[#555b65] mt-5">
              The Hunter 350 brings together modern urban styling, approachable
              performance, and the unmistakable spirit of Royal Enfield.
            </p>
          </div>
        </div>
      </section>

      {/* DARK BRAND SECTION */}
      <section className="w-full bg-[#121820] px-[7vw] py-[12vh] relative overflow-hidden">
        <div className="absolute right-[-5%] top-0 opacity-[0.08]">
          <h1 className="font-[League_Gothic] text-[25vw] text-white leading-none">
            RIDE
          </h1>
        </div>

        <div className="relative z-10">
          <h6 className="font-[League_Gothic] text-[1vw] tracking-[0.4vw] text-[#8DAED8]">
            WHAT DRIVES US
          </h6>

          <h2 className="font-[League_Gothic] text-[6vw] text-white leading-[0.9] mt-5">
            MADE FOR THE
            <br />
            <span className="text-transparent [-webkit-text-stroke:0.12vw_#6790C4]">
              UNPREDICTABLE.
            </span>
          </h2>

          <div className="w-[4vw] h-[0.2vw] bg-blue-500 rounded-full mt-8" />

          <p className="font-[Inter] text-[0.95vw] leading-[1.9vw] text-gray-300 max-w-[40vw] mt-8">
            We believe a motorcycle should be more than a machine. It should be
            an extension of your personality, a companion for your adventures,
            and a reason to take the longer route.
          </p>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="w-full px-[7vw] py-[12vh]">
        <div className="mb-14">
          <h6 className="font-[League_Gothic] text-[1vw] tracking-[0.4vw] text-[#31333a]">
            WHAT WE BELIEVE IN
          </h6>

          <h2 className="font-[League_Gothic] text-[5vw] text-[#121820] leading-none mt-3">
            THE WAY WE RIDE.
          </h2>

          <div className="w-[4vw] h-[0.2vw] bg-blue-600 rounded-full mt-5" />
        </div>

        <div className="grid grid-cols-2 gap-6">
          {VALUES.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-10 shadow-lg
                hover:-translate-y-2 hover:shadow-2xl
                transition-all duration-300 group"
              >
                <div className="flex justify-between items-center">
                  <div
                    className="w-14 h-14 rounded-full bg-[#EDF3FA]
                  flex items-center justify-center
                  group-hover:bg-[#121820] transition-colors duration-300"
                  >
                    <Icon
                      size={24}
                      strokeWidth={1.5}
                      className="text-[#121820] group-hover:text-white transition-colors"
                    />
                  </div>

                  <span className="font-[League_Gothic] text-[2vw] text-[#6790C4]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-[League_Gothic] text-[2.5vw] text-[#121820] mt-8">
                  {item.title}
                </h3>

                <p className="font-[Inter] text-[0.85vw] leading-[1.8vw] text-[#555b65] mt-4">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="w-full px-[7vw] pb-[10vh]">
        <div className="w-full bg-[#E9EDF2] rounded-2xl p-[5vw] flex justify-between items-center">
          <div>
            <h6 className="font-[League_Gothic] text-[1vw] tracking-[0.4vw] text-[#31333a]">
              YOUR NEXT JOURNEY STARTS HERE
            </h6>

            <h2 className="font-[League_Gothic] text-[4.5vw] text-[#121820] leading-[0.9] mt-4">
              FIND YOUR OWN ROAD.
            </h2>

            <p className="font-[Inter] text-[0.9vw] text-[#555b65] mt-5">
              Have questions? We'd love to hear from you.
            </p>
          </div>

          <Link to="/contact">
            <BigButton size="md" icon={MoveRight}>
              CONTACT US
            </BigButton>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default About;
