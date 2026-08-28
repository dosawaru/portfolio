import Skills from "../ui/Experience";
import Heading from "../ui/Heading";

export default function Skill() {
  // Last item in each list is the category label (Experience styles it differently)
  const mlData = [
    "Gemini API",
    "LLMs & Voice AI",
    "Pandas",
    "NumPy",
    "scikit-learn",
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
    <section
      id="skills"
      className="my-24 overflow-hidden md:my-32"
      aria-label="skills"
    >
      <Heading title="skills" darkReadable />
      <div className="space-y-14">
        <Skills
          skills
          title="the languages I speak"
          index={1}
          description="I mostly work in TypeScript and Python, but I am comfortable in Java and JavaScript too. I use SQL for databases and Bash for scripting — a lot of that came from coursework, side projects, and my co-op experiences."
          items={languages}
        />
        <Skills
          skills
          title="my digital toolbox"
          index={2}
          description="I like building web and mobile apps that are functional and user-friendly. I have used React, Flutter, and Node.js on projects, and Supabase and Vercel to get them deployed. I also got hands-on with Docker and Kubernetes during my co-op when we migrated services to Azure."
          items={webSystems}
        />
        <Skills
          skills
          title="data & intelligence"
          index={3}
          description="I am still improving my understanding of ML and AI, and I like working with data along the way. I use Pandas and scikit-learn for analysis, and I have been experimenting with the Gemini API and voice AI. I am focused on building things that are actually useful, not just running models for the sake of it."
          items={mlData}
        />
      </div>
    </section>
  );
}
