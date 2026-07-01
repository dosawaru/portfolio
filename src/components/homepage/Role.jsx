export default function Role({ forwardedRef }) {
  return (
    <section
      ref={forwardedRef}
      id="goal"
      className="nav-change my-20 flex select-none flex-col items-center justify-center overflow-hidden py-10 md:my-[12%]"
      aria-label=""
    >
      <div className="flex w-full items-center space-x-20">
        <h1 className="text-[clamp(2rem,5vw,6rem)] font-medium leading-[1.20em] text-secondary-400 md:leading-[1.08em]">
          My goal is to become a data-driven engineer who creates scalable and
          reliable digital solutions that address real challenges and drive
          meaningful impact for businesses and users.
        </h1>
      </div>
    </section>
  );
}
