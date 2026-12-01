import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Play, Github } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const projectsData = [
  {
    id: "1",
    title: "Chess Game",
    description:
      "A basic chess game for two local players with standard piece movement. Advanced rules like castling and promotion are excluded to keep it simple and focused on core gameplay.",

    fullDescription: `This is a basic chess game designed for two players to play locally on the same device. 
    It features a standard 8x8 board and supports basic movement rules for all pieces, 
    allowing players to take turns entering moves.
     The focus of the project was on implementing the core mechanics of chess, 
     including turn management and piece validation. 
     To keep the project lightweight and beginner-friendly, 
     advanced features such as castling, en passant, pawn promotion are not included. 
     The game ends when one player captures the opponent's king. This project demonstrates a clear understanding of 
     game state management, input handling, and rule-based logic implementation.`,
    tags: [
      "Java",
      "Object Oriented Programming",
      "Game Development",
      "Project Planning",
    ],
    videoUrl: "/project1.mp4",
    githubUrl: "https://github.com/Ahmad-Alhindy/Chess",
    features: [
      "Move validation",
      "Interactive board",
      "Clean and simple UI",
      "Turn-based gameplay",
    ],
    technologies: ["Java", "Object Oriented Programming"],
    url: "",
  },
  {
    id: "2",
    title: "Planning App",
    description:
      "A smart planning app that helps you organize your schedule with ease. Save reusable templates for tasks or appointments and select them multiple times as needed. View your plans in both weekly and monthly formats, and switch between light and dark mode.",
    fullDescription: `This Android planning app is designed to help users manage their time 
    efficiently by combining flexibility, clarity, and ease of use. At its core, the app allows 
    users to create and save custom templates for common tasks or appointments. 
    These templates can be reused multiple times, reducing the need for repeated manual input when scheduling recurring events.
    The app offers both weekly and monthly calendar views, enabling users to get a clear overview of 
    their short-term and long-term schedules. Each appointment or task can be added, or deleted with a simple and intuitive interface.
    To enhance the user experience, the app includes support for light and dark mode, adapting to user preferences and system settings. 
    Users also receive timely reminders one 15 minutes before and another 1 day before each scheduled event helping them stay prepared and organized.
    Whether you're planning work tasks, personal goals, or recurring activities, this app provides a structured yet flexible environment for keeping track 
    of what matters most.`,
    tags: ["Kotlin", "Jetpack Compose", "Room DB"],
    videoUrl: "/project2.mp4",
    githubUrl: "https://github.com/Ahmad-Alhindy/planning-App",
    features: [
      "Easy and intuitive design",
      "Light and dark mode support",
      "Quick and easy appointment creation",
      "Reusable templates for tasks or events",
      "Weekly and monthly calendar views",
      "Timely reminders for events",
    ],
    technologies: ["Kotlin", "Jetpack Compose", "Room DB"],
    url: "",
  },
  {
    id: "3",
    title: "Advanced artificial intelligence",
    description:
      "A web-based AI tool designed to support circular construction by assessing whether lighting products should be reused or discarded. It uses RAG to search and extract relevant online content, and then generates informed answers. Built with a Python backend and a responsive frontend using HTML, CSS, and JavaScript.",
    fullDescription: `As part of a research project conducted at Jönköping University, 
      a web-based AI system was designed to support sustainable end-of-life (EoL) 
      management of construction products. The focus was on lighting fixtures, aiming to 
      determine whether such products should be reused or disposed of based on context-specific information.

      To keep the project lightweight and beginner-friendly, advanced features such as 
      castlingThe core system employed a Retrieval-Augmented Generation (RAG) architecture 
      that automatically retrieved relevant web content and academic sources in real time. 
      A custom interface allowed users to submit natural language questions, which were then 
      processed by a backend implemented in Python. The retrieved content was parsed and analyzed 
      to provide evidence-based answers regarding reuse potential. A frontend was developed using HTML,
      CSS, and JavaScript to facilitate interaction.

      One technical limitation encountered was the inability to process image-based documents, such as PDFs 
      containing visual elements. Despite this, the prototype successfully demonstrated the ability to fetch and 
      filter relevant text-based data to generate responses.

      The project contributed to research on circular construction by showcasing how AI-driven tools can support 
      decision-making in real-world reuse scenarios. Key technologies involved included RAG frameworks for natural 
      language processing, browser-based search functionality, and modular Python backend development. The system also 
      highlighted the importance of interdisciplinary approaches that combine technical implementation with sustainability goals.

      For more details you can check read me file in github if you click on the source code.`,
    tags: ["javascript", "HTML", "CSS", "Python", "RAG"],
    videoUrl: "/project3.mp4",
    githubUrl: "https://github.com/End-of-life-LLM/End-Of-Life-LLM",
    features: [
      "RAG-powered real-time search",
      "Evidence-based reuse assessment",
      "Natural language question handling",
      "Web content parsing and filtering",
      "Sustainability-focused analysis",
      "Real-time Search Execution",
    ],
    technologies: ["javascript", "HTML", "CSS", "Python", "RAG"],
    url: "",
  },
  {
    id: "4",
    title: "Crazy Salon Website",
    description:
      "A modern full-stack website developed for a hair and beauty salon.",
    fullDescription: `Crazy Salon is a responsive full-stack web application designed for a hair and beauty salon. 
     The website allows customers to explore available services, learn about the salon, 
     and easily book appointments online. The frontend was built using React to create a dynamic and smooth user experience,
      while the backend uses Node.js to handle server-side logic and data management. 
      The platform focuses on usability, clean design, and accessibility across different devices.`,
    tags: ["React", "Node.js", "JavaScript", "HTML", "CSS"],
    videoUrl: "",
    githubUrl: "",
    features: [
      "Responsive design that works on mobile, tablet, and desktop",
      "Service listing with detailed information",
      "Online appointment booking system",
      "Modern and user-friendly interface",
      "Fast and dynamic page rendering with React",
    ],
    technologies: ["React", "Node.js", "JavaScript", "HTML", "CSS"],
    url: "https://crazysalon.se",
  },
    {
    id: "5",
    title: "Train Ticket Parser Fine-Tuned AI Models",
    description:
      "Two fine-tuned AI models that automate train ticket parsing. One model processes ticket text, the other processes ticket images, and both output structured JSON.",
    fullDescription: `This project focuses on automating the extraction of information 
    from train tickets using two purpose-built fine-tuned AI models.
    The first model is a text-based model fine-tuned to read raw ticket text
    such as copied or pasted content from e-tickets and convert it into a clean, 
    structured JSON object. The second model handles ticket images, processing 
    scanned or photographed train tickets and performing the same extraction task 
    purely from visual input.
    Both models were fine-tuned on real train ticket data to understand
    the unique formatting, abbreviations, and layout conventions used across
    different ticket types. The output in both cases is a consistent JSON schema
    containing fields such as passenger name, departure and arrival stations,
    date, time, seat number, and ticket class.
    The goal of the project was to eliminate manual data entry when processing large volumes of train tickets for example in corporate travel management or reimbursement workflows. By supporting both text and image inputs, the solution covers the full range of ticket formats that users encounter in practice.
    Both models achieved 95% accuracy on their respective test sets, demonstrating strong and reliable performance for real-world ticket parsing.`,
    tags: ["Python", "Machine Learning", "Fine-Tuning", "JSON"],
    videoUrl: "",
    githubUrl: "",
    features: [
      "Text-to-JSON model fine-tuned on train ticket data",
      "Image-to-JSON model for scanned or photographed tickets",
      "Consistent structured JSON output across both models",
      "Handles varied ticket formats and layouts",
      "Designed to eliminate manual data entry at scale",
      "95% accuracy achieved on both text and image models",
    ],
    technologies: ["Python", "google colab", "JSON"],
    url: "",
  },
  {
    id: "6",
    title: "Spotmap",
    description:
      "A platform for finding local restaurants, cafés and services. Users can filter, compare and review places in Swedish, English and Arabic, while business owners manage their own page through an owner dashboard.",
    fullDescription: `Spotmap is a full-stack platform for discovering local restaurants, cafés and services.
    It launches in one city first but is built to scale to the whole of Sweden.
    Visitors can browse and filter places by category, cuisine, dishes and dietary preferences, open detail pages
    with menu, opening hours, map and reviews, save favorites and compare two places side by side.
    Both businesses and individual dishes can be rated and reviewed.
    Business owners register with email verification and manage their own page through an owner dashboard,
    where they edit information, opening hours, the menu and the weekly lunch, and download a QR code to their page.
    Admins manage businesses, products, filters, users and moderated reviews, using a role-based system
    with four levels: user, owner, admin and super admin.
    The platform is available in Swedish, English and Arabic with full right-to-left support, and content is
    translated automatically to all three languages through the Google Translate API.
    I built the entire solution myself: Next.js 15 with the App Router, Server Components and Server Actions,
    a PostgreSQL database hosted on Neon, custom session-based authentication with bcrypt,
    image storage in Cloudflare R2 optimized with sharp, email via Resend and payments via Stripe.
    I also focused on performance. Moving the server region to Frankfurt, the same region as the database,
    removed around 100 ms of latency per query, and I batched queries and rendered shared data on the server.
    Spotmap is a real product with a registered company, a GDPR page, user terms and over 340 commits since January 2025.`,
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Stripe",
      "Cloudflare R2",
      "Vercel",
    ],
    videoUrl: "",
    githubUrl: "",
    features: [
      "Browse and filter by category, cuisine, dishes and dietary preferences",
      "Detail pages with menu, opening hours, map and reviews",
      "Likes, favorites and side-by-side comparison of two places",
      "Ratings and reviews for both businesses and individual dishes",
      "Swedish, English and Arabic with right-to-left support and automatic translation",
      "Dark and light theme",
      "Owner dashboard for info, opening hours, menu and weekly lunch, plus a QR code to the page",
      "Admin panel for businesses, products, filters, users and review moderation",
      "Role-based access with four levels: user, owner, admin and super admin",
    ],
    technologies: [
      "Next.js 15",
      "React 18",
      "TypeScript",
      "PostgreSQL (Neon)",
      "Custom session authentication (bcrypt)",
      "Cloudflare R2 + sharp",
      "Resend",
      "Stripe",
      "Google Translate API",
      "Vitest",
      "CSS Modules",
      "Vercel",
    ],
    url: "https://spotmap.se",
  },
];

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-background gradient-mesh flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Button onClick={() => navigate("/projects")}>
            <ArrowLeft className="mr-2" />
            Back to Projects
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background gradient-mesh">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="relative z-10 pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Back Button */}
          <Button
            variant="outline"
            onClick={() => navigate("/projects")}
            className="mb-8 border-primary/50 hover:border-primary hover-glow"
          >
            <ArrowLeft className="mr-2" />
            Back to Projects
          </Button>

          {/* Project Header */}
          <div className="mb-12 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-4">
              {project.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-6">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full bg-primary/80 text-primary-foreground border border-primary/30"
                >
                  {tag}
                </span>
              ))}
            </div>

            {project.githubUrl && (
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  className="border-primary/50 hover:border-primary"
                  asChild
                >
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="mr-2" />
                    View Code
                  </a>
                </Button>
              </div>
            )}
          </div>

          {/* Video Demo */}
          {(project.videoUrl || project.url) && (
            <div
              className="mb-12 animate-scale-in max-w-md mx-auto"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="relative aspect-video rounded-2xl border-2 border-primary/30 bg-card/50 backdrop-blur hover-glow flex items-center justify-center">
                {project.videoUrl ? (
                  <video
                    src={project.videoUrl}
                    controls
                    className="w-full object-cover"
                    poster="/placeholder.svg"
                  >
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <div className="text-center p-6">
                    <p className="text-muted-foreground mb-2">
                      No video demo available for this project.
                    </p>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline hover:opacity-80"
                    >
                      Visit the website to see the project
                    </a>
                  </div>
                )}
              </div>
              <p className="text-sm text-muted-foreground mt-3 text-center flex items-center justify-center gap-2">
                <Play className="w-4 h-4" />
                {project.videoUrl
                  ? "Watch the video demo to see the project in action"
                  : "You can visit the website to explore the project"}
              </p>
            </div>
          )}

          {/* Project Details */}
          <div
            className="grid md:grid-cols-2 gap-8 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            {/* Description */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-display font-bold mb-4 gradient-text">
                  About This Project
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-display font-bold mb-4">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-primary mr-2">▹</span>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Technologies */}
            <div>
              <h3 className="text-2xl font-display font-bold mb-4">
                Technologies Used
              </h3>
              <div className="space-y-3">
                {project.technologies.map((tech, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-card/50 backdrop-blur border border-primary/20 hover:border-primary/50 transition-all hover-glow"
                  >
                    <span className="text-foreground font-medium">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
