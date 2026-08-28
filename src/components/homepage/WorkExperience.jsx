import Experience from "../ui/Experience";
import Heading from "../ui/Heading";

export default function WorkExperience() {
  // Each role: [title, company, dates]. Paired with a matching description list below.
  const experience00 = [
    "Intramural Sports Coordinator",
    "@ ASU",
    "Aug 2025 — Present",
  ];

  const experience0 = [
    "Computer Training Instructor",
    "@ ACCN",
    "Jun 2024 — Aug 2024",
  ];

  const experience1 = [
    "Contract Web Developer",
    "@ STEM Montessori Academy of Canada",
    "Mar 2024 — Jun 2024",
  ];

  const experience2 = [
    "Software Developer Co-op",
    "@ Canadian Imperial Bank of Commerce (CIBC)",
    "May 2021 — Aug 2022",
  ];

  const experience3 = [
    "Software Engineer Intern",
    "@ Andie-work",
    "Sep 2020 — Jan 2021",
  ];

  const description00 = [
    "- Coordinate and manage intramural sports for 500+ students, driving campus engagement and physical wellness",
    "- Manage student staff scheduling, performance, and day-to-day operations, as well as supporting the hiring and onboarding process",
    "- Maintain equipment inventory and track replacements for budget compliance",
    "- Assist with hiring and onboarding process for student staff",
  ];

  const description0 = [
    "- Delivered live online instruction to 80+ students in Java, Python, Web, AI, and CAD; achieved 95% course completion",
    "- Raised average student test scores by 20% starting from the first week of the course through hands-on coding labs and structured feedback",
  ];

  const description1 = [
    "- Built and launched 10+ responsive sites using WordPress and JavaScript",
    "- Improved accessibility and engagement by 30% by following WCAG-compliant design and UX improvements",
  ];

  const description2 = [
    "- Developed Data Ethics Usage Framework web app (Angular/Node.js/REST) with auth and audit logging; used by 2,000+ employees for governance decisions by following industry best practices and agile methodologies",
    "- Migrated Dockerized services to Azure AKS/DBaaS, cutting database costs by 30%",
    "- Automated monitoring and CI/CD with Python, Jenkins, and GitHub Actions; reduced manual work by 40% and sped up releases",
    "- Ranked top 10% of 1,500 co-op students, receiving the Exceptional Student Award for contributions in full-stack software development and cross-functional collaboration",
  ];

  const description3 = [
    "- Optimized CI/CD with GitHub Actions, reducing build times by 20%",
    "- Shipped cross-platform features with React Native and Django REST APIs",
    "- Built and tuned REST APIs with Redux; improved reliability and increased engagement by 15%",
  ];

  return (
    <section
      id="experience"
      className="my-24 overflow-hidden md:my-32"
      aria-label="work experience"
    >
      <Heading title="work experience" />
      <div className="space-y-14">
        <Experience description={description00} items={experience00} />
        <Experience description={description0} items={experience0} />
        <Experience description={description1} items={experience1} />
        <Experience description={description2} items={experience2} />
        <Experience description={description3} items={experience3} />
      </div>
    </section>
  );
}
