import React from "react";
import { Link } from "react-router-dom";

// Icons
import {
  MoveRight,
  ShieldCheck,
  LockKeyhole,
  Database,
  Eye,
  Cookie,
  Mail,
} from "lucide-react";

// Components
import Footer from "../Components/Common/Footer";
import BigButton from "../Components/Buttons/BigButton";

const PRIVACY_SECTIONS = [
  {
    icon: Database,
    title: "INFORMATION WE COLLECT",
    content:
      "We may collect information that you provide directly to us, including your name, email address, phone number, and other details when you interact with our website or submit an enquiry.",
  },
  {
    icon: Eye,
    title: "HOW WE USE YOUR INFORMATION",
    content:
      "The information collected may be used to respond to enquiries, improve our website experience, provide customer support, and communicate important updates regarding our services.",
  },
  {
    icon: LockKeyhole,
    title: "DATA PROTECTION",
    content:
      "We take appropriate measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.",
  },
  {
    icon: Cookie,
    title: "COOKIES & TRACKING",
    content:
      "Our website may use cookies and similar technologies to improve browsing experience, understand website traffic, and enhance website functionality.",
  },
  {
    icon: ShieldCheck,
    title: "THIRD-PARTY SERVICES",
    content:
      "We may use trusted third-party services to support website functionality and operations. These services may process information according to their own privacy policies.",
  },
  {
    icon: Mail,
    title: "YOUR PRIVACY RIGHTS",
    content:
      "You may contact us to request access to, correction of, or deletion of your personal information, subject to applicable laws and requirements.",
  },
];

function Privacy() {
  return (
    <div className="w-full min-h-screen bg-[#F5F5F5] overflow-hidden">
      {/* PRIVACY OVERVIEW */}
      <section className="w-full px-[7vw] py-[10vh]">
        <div className="flex items-start justify-between gap-16">
          <div className="w-[55%]">
            <h6 className="font-[League_Gothic] text-[1vw] tracking-[0.4vw] text-[#31333a]">
              YOUR TRUST IS OUR PRIORITY
            </h6>

            <h2 className="font-[League_Gothic] text-[4.5vw] text-[#121820] leading-[0.95] mt-4">
              BUILT ON TRUST.
              <br />
              PROTECTED WITH CARE.
            </h2>

            <div className="w-[4vw] h-[0.2vw] bg-blue-600 rounded-full mt-7" />

            <p className="font-[Inter] text-[0.95vw] leading-[1.9vw] text-[#555b65] mt-8">
              At Royal Enfield, we respect your privacy and are committed to
              protecting your personal information. This Privacy Policy explains
              what information we collect, how we use it, and the measures we
              take to keep it secure when you visit our website.
            </p>

            <p className="font-[Inter] text-[0.95vw] leading-[1.9vw] text-[#555b65] mt-5">
              By using our website, you acknowledge that you have read and
              understood this policy.
            </p>
          </div>

          {/* PRIVACY CARD */}
          <div className="w-[35%] bg-[#121820] rounded-2xl p-12 text-white shadow-xl">
            <div className="w-16 h-16 bg-[#6790C4]/20 rounded-full flex items-center justify-center">
              <ShieldCheck size={32} className="text-[#8DAED8]" />
            </div>

            <h3 className="font-[League_Gothic] text-[3vw] leading-none mt-10">
              YOUR PRIVACY.
              <br />
              OUR RESPONSIBILITY.
            </h3>

            <p className="font-[Inter] text-[0.85vw] leading-[1.8vw] text-gray-300 mt-6">
              We believe your personal information deserves transparency, care,
              and responsible handling.
            </p>

            <div className="w-full h-[1px] bg-white/20 mt-10" />

            <h6 className="font-[League_Gothic] text-[1.2vw] tracking-wider mt-6 text-[#8DAED8]">
              RIDE WITH CONFIDENCE.
            </h6>
          </div>
        </div>
      </section>

      {/* POLICY DETAILS */}
      <section className="w-full px-[7vw] pb-[10vh]">
        <div className="mb-12">
          <h6 className="font-[League_Gothic] text-[1vw] tracking-[0.4vw] text-[#31333a]">
            THE DETAILS
          </h6>

          <h2 className="font-[League_Gothic] text-[5vw] text-[#121820] leading-none mt-3">
            PRIVACY AT EVERY STEP.
          </h2>

          <div className="w-[4vw] h-[0.2vw] bg-blue-600 rounded-full mt-5" />
        </div>

        <div className="grid grid-cols-2 gap-6">
          {PRIVACY_SECTIONS.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-10 shadow-lg
                border border-transparent hover:border-blue-300
                hover:-translate-y-1 hover:shadow-xl
                transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-full bg-[#EDF3FA] flex items-center justify-center">
                    <Icon
                      size={24}
                      strokeWidth={1.5}
                      className="text-[#121820]"
                    />
                  </div>

                  <span className="font-[League_Gothic] text-[2vw] text-[#6790C4]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-[League_Gothic] text-[2vw] text-[#121820] mt-8">
                  {item.title}
                </h3>

                <p className="font-[Inter] text-[0.85vw] leading-[1.8vw] text-[#555b65] mt-4">
                  {item.content}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="w-full px-[7vw] pb-[10vh]">
        <div className="w-full bg-[#E9EDF2] rounded-2xl p-[5vw] flex justify-between items-center">
          <div>
            <h6 className="font-[League_Gothic] text-[1vw] tracking-[0.4vw] text-[#31333a]">
              STILL HAVE QUESTIONS?
            </h6>

            <h2 className="font-[League_Gothic] text-[4vw] text-[#121820] leading-none mt-4">
              WE'RE HERE TO HELP.
            </h2>

            <p className="font-[Inter] text-[0.9vw] text-[#555b65] mt-5">
              Have questions about your personal information? Get in touch.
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
      <Footer/>
    </div>
  );
}

export default Privacy;
