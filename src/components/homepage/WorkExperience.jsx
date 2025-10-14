import Experience from "../ui/Experience";
import Heading from "../ui/Heading";

export default function WorkExperience() {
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
    "- Coordinated and managed intramural sports activities for over 500 students, enhancing campus engagement and promoting physical wellness",
    "- Assisted with hiring and onboarding student staff and maintained an inventory of sports equipment to ensure timely replacements and budget adherence",
  ];

  const description0 = [
    "- Instructed 80+ students (Java, Python, Web, AI, CAD) in live online camps, achieving a 95% course completion rate",
    "- Improved average student test scores by 20% through hands-on coding instruction",
  ];

  const description1 = [
    "- Built and launched 10+ responsive websites using WordPress, JavaScript, HTML/CSS, and REST APIs",
    "- Improved accessibility and engagement by 30% through WCAG-compliant designs",
  ];

  const description2 = [
    "- Developed a Data Ethics Usage Framework web app (Angular/Node.js/REST) with authentication and audit logging, enabling 2,000+ employees to make informed governance decisions",
    "- Migrated Dockerized services to Azure AKS/DBaaS, reducing database costs by 30%",
    "- Automated monitoring and CI/CD (Python, Jenkins, GitHub Actions), cutting work by 40% and accelerating releases",
    "- Led Agile/Scrum adoption and earned Exceptional Student Award (Top 10% of 1,500 students)",
  ];

  const description3 = [
    "- Optimized CI/CD pipelines with GitHub Actions, reducing build times by 20%",
    "- Developed cross-platform features with React Native and Django REST APIs",
    "- Built and optimized REST APIs (Redux), improving reliability and boosting engagement by 15%",
  ];

  return (
    <section id="experience" className="my-[10%]" aria-label="work experience">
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
