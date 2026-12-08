import React from "react";

// Icons
import {
  Menu,
  MoveRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
} from "lucide-react";

// Components
import Footer from "../Components/Common/Footer";
import BigButton from "../Components/Buttons/BigButton";

const CONTACT_DETAILS = [
  {
    icon: Phone,
    title: "CALL US",
    value: "+91 1800 210 0007",
    description: "Talk to our support team",
  },
  {
    icon: Mail,
    title: "EMAIL US",
    value: "support@royalenfield.com",
    description: "We usually reply within 24 hours",
  },
  {
    icon: MapPin,
    title: "VISIT US",
    value: "Chennai, India",
    description: "Find your nearest dealership",
  },
];

function Contact() {
  return (
    <div className="w-full min-h-screen bg-[#F5F5F5] overflow-hidden">
      {/* CONTACT DETAILS */}
      <section className="w-full px-[5vw] py-[8vh]">
        <div className="mb-12">
          <h6 className="font-[League_Gothic] text-[1vw] tracking-[0.4vw] text-[#31333a]">
            WE'RE JUST A MESSAGE AWAY
          </h6>

          <h2 className="font-[League_Gothic] text-[5vw] text-[#121820] leading-none mt-3">
            HOW CAN WE HELP?
          </h2>

          <div className="w-[4vw] h-[0.2vw] bg-blue-600 rounded-full mt-5" />
        </div>

        <div className="grid grid-cols-3 gap-6">
          {CONTACT_DETAILS.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-10 shadow-lg
                hover:-translate-y-2 hover:shadow-2xl
                transition-all duration-300 group"
              >
                <div
                  className="w-14 h-14 rounded-full bg-[#EDF3FA]
                flex items-center justify-center mb-8
                group-hover:bg-[#121820] transition-colors"
                >
                  <Icon
                    size={24}
                    strokeWidth={1.5}
                    className="text-[#121820] group-hover:text-white"
                  />
                </div>

                <h6 className="font-[League_Gothic] text-[1.2vw] tracking-[3px] text-[#6790C4]">
                  {item.title}
                </h6>

                <h3 className="font-[League_Gothic] text-[2.2vw] text-[#121820] mt-3">
                  {item.value}
                </h3>

                <p className="font-[Inter] text-[0.85vw] text-gray-500 mt-3">
                  {item.description}
                </p>

                <ArrowUpRight className="ml-auto mt-8 text-[#31333a]" />
              </div>
            );
          })}
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="w-full px-[5vw] py-[5vh]">
        <div className="w-full bg-white rounded-2xl shadow-xl overflow-hidden flex">
          {/* LEFT CONTENT */}
          <div className="w-[40%] bg-[#121820] text-white p-[4vw] flex flex-col justify-between">
            <div>
              <h6 className="font-[League_Gothic] tracking-[0.4vw] text-[1vw] text-[#8DAED8]">
                LET'S TALK
              </h6>

              <h2 className="font-[League_Gothic] text-[5vw] leading-[0.9] mt-5">
                DROP US
                <br />A MESSAGE.
              </h2>

              <div className="w-[4vw] h-[0.2vw] bg-blue-500 mt-8 rounded-full" />

              <p className="font-[Inter] text-[0.9vw] leading-[1.8vw] text-gray-300 mt-8">
                Whether it's about your Hunter 350, a service request, or simply
                sharing your riding experience, we'd love to hear from you.
              </p>
            </div>

            <div className="mt-20">
              <p className="font-[League_Gothic] text-[2vw] tracking-wider">
                RIDE MORE. WORRY LESS.
              </p>
              <p className="font-[Inter] text-[0.75vw] text-gray-400 mt-2">
                Royal Enfield — Since 1901
              </p>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="w-[60%] p-[4vw]">
            <h3 className="font-[League_Gothic] text-[2.5vw] text-[#121820]">
              SEND AN ENQUIRY
            </h3>

            <p className="font-[Inter] text-[0.85vw] text-gray-500 mt-2 mb-10">
              Fill in your details and we'll get back to you.
            </p>

            <form className="flex flex-col gap-8">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="font-[Inter] text-[0.75vw] font-bold text-[#31333a]">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full py-4 border-b border-gray-300 outline-none
                    focus:border-blue-600 font-[Inter] text-sm"
                  />
                </div>

                <div>
                  <label className="font-[Inter] text-[0.75vw] font-bold text-[#31333a]">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full py-4 border-b border-gray-300 outline-none
                    focus:border-blue-600 font-[Inter] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="font-[Inter] text-[0.75vw] font-bold text-[#31333a]">
                    PHONE NUMBER
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter your phone"
                    className="w-full py-4 border-b border-gray-300 outline-none
                    focus:border-blue-600 font-[Inter] text-sm"
                  />
                </div>

                <div>
                  <label className="font-[Inter] text-[0.75vw] font-bold text-[#31333a]">
                    SUBJECT
                  </label>
                  <select
                    className="w-full py-4 border-b border-gray-300 outline-none
                    focus:border-blue-600 font-[Inter] text-sm bg-white"
                  >
                    <option>Select a subject</option>
                    <option>General Enquiry</option>
                    <option>Bike Related</option>
                    <option>Service Support</option>
                    <option>Feedback</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-[Inter] text-[0.75vw] font-bold text-[#31333a]">
                  YOUR MESSAGE
                </label>

                <textarea
                  rows="4"
                  placeholder="Tell us how we can help..."
                  className="w-full py-4 border-b border-gray-300 outline-none
                  focus:border-blue-600 font-[Inter] text-sm resize-none"
                />
              </div>

              <div>
                <BigButton size="md" icon={MoveRight}>
                  SEND MESSAGE
                </BigButton>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default Contact;
