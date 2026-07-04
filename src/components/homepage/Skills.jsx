import Skills from "../ui/Experience";
import Heading from "../ui/Heading";

export default function Skill() {
  // Last item in each list is the category label (Experience styles it differently)
  const mlData = [
    "Gemini API",
    "LLMs & Voice AI",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "PostgreSQL",
    "ML & Data",
  ];

  const languages = [
    "TypeScript",
    "Python",
    "JavaScript",
    "SQL",
    "Java",
    "Bash",
    "Languages",
  ];

  const webSystems = [
    "React",
    "Flutter",
    "Supabase",
    "Vercel",
    "Node.js",
    "Docker & K8s",
    "Web & Systems",
  ];

  return (
    <section id="skills" className="my-24 md:my-32" aria-label="skills">
      <Heading title="skills" />
      <div className="space-y-14">
        <Skills
          title="the languages I speak"
          description="I’m a big believer in using the right tool for the job. Whether it’s the strict typing of TypeScript and Java, the flexibility of Python, or the efficiency of Bash and SQL, I enjoy diving into the syntax that solves the problem at hand."
          items={languages}
        />
        <Skills
          title="my digital toolbox"
          description="I build and ship full-stack applications for modern web and mobile. Using frameworks like React and Flutter, paired with Supabase and Vercel, I focus on architecting scalable, user-friendly systems from the ground up and taking them all the way to the App Store."
          items={webSystems}
        />
        <Skills
          title="data & intelligence"
          description="Data only matters if you can extract meaning and build intelligent experiences from it. I blend traditional ML tools like the Pandas ecosystem with modern AI integrations, including the Gemini API and voice-driven architectures, to bridge the gap between raw data and dynamic user experiences."
          items={mlData}
        />
      </div>
    </section>
  );
}
