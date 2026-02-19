import Skills from "../ui/Experience";
import Heading from "../ui/Heading";

export default function Skill() {
  const mlData = [
    "NumPy",
    "SciPy",
    "Pandas",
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
    "Node.js",
    "Rest APIs",
    "Docker & Kubernetes",
    "Azure",
    "Web & Systems",
  ];

  return (
    <section id="skills" className="my-[10%]" aria-label="skills">
      <Heading title="skills" />
      <div className="space-y-14">
        <Skills
          title="my expertises"
          description="From my past experiencess, projects, and coursework involve Python, JavaScript, SQL, Java, Bash, and C to name a few. These languages allow me to effectively design, develop, and optimize solutions for various domains, leveraging solid coding principles and technical skills."
          items={languages}
        />
        <Skills
          title="my digital tool box"
          description="I work with frameworks and technologies like React/Next.js, Node.js, REST APIs, Docker & Kubernetes, and Azure. These tools help me create web applications, manage systems, and explore new areas in web development."
          items={webSystems}
        />
        <Skills
          title="my data & ML stack"
          description="For data analysis and machine learning, I use libraries and tools such as NumPy, SciPy, Pandas, Scikit-learn, and MySQL. They are essential for handling data, building models, and analyzing results in my studies and projects. I'm committed to continuous learning to stay updated with the latest advancements in the field."
          items={mlData}
        />
      </div>
    </section>
  );
}
