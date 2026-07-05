import HeadingSVG from "./HeadingSVG";

export default function Heading({ title, darkReadable = false }) {
  return (
    <>
      <div className="section-heading select-none">
        <div className="heading reveal-hidden flex translate-y-56 items-center justify-center space-x-[3%]">
          <HeadingSVG darkReadable={darkReadable} />
          <h2
            className={`w-fit text-5xl font-medium uppercase sm:text-heading-2 transition-colors duration-300 ${
              darkReadable
                ? "text-accent-200 [html.theme-dark_&]:text-primary-200"
                : "text-accent-200"
            }`}
          >
            {title}
          </h2>
          <HeadingSVG darkReadable={darkReadable} />
        </div>
      </div>
    </>
  );
}
