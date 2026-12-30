import robot from "/src/assets/images/robot.webp";
import xray from "/src/assets/images/tuberculosis-classification.webp";
import top100network from "/src/assets/images/top100network.webp";
import task from "/src/assets/images/task-management.webp";
import ebook from "/src/assets/images/ebook.webp";
import thoughtsweep from "/src/assets/images/thoughtsweep.webp";
import nba from "/src/assets/images/nba-project.webp";
import forestHotspots from "/src/assets/images/forest-foresight/01-alaska-hotspots.webp";
import forestInterviews from "/src/assets/images/forest-foresight/02-customer-discovery.webp";
import forestPipeline from "/src/assets/images/forest-foresight/03-pipeline.webp";
import forestBusiness from "/src/assets/images/forest-foresight/04-business-case.webp";
import forestDemoStill from "/src/assets/images/forest-foresight/05-virtual-prototype.webp";
import forestDemo from "/src/assets/images/forest-foresight/05-virtual-prototype.mp4";
import forestTeam from "/src/assets/images/forest-foresight/06-team.webp";

import Projects from "../ui/Projects";
import ProjectJourney from "../ui/ProjectJourney";
import Heading from "../ui/Heading";

const forestMoments = [
  {
    img: forestHotspots,
    alt: "NASA satellite view of Alaska under wildfire smoke, with orange dots marking detected fires",
    title: "False-alarm gap",
    text: "Solar glare can look like fire from space. We estimated each false alarm costs $58,840",
  },
  {
    img: forestInterviews,
    alt: "Logos of the groups interviewed: Honeywell Aerospace, Bureau of Land Management, AICC, Drone Amplified, Southwest Fire Science Consortium, and Intel",
    title: "Customer discovery",
    text: "We set out to detect fires sooner. 15+ interviews showed us the bigger problem was false alarms",
  },
  {
    img: forestPipeline,
    alt: "Flowchart from weather and satellite data to a control station, alarm, operator, and drone, with video sent back",
    title: "Pipeline & avionics",
    text: "We designed a system that sends a long-range drone to check satellite alerts before crews go out",
  },
  {
    img: forestBusiness,
    alt: "Slide with a labeled drone drawing, a summary of the Drone-as-a-Service plan, and three steps: data inputs, UAV verification, response dispatch",
    title: "Business case",
    text: "Agencies pay one annual subscription, with no drones to own or maintain",
  },
  {
    img: forestDemoStill,
    video: forestDemo,
    alt: "Unreal Engine 5 simulation of a drone flying over a forest toward a fire",
    title: "Virtual prototypes",
    text: "We simulated the full flight in Unreal Engine 5 and mocked up the dispatcher's dashboard",
  },
  {
    img: forestTeam,
    alt: "The three-person team standing beside a screen showing the Forest Foresight title slide",
    title: "The team",
    text: "I led the technical architecture and product strategy, and we pitched to Honeywell Aerospace three times",
  },
];

export default function Works({ forwardedRef }) {
  return (
    <section
      ref={forwardedRef}
      id="works"
      className="nav-change my-24 overflow-hidden md:my-32"
    >
      <Heading title="Projects" darkReadable />
      <div className="mt-10">
        <ProjectJourney
          link="https://drive.google.com/drive/folders/1bIGzJNt4u4ehvSmJwiTy5AWBEFd2ET0U?usp=sharing"
          name="Forest Foresight"
          type="Capstone Project • Drone-as-a-Service • Product Strategy • Data Engineering"
          year="2026"
          tools="Unreal Engine 5"
          moments={forestMoments}
        />
      </div>
      <div className="mt-20 grid grid-cols-1 gap-16 gap-y-10 md:grid-cols-12">
        <div className="col-span-1 md:col-span-8 md:col-start-3">
          <Projects
            link="https://github.com/dosawaru/nba-data-reconstructor"
            img={nba}
            alt="NBA Project"
            name="NBA Lineup Chemistry Model"
            type="Data Science • Analytics • Machine Learning"
            year="2026"
            tools="Python • Pandas • NBA API"
            status="Work in Progress"
          />
        </div>
        <div className="col-span-1 pt-0 md:col-span-7 md:pt-8">
          <Projects
            link="https://thoughtsweep.com/"
            img={thoughtsweep}
            alt="Thought Sweep productivity app"
            name="Thought Sweep"
            type="Mobile App • AI • Full Stack"
            year="2026"
            tools="Flutter • Gemini API • AWS"
          />
        </div>
        <div className="col-span-1 pt-0 md:col-span-5 md:pt-24">
          <Projects
            link="https://github.com/dosawaru/Phishing-Email-Detection"
            img="https://github.com/user-attachments/assets/f2436c2c-b3f9-47d7-97df-2552c83a6bf5"
            alt="Phishing Email Detection word cloud comparison"
            name="Phishing Email Detection"
            type="Machine Learning • NLP • Data Science"
            year="2026"
            tools="Python • scikit-learn • Pandas"
          />
        </div>
        <div className="col-span-1 pt-0 md:col-span-7 md:pt-16">
          <Projects
            link="https://docs.google.com/presentation/d/1J95lv-R2zgS10_N8oHHeq3xav9mpubPrwWHLrwm-cG4/edit?usp=sharing"
            img={xray}
            alt="Vision Transformers for Chest X-ray Diagnosis"
            name="Vision Transformers for Chest X-ray Diagnosis"
            type="Machine Learning • Data Science • Vision Transformers"
            year="2025"
            tools="Python • PyTorch • TensorFlow"
          />
        </div>
        <div className="col-span-1 pt-0 md:col-span-5 md:pt-[230px]">
          <Projects
            link="https://github.com/dosawaru/InstagramTop100Network"
            img={top100network}
            alt="InstagramTop100"
            name="Instagram Top 100 Force-directed Network Graph"
            type="Frontend • Web Scraping • Data Visualization"
            year="2025"
            tools="JavaScript • Python • D3.js"
          />
        </div>
        <div className="col-span-1 h-fit pt-0 md:col-span-5 md:pt-20">
          <Projects
            link="https://github.com/dosawaru/task-management"
            img={task}
            alt="Task Management application"
            name="Task Management Application"
            type="Web Design • Frontend • UI/UX"
            year="2024"
            tools="TypeScript • TailwindCSS • JavaScript • Figma"
            imgClass="max-h-[300px] w-full object-cover"
          />
        </div>
        <div className="col-span-1 h-fit md:col-span-7">
          <Projects
            link="https://drive.google.com/drive/folders/1-AlnjrXWUhWdejuWJPE6wwVvrKQFlgoi?usp=sharing"
            img={robot}
            alt="Robotic Programming"
            name="Autonomous Robot using Computer Vision and Path Planning"
            type="Robotics • Programming • Automation"
            year="2023"
            tools="Python • Raspberry Pi • BrickPi3"
          />
        </div>
        <div className="col-span-1 pt-0 md:col-span-7 md:pt-8">
          <Projects
            link="https://github.com/dosawaru/Automated_eBook_Generator"
            img={ebook}
            alt="Automated eBook Generator"
            name="Automated eBook Generator using OpenAI API"
            type="Automation • OpenAI API"
            year="2023"
            tools="Python • Flask • OpenAI API"
          />
        </div>
      </div>
    </section>
  );
}
