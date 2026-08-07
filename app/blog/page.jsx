import BlogCard from "@/components/BlogCard";
import Cta from "@/components/Cta";
import { blogPostItems, blogPostPageItems } from "@/data/data";
import Image from "next/image";

const Blog = () => {
  return (
    <>
      <section className="section">
        <div className="container">
          {/* title */}
          <div>
            <h2 className="title">Blog Posts</h2>
          </div>

          {/* wrapper */}
          <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_0.6fr] lg:gap-9">
            <div>
              {/* img */}
              <div>
                <Image
                  src={"/images/blog-page-banner.png"}
                  alt="blog page banner"
                  width={757}
                  height={406}
                  className="rounded-md"
                />
              </div>
              {/* content */}
              <div className="my-5 space-y-2.5">
                <h3 className="card-title">
                  What to Expect During Your Visit?
                </h3>
                <p>
                  Lorem ipsum dolor sit amet consectetur. Habitasse commodo
                  imperdiet ornare suspendisse tempus dui in turpis. Viverra
                  nulla nec nullam eget iaculis ut praesent. Id sit tortor lorem
                  lacus viverra ultricies lacus. Scelerisque sit id a massa
                  feugiat semper risus urna commodo. Bibendum hendrerit
                  tristique neque arcu semper lacus gravida massa. Viverra at
                  nulla vestibulum sed at pellentesque orci dis
                </p>
                <p>september 1,2024</p>
              </div>
            </div>

            {/* cards */}
            <div className="space-y-6">
              {blogPostPageItems.map((i) => (
                <div key={i.id} className="flex gap-3.5">
                  {/* img */}
                  <div className="shrink-0">
                    <Image
                      src={i.img}
                      alt={i.title}
                      width={187}
                      height={107}
                      className="rounded-md"
                    />
                  </div>
                  {/* content */}
                  <div className="flex flex-col space-y-2">
                    <h3 className="text-left font-semibold">{i.title}</h3>
                    <p className="mt-auto">{i.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* latest articles */}
      <section className="section mb-20">
        <div className="container space-y-11">
          {/* title */}
          <h2 className="title">Latest Articles</h2>
          {/* wrapper */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {blogPostItems.map((i) => (
              <BlogCard key={i.id} {...i} />
            ))}
          </div>
        </div>
      </section>

      {/* Cta */}
      <section className="section">
        <Cta />
      </section>
    </>
  );
};

export default Blog;
