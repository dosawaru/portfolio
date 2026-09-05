import robot from "/src/assets/images/robot.webp";
import xray from "/src/assets/images/tuberculosis-classification.webp";
import top100network from "/src/assets/images/top100network.webp";
import task from "/src/assets/images/task-management.webp";
import ebook from "/src/assets/images/ebook.webp";
import thoughtsweep from "/src/assets/images/thoughtsweep.webp";
import nba from "/src/assets/images/nba-project.webp";

import Projects from "../ui/Projects";
import Heading from "../ui/Heading";

export default function Works({ forwardedRef }) {
  return (
    <section
      ref={forwardedRef}
      id="works"
      className="nav-change my-24 overflow-hidden md:my-32"
    >
      <Heading title="Projects" darkReadable />
      {/* Each project sits in the 12-col grid; the col-span/pt values stagger them */}
      <div className="mt-10 grid grid-cols-1 gap-16 gap-y-10 md:grid-cols-12">
        <div className="col-span-1 md:col-span-8 md:col-start-3">
          <Projects
            link=""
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
