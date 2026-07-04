// Reusable project card: image links out, with year/tools tags and a title below
export default function Projects({
  name,
  img,
  alt,
  type,
  link,
  year,
  tools,
  imgClass = "",
}) {
  return (
    <div>
      {/* "img" class is what the custom Cursor watches to grow on hover */}
      <a
        target="_blank"
        rel="noreferrer"
        href={link}
        className="img group inline-block overflow-hidden duration-200 ease-linear hover:rounded-3xl"
      >
        <img
          className={`w-screen duration-700 ease-in-out group-hover:scale-105 ${imgClass}`}
          src={img}
          alt={alt}
          width="800"
          height="600"
        />
      </a>
      <div className="mt-4">
        <div className="mb-3 flex flex-wrap items-stretch gap-2">
          <p className="flex items-center justify-center rounded-full border border-secondary-600 bg-transparent px-5 py-1.5 text-body-4 text-secondary-600">
            {year}
          </p>
          <p className="flex items-center justify-center rounded-full border border-secondary-600 bg-transparent px-5 py-1.5 text-body-4 leading-relaxed text-secondary-600">
            {tools}
          </p>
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
