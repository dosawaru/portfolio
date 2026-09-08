// Reusable project card: image links out, with year/tools tags and a title below
export default function Projects({
  name,
  img,
  alt,
  type,
  link,
  year,
  tools,
  status,
  imgClass = "",
}) {
  const hasLink = Boolean(link);
  const Media = hasLink ? "a" : "div";
  const mediaProps = hasLink
    ? { href: link, target: "_blank", rel: "noreferrer" }
    : {};

  return (
    <div>
      {/* "img" class is what the custom Cursor watches to grow on hover */}
      <Media
        {...mediaProps}
        className={`inline-block overflow-hidden rounded-xl border border-accent-400 ${
          hasLink
            ? "img group duration-200 ease-linear hover:rounded-3xl"
            : ""
        }`}
      >
        <img
          className={`w-full ${
            hasLink ? "duration-700 ease-in-out group-hover:scale-105" : ""
          } ${imgClass}`}
          src={img}
          alt={alt}
          width="800"
          height="600"
        />
      </Media>
      <div className="mt-4">
        <div className="mb-3 flex flex-wrap items-stretch gap-2">
          <p className="flex items-center justify-center rounded-full border border-secondary-600 bg-transparent px-5 py-1.5 text-body-3 font-medium text-secondary-600">
            {year}
          </p>
          <p className="flex items-center justify-center rounded-full border border-secondary-600 bg-transparent px-5 py-1.5 text-body-3 font-medium leading-relaxed text-secondary-600">
            {tools}
          </p>
          {status && (
            <p className="flex items-center justify-center rounded-full border border-secondary-600 bg-secondary-600 px-5 py-1.5 text-body-3 font-medium text-secondary-200">
              {status}
            </p>
          )}
        </div>
        <div className="2xl:space-y-3">
          <h3 className="text-works-title font-medium uppercase text-accent-400 transition-colors duration-300 [.theme-dark_&]:text-primary-200">
            {name}
          </h3>
          <p className="text-body-2 font-light text-accent-200 transition-colors duration-300 [.theme-dark_&]:text-primary-400">
            {type}
          </p>
        </div>
      </div>
    </div>
  );
}
