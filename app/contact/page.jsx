import FaqCard from "@/components/FaqCard";
import InputFields from "@/components/InputFields";
import { contactListItems, faqItems, formDropdownItems } from "@/data/data";

const Contact = () => {
  return (
    <>
      <section className="section">
        <div className="container grid items-start gap-14 lg:grid-cols-[0.7fr_1fr]">
          {/* content */}
          <div>
            {/* title */}
            <div className="space-y-3">
              <h2 className="title">Book an Appointment</h2>
              <p className="max-w-lg">
                Lorem ipsum dolor sit amet consectetur. Eget ligula pharetra
                vulputate ac dictumst. Lacus vitae diam.
              </p>
            </div>
            {/* list */}
            <div className="mt-8">
              <h3 className="card-title mb-5">More information</h3>
              <ul className="space-y-5">
                {contactListItems.map((i) => (
                  <li key={i.id} className="flex items-start gap-2.5">
                    {/* icon */}
                    <span className="bg-primary-100 text-primary-600 flex size-12 shrink-0 items-center justify-center rounded-lg">
                      <i.icon size={30} />
                    </span>
                    {/* content */}
                    <div>
                      <h3 className="card-title">{i.title}</h3>
                      <p>{i.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* form */}
          <form
            action=""
            className="border-primary-200 space-y-7 rounded-lg border px-6 py-9"
          >
            {/* wrapper */}
            <div className="grid gap-5 md:grid-cols-2">
              <InputFields label="Name" placeholder="Full Name" type="Text" />
              <InputFields
                label="Email"
                placeholder="Email@example.com"
                type="email"
              />
            </div>

            {/* wrapper */}
            <div className="grid gap-5 md:grid-cols-2">
              <InputFields
                label="Phone Number"
                placeholder="(123)-456-7890"
                type="text"
              />
              {/* dropdown items */}
              <div className="grid gap-2">
                <label className="text-lg font-semibold">services</label>
                <div className="border-primary-400 bg-primary-100/20 hover:bg-primary-100/35 rounded-lg border px-5 py-3 placeholder-gray-600">
                  <select className="h-full w-full outline-none">
                    {formDropdownItems.map((item, index) => (
                      <option key={index}>{item}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* textarea */}
            <div className="grid gap-2">
              <label className="text-lg font-semibold">Message</label>
              <textarea
                placeholder="Please Describe What Service You Are in."
                className="border-primary-400 bg-primary-100/20 hover:bg-primary-100/35 h-39.5 resize-none rounded-lg border px-5 py-3 placeholder-gray-600"
              />
            </div>
            <button className="primary-btn tracking-wider uppercase">
              Submit
            </button>
          </form>
        </div>
      </section>

      {/* faq */}
      <section className="section">
        <div className="container">
          {/* title */}
          <div className="mx-auto mb-8 max-w-xl space-y-1.5 text-center">
            <p className="subtitle">FAQS</p>
            <h2 className="title">Frequently Asked Questions</h2>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Distinctio quidem quasi asperiores eveniet accusantium.
            </p>
          </div>
          {/* wrapper */}
          <div className="border-primary-200 divide-primary-200 mx-auto max-w-3xl divide-y rounded-lg border p-10">
            {faqItems.map((i) => (
              <FaqCard key={i.id} {...i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
