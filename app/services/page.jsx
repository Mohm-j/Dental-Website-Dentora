import Cta from "@/components/Cta";
import ServicesCard from "@/components/ServicesCard";
import { servicesItems } from "@/data/data";
import Link from "next/link";

const Services = () => {
  return (
    <>
      <section className="section">
        <div className="container">
          {/* title */}
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-6">
              <h2 className="title">Our Services</h2>
              <p className="max-w-md">
                Lorem ipsum dolor sit amet consectetur. Eget ligula pharetra
                vulputate ac dictumst. Lacus vitae diam.
              </p>
            </div>

            <Link href={"/contact"} className="primary-btn">
              BOOK AN APPOINTMENT
            </Link>
          </div>
          {/* wrapper */}
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicesItems.map((i) => (
              <ServicesCard key={i.id} {...i} />
            ))}
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="section">
        <Cta />
      </section>
    </>
  );
};

export default Services;
