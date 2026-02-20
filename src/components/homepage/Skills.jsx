import Skills from "../ui/Experience";
import Heading from "../ui/Heading";

export default function Skill() {
  const mlData = [
    "NumPy",
    "SciPy",
    "Pandas",
    "PyTorch",
    "Scikit-learn",
    "MySQL",
    "ML & Data",
  ];

  const languages = [
    "Python",
    "JavaScript",
    "SQL",
    "Java",
    "Bash",
    "C",
    "Languages",
  ];

  const webSystems = [
    "React/Next.js",
    "Flutter",
    "Node.js",
    "Rest APIs",
    "Docker & Kubernetes",
    "Azure/AWS",
    "Web & Systems",
  ];

  return (
    <section id="skills" className="my-[10%]" aria-label="skills">
      <Heading title="skills" />
      <div className="space-y-14">
        <Skills
          title="the languages I speak"
          description="I’m a big believer in using the right tool for the job. Whether it’s the flexibility of Python and JavaScript, the structure of Java and C, or the efficiency of Bash and SQL, I enjoy diving into the syntax that solves the problem at hand."
          items={languages}
        />
        <Skills
          title="my digital toolbox"
          description="I build for the modern web using React, Next.js, and Node.js, and I rely on Docker and Azure to keep things running smoothly. For me, it’s not just about writing code, it’s about architecting systems that are scalable, efficient, and user-friendly."
          items={webSystems}
        />
        <Skills
          title="data & intelligence"
          description="Data only matters if you can make sense of it and information can be extracted from it. I use the NumPy/Pandas ecosystem and Scikit-learn to pull insights out of the noise. I’m constantly experimenting here, bridging the gap between raw numbers and meaningful predictions."
          items={mlData}
        />
      </div>
    </section>
  );
}
