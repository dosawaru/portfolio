import Experience from "../ui/Experience";
import Heading from "../ui/Heading";

export default function WorkExperience() {
  // Each role: [title, company, optional location, dates]. Paired with a matching description list below.
  const experience7 = [
    "Data & Systems Engineering Extern",
    "@ Honeywell Aerospace Venture Incubator",
    "Arizona State University Engineering Innovation Lab, Tempe, AZ",
    "Aug 2026 — Nov 2026",
  ];

  const experience6 = [
    "Lead Full-Stack Engineer",
    "@ Thoughtsweep (Venture Devils-Backed Startup)",
    "Nov 2025 - Sept 2026",
  ];

  const experience5 = [
    "Intramural Sports Coordinator & Facility Supervisor",
    "@ ASU",
    "Aug 2025 — Present",
  ];

  const experience4 = [
    "Computer Training Instructor",
    "@ ACCN",
    "Jun 2024 — Aug 2024",
  ];

  const experience3 = [
    "Contract Web Developer",
    "@ STEM Montessori Academy of Canada",
    "Mar 2024 — Jun 2024",
  ];

  const experience2 = [
    "Software Developer Co-op",
    "@ Canadian Imperial Bank of Commerce (CIBC)",
    "May 2021 — Aug 2022",
  ];

  const experience1 = [
    "Software Engineer Intern",
    "@ Andie-work",
    "Sep 2020 — Jan 2021",
  ];

  const description7 = [
    "- Led technical architecture and product strategy for Forest Foresight, a Drone-as-a-Service platform using satellite thermal feeds and weather telemetry to eliminate false-positive fire dispatches",
    "- Directed 5 structured validation pivots and delivered 3 executive pitches to Honeywell Aerospace stakeholders, integrating autonomous navigation constraints and unit-economics modeling into a 3D Unreal Engine simulation",
    "- Facilitated 15+ customer discovery interviews, translating bottlenecks into product requirements and analytical workflows",
  ];

  const description6 = [
    "- Shipped a mobile product from concept to App Store launch with 300+ users, acting as the primary individual contributor on a 5-person team to engineer the core full-stack architecture",
    "- Cut server latency by 25% by architecting AWS EC2 infrastructure and a PHP/Laravel backend",
    "- Enabled low-latency audio processing by architecting a real-time WebSocket streaming pipeline to the Gemini Live API, streaming 16 kHz audio for instant task generation",
    "- Designed the core database schema and cross-platform UI, rapidly iterating features based on user feedback to deliver a responsive, clutter-free note-taking experience",
  ];

  const description5 = [
    "- Coordinate sports leagues and events for 500+ participants, driving campus engagement and wellness",
    "- Supervise nightly operations and manage logistics for a team of 70+ student employees",
    "- Conduct 50+ interviews over the summer to recruit, hire, and onboard 40 new student officials",
    "- Maintain equipment inventory, enforce safety policies, and track budget compliance",
  ];

  const description4 = [
    "- Delivered live online instruction to 80+ students in Java, Python, Web, AI, and CAD; achieved 95% course completion",
    "- Raised average student test scores by 20% starting from the first week of the course through hands-on coding labs and structured feedback",
  ];

  const description3 = [
    "- Built and launched 10+ responsive sites using WordPress and JavaScript",
    "- Improved accessibility and engagement by 30% by following WCAG-compliant design and UX improvements",
  ];

  const description2 = [
    "- Developed Data Ethics Usage Framework web app (Angular/Node.js/REST) with auth and audit logging; used by 2,000+ employees for governance decisions by following industry best practices and agile methodologies",
    "- Migrated Dockerized services to Azure AKS/DBaaS, cutting database costs by 30%",
    "- Automated monitoring and CI/CD with Python, Jenkins, and GitHub Actions; reduced manual work by 40% and sped up releases",
    "- Ranked top 10% of 1,500 co-op students, receiving the Exceptional Student Award for contributions in full-stack software development and cross-functional collaboration",
  ];

  const description1 = [
    "- Shipped cross-platform mobile features using React Native and Redux, writing unit tests to stabilize core releases",
    "- Cut CI/CD build times by 20% by configuring GitHub Actions workflows for automated testing and deployment",
    "- Integrated Django REST APIs and built reusable UI components, improving data reliability and app performance",
  ];

  return (
    <section
      id="experience"
      className="my-24 overflow-hidden md:my-32"
      aria-label="work experience"
    >
      <Heading title="work experience" />
      <div className="space-y-14">
        <Experience description={description7} items={experience7} />
        <Experience description={description6} items={experience6} />
        <Experience description={description5} items={experience5} />
        <Experience description={description4} items={experience4} />
        <Experience description={description3} items={experience3} />
        <Experience description={description2} items={experience2} />
        <Experience description={description1} items={experience1} />
      </div>
    </section>
  );
}
