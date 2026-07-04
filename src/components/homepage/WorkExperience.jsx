import Experience from "../ui/Experience";
import Heading from "../ui/Heading";

export default function WorkExperience() {
  // Each role: [title, company, dates]. Paired with a matching description list below.
  const experience00 = [
    "Intramural Sports Coordinator",
    "@ ASU",
    "Aug 2025 - Present",
  ];

  const experience0 = [
    "Computer Training Instructor",
    "@ ACCN",
    "Jun 2024 - Aug 2024",
  ];

  const experience1 = [
    "Contract Web Developer",
    "@ STEM Montessori Academy of Canada",
    "Mar 2024 - Jun 2024",
  ];

  const experience2 = [
    "Software Developer Co-op",
    "@ Canadian Imperial Bank of Commerce (CIBC)",
    "May 2021 - Aug 2022",
  ];

  const experience3 = [
    "Software Engineer Intern",
    "@ Andie-work",
    "Sep 2020 - Jan 2021",
  ];

  const description00 = [
    "- Ran daily operations and logistics for campus-wide intramural leagues, driving student engagement and wellness for over 500 participants.",
    "- Oversaw student staff scheduling and daily performance, while actively supporting the hiring and onboarding process for new team members.",
    "- Managed the equipment inventory and tracked replacements to ensure everything stayed fully compliant with the departmental budget.",
  ];

  const description0 = [
    "- Delivered live online instruction to 80+ students in Java, Python, Web, AI, and CAD; achieved 95% course completion",
    "- Raised average student test scores by 20% through hands-on coding labs and structured feedback",
  ];

  const description1 = [
    "- Built and launched 10+ responsive sites with WordPress, JavaScript, HTML/CSS, and REST APIs",
    "- Improved accessibility and engagement by 30% via WCAG-compliant design and UX improvements",
  ];

  const description2 = [
    "- Developed Data Ethics Usage Framework web app (Angular/Node.js/REST) with auth and audit logging; used by 2,000+ employees for governance decisions",
    "- Migrated Dockerized services to Azure AKS/DBaaS, cutting database costs by 30%",
    "- Automated monitoring and CI/CD with Python, Jenkins, and GitHub Actions; reduced manual work by 40% and sped up releases",
    "- Led Agile/Scrum adoption; received Exceptional Student Award (top 10% of 1,500 co-op students)",
  ];

  const description3 = [
    "- Optimized CI/CD with GitHub Actions, reducing build times by 20%",
    "- Shipped cross-platform features with React Native and Django REST APIs",
    "- Built and tuned REST APIs with Redux; improved reliability and increased engagement by 15%",
  ];

  return (
    <section
      id="experience"
      className="my-24 md:my-32"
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
