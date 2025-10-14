import robot from "/src/assets/images/robot.webp";
import xray from "/src/assets/images/tuberculosis-classification.webp";
import top100network from "/src/assets/images/top100network.webp";
import task from "/src/assets/images/task-management.webp";
import ebook from "/src/assets/images/ebook.webp";

import Projects from "../ui/Projects";
import Heading from "../ui/Heading";

export default function Works({ forwardedRef }) {
  return (
    <section
      ref={forwardedRef}
      id="works"
      className="nav-change my-[10%] overflow-hidden"
    >
      <Heading title="Projects" />
      <div className="mt-10 grid grid-cols-1 gap-16 gap-y-10 md:grid-cols-12">
        {/* Project #1 */}
        <div className=" col-span-1 md:col-span-12">
          <Projects
            link="https://docs.google.com/presentation/d/1J95lv-R2zgS10_N8oHHeq3xav9mpubPrwWHLrwm-cG4/edit?usp=sharing"
            img={xray}
            alt="Vision Transformers for Chest X-ray Diagnosis "
            name="Vision Transformers for Chest X-ray Diagnosis"
            type="Machine Learning • Data Science • Transfer Learning"
            year="2025"
            tools="Python • PyTorch • TensorFlow"
          />
        </div>
        {/* Project #2 */}
        <div className="col-span-1 pt-0 md:col-span-7 md:pt-16">
          <Projects
            link="https://github.com/dosawaru/InstagramTop100Network"
            img={top100network}
            alt="InstagramTop100"
            name="Instagram Top 100 Force-directed Network Graph"
            type="Frontend Development • Web Scraping • Data Visualization"
            year="2025"
            tools="JavaScript • Python • D3.js"
          />
        </div>
        <div className="col-span-1 pt-0 md:col-span-5 md:pt-80">
          <Projects
            link="https://github.com/dosawaru/task-management"
            img={task}
            alt="Task Management application"
            name="Task Management Application"
            type="Web Design • Frontend Development"
            year="2024"
            tools="TypeScript • TailwindCSS • JavaScript • Figma"
          />
        </div>
        <div className="col-span-1 h-fit pt-0 md:col-span-8 md:pt-20">
          <Projects
            link="https://drive.google.com/drive/folders/1-AlnjrXWUhWdejuWJPE6wwVvrKQFlgoi?usp=sharing"
            img={robot}
            alt="Robotic Programming"
            name=" Autonomous Robot using Computer Vision and Path Planning"
            type="Robotics • Programming • Automation"
            year="2023"
            tools="Python • Raspberry PI • BrickPi3"
          />
        </div>
        <div className="col-span-1 h-fit md:col-span-4">
          <Projects
            link="https://github.com/dosawaru/Automated_eBook_Generator"
            img={ebook}
            alt="Automated eBook Generator"
            name="Automated eBook Generator using OpenAI API"
            type="Automation • OpenAI API • Web Development"
            year="2023"
            tools="Python • Flask • OpenAI API"
          />
        </div>
      </div>
    </section>
  );
}
