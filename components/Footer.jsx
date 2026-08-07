import { footerListItems } from "@/data/data";
import {
  RiFacebookFill,
  RiInstagramFill,
  RiTwitterXLine,
} from "@remixicon/react";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-primary-100/30 mt-26 pt-16 pb-7">
      <div className="container divide-y divide-gray-300">
        {/* footer top */}
        <div className="grid gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.5fr_0.5fr_0.5fr] lg:pb-20">
          {/* newsLetter */}
          <div>
            <p className="card-title">Subscribe to Our Newsletter</p>
            <p className="pt-3 pb-8">
              Lorem ipsum dolor sit amet consectetur. Eget ligula pharetra
              vulputate ac dictumst. Lacus vitae diam.
            </p>
            <div className="grid gap-2 lg:grid-cols-[1fr_0.5fr]">
              <input
                type="email"
                placeholder="Enter your Email"
                className="bg-primary-100 w-full rounded-md p-4"
              />
              <button className="primary-btn">subscribe</button>
            </div>
          </div>

          {/* footer list */}
          {footerListItems.map((i) => (
            <div key={i.id}>
              <p className="mb-1 text-lg font-semibold">{i.title}</p>
              <ul className="space-y-1.5">
                {i.list.map((label, index) => (
                  <li key={index}>
                    <Link href="#" className="hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* footer bottom */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-5">
          <div className="flex items-center gap-5">
            <Image
              src={"/images/logo.png"}
              alt="footer logo"
              width={167}
              height={43}
            />{" "}
          </div>
          <p>&copy; {new Date().getFullYear()} Dentora . All rights Reserved</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-primary-600 transition-colors">
              <RiFacebookFill />
            </a>
            <a href="#" className="hover:text-primary-600 transition-colors">
              <RiInstagramFill />
            </a>
            <a href="#" className="hover:text-primary-600 transition-colors">
              <RiTwitterXLine />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
