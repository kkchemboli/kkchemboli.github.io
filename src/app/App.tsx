import { useState, useEffect } from "react";
import "../imports/styles.css";
import { TypewriterName } from "./components/TypewriterName";
import { Mail, Linkedin, Github } from "lucide-react";
import { Button } from "./components/ui/button";

const featuredProjects = [
  {
    title: "The Broke App",
    description:
      "A web application that uses an LLM to extract details from receipt images and present analytics.",
    image:
                    "url('https://raw.githubusercontent.com/kkchemboli/TheBrokeApp/master/frontend/public/placeholder.png') center/cover no-repeat, #090909",
    link: "https://github.com/kkchemboli/TheBrokeApp",
  },
  {
    title: "TutorAI",
    description:
      "Developed a personalized AI learning platform which takes in material and uses Google VertexAI, RAG and stateful agents to adapt to learning styles. Persists memories over sessions. Leverages cached memory banks to adapt AI responses to individual learning styles.",
    image:
      "url('https://image.thum.io/get/maxAge/43200/https://tutorai-kkchemboli.netlify.app') center/cover no-repeat, #090909",
    link: "https://tutorai-kkchemboli.netlify.app",
  },
  {
    title: "Siamese Neural Network",
    description:
      "Implemented Siamese neural network for facial recognition using Pytorch framework. Achieved 77% Precision and 81% Accuracy.",
    image:
      "url('https://opengraph.githubassets.com/1/kkchemboli/SiameseNeuralNetwork-FacialRecognition') center/cover no-repeat, #090909",
    link: "https://github.com/kkchemboli/SiameseNeuralNetwork-FacialRecognition",
  },
  {
    title: "LogRAG",
    description:
      "LogRAG is an AI-powered journaling system that uses Retrieval-Augmented Generation (RAG) to help users reflect, recall, and interact with their personal entries through natural language.",
    image:
      "url('https://opengraph.githubassets.com/1/kkchemboli/LogRag') center/cover no-repeat, #090909",
    link: "https://github.com/kkchemboli/LogRag",
  },
  {
    title: "Motion Control",
    description:
      "Used Google Mediapipe to recognise gestures and use REST requests and firmware level programming to control motion of motors connected to an ESP-32 microcontroller.",
    image:
      "url('https://opengraph.githubassets.com/1/kkchemboli/MotionControlUsingGestureRecognition') center/cover no-repeat, #090909",
    link: "https://github.com/kkchemboli/MotionControlUsingGestureRecognition",
  },
  {
    title: "Amazon Diwali Sales EDA",
    description:
      "This analysis provides insights into Amazon's Diwali sales in 2025, highlighting top-performing products, high-sales regions, and overall trends that can inform inventory planning, marketing, and business strategy.",
    image:
      "url('https://opengraph.githubassets.com/1/kkchemboli/Exploratory-Data-Analysis-of-Amazon-Diwali-Sales') center/cover no-repeat, #090909",
    link: "https://github.com/kkchemboli/Exploratory-Data-Analysis-of-Amazon-Diwali-Sales",
  },
];

const highlights = [
  {
    text: "Merged a pull request into the Streamlit codebase.",
    title: "Opensource Contribution",
    subtitle: "Streamlit",
  },
  {
    text: "Participated in Build and Grow AI Hackathon 2.0 by GDG Cloud Mumbai.",
    title: "AI Hackathon",
    subtitle: "GDG Cloud Mumbai",
  },
  {
    text: "Participated in m-Indicator AI Hackathon 2026.",
    title: "AI Hackathon",
    subtitle: "m-Indicator",
  },
];

export default function App() {
  const [showMore, setShowMore] = useState(false);
  const [featuredIndex, setFeaturedIndex] = useState<number | null>(null);
  const [highlightIndex, setHighlightIndex] = useState(0);

  useEffect(() => {
    if (featuredIndex !== null) {
      document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [featuredIndex]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a
          className="brand"
          href="#top"
          aria-label="Krishna Koundinya Chemboli home"
        >
          KKC
        </a>
        <nav className="nav" aria-label="Primary navigation">
          <a href="#work">Projects</a>
          <a href="#experience">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a
             href="https://www.linkedin.com/in/krishna-koundinya-chemboli-05bb37354"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a
            href="https://github.com/kkchemboli"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <h1>
            <span className="typewriter-wrap">
              <TypewriterName />
            </span>
            AI &amp; Data Science engineer{" "}
            <a href="#work">building</a> AI, full-stack and data
            into meaningful products.
          </h1>
          <div
            className="profile-card"
            aria-label="Profile summary"
          >
            <img src="/face.jpg" alt="Profile photo" className="profile-photo" />
          </div>
        </section>

        <section className="section" id="work">
          <div className="section-title">
            <h2>Projects</h2>
            <p style={{ fontSize: "14px", margin: "6px 0 0", color: "var(--ink)" }}>
              Click on a project to view its description
            </p>
          </div>
          <div className="project-strip">
            <article>
              <h3>The Broke App</h3>
              <div
                className="project-image"
                onClick={() => setFeaturedIndex(prev => prev === 0 ? null : 0)}
                style={{
                  background:
      "url('https://raw.githubusercontent.com/kkchemboli/TheBrokeApp/master/frontend/public/placeholder.png') center/cover no-repeat, #090909",
                }}
              >
                <span className="hover-orb">+</span>
              </div>
            </article>
            <article>
              <h3>TutorAI</h3>
              <div
                className="project-image"
                onClick={() => setFeaturedIndex(prev => prev === 1 ? null : 1)}
                style={{
                  background:
                    "url('https://image.thum.io/get/maxAge/43200/https://tutorai-kkchemboli.netlify.app') center/cover no-repeat, #090909",
                }}
              >
                <span className="hover-orb">+</span>
              </div>
            </article>
            <article>
              <h3>Siamese Neural Network</h3>
              <div
                className="project-image"
                onClick={() => setFeaturedIndex(prev => prev === 2 ? null : 2)}
                style={{
                  background:
                    "url('https://opengraph.githubassets.com/1/kkchemboli/SiameseNeuralNetwork-FacialRecognition') center/cover no-repeat, #090909",
                }}
              >
                <span className="hover-orb">+</span>
              </div>
            </article>
          </div>

          {showMore && (
            <div className="project-strip" style={{ marginTop: "clamp(18px, 3vw, 42px)" }}>
              <article>
                <h3>Amazon Diwali Sales EDA</h3>
                <div
                  className="project-image"
                  onClick={() => setFeaturedIndex(prev => prev === 5 ? null : 5)}
                  style={{ background: "url('https://opengraph.githubassets.com/1/kkchemboli/Exploratory-Data-Analysis-of-Amazon-Diwali-Sales') center/cover no-repeat, #090909" }}
                >
                  <span className="hover-orb">+</span>
                </div>
              </article>
              <article>
                <h3>LogRAG</h3>
                <div
                  className="project-image"
                  onClick={() => setFeaturedIndex(prev => prev === 3 ? null : 3)}
                  style={{ background: "url('https://opengraph.githubassets.com/1/kkchemboli/LogRag') center/cover no-repeat, #090909" }}
                >
                  <span className="hover-orb">+</span>
                </div>
              </article>
              <article>
                <h3>Motion Control</h3>
                <div
                  className="project-image"
                  onClick={() => setFeaturedIndex(prev => prev === 4 ? null : 4)}
                  style={{ background: "url('https://opengraph.githubassets.com/1/kkchemboli/MotionControlUsingGestureRecognition') center/cover no-repeat, #090909" }}
                >
                  <span className="hover-orb">+</span>
                </div>
              </article>
            </div>
          )}

          <button
            onClick={() => setShowMore(v => !v)}
            style={{
              marginTop: "clamp(18px, 3vw, 36px)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontSize: "15px",
              color: "var(--matcha-dark)",
              fontWeight: 500,
              padding: 0,
            }}
          >
            <span
              style={{
                display: "inline-grid",
                placeItems: "center",
                width: "24px",
                height: "24px",
                border: "1.5px solid var(--matcha)",
                borderRadius: "50%",
                fontSize: "14px",
                transition: "transform 300ms ease, background 180ms ease",
                transform: showMore ? "rotate(45deg)" : "rotate(0deg)",
                background: showMore ? "var(--matcha)" : "transparent",
                color: showMore ? "white" : "var(--matcha-dark)",
              }}
            >
              +
            </span>
            {showMore ? "Show less" : "Show more projects"}
          </button>
        </section>

        {featuredIndex !== null && (
          <section
            className="section featured-work"
            id="featured"
            aria-label="Featured project"
          >
            <div
              className="feature-hero"
              style={{
                background: featuredProjects[featuredIndex].image,
              }}
            ></div>
            <div className="feature-intro">
              <h2>{featuredProjects[featuredIndex].title}</h2>
              <p>{featuredProjects[featuredIndex].description}</p>
            </div>
            <a
              className="source-link"
              href={featuredProjects[featuredIndex].link}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Source Code
            </a>
          </section>
        )}

        <section className="section content-creation" id="experience">
          <div className="section-title">
            <h2>Work Experience</h2>
          </div>
          <div className="two-col compact">
            <div>
              <p style={{ margin: 0, fontSize: "clamp(20px, 2vw, 32px)" }}>
                Intern
              </p>
              <p style={{ margin: "4px 0 0" }}>
                Go Green Technologies Pvt. Ltd, SPIT IdeaLab Mumbai
              </p>
              <p>
                Engineering machine learning models for real-time
                hand gesture recognition that trigger IoT control
                signals.
              </p>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "flex-end",
                fontSize: "clamp(20px, 2vw, 32px)",
                color: "var(--ink)",
              }}
            >
              Jun 2025 – Dec 2025
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-title">
            <h2>About Me</h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p>
                I'm pursuing B.E in Artificial Intelligence and
                Data Science at Rajiv Gandhi Institute of
                Technology, Mumbai, Currently in my third year with a CGPA of 9.07.
              </p>
              <p>
                My work sits between applied machine learning
                and usable products: LLM workflows, RAG systems,
                data analysis, and full-stack
                apps that make models useful in the real world.
              </p>
              <p>
                Publicity team member at CRID college club.
              </p>
            </div>

            <div className="services">
              <span>Education</span>
              <div className="service-item">
                <span>Rajiv Gandhi Institute of Technology</span>
                <p>
                  B.E Artificial Intelligence and Data Science ·
                  Jun 2024 - Jun 2028 · GPA 9.07
                </p>
              </div>
              <div className="service-item">
                <span>R.N. Podar School</span>
                <p>
                  Senior Secondary Science · Jun 2022 - Mar 2024
                  · 92%
                </p>
              </div>
              <div className="service-item">
                <span>Interests</span>
                <p>
                  Applied AI, RAG, agentic systems and analytics.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section clients">
          <div className="section-title">
            <h2>Technical Stack</h2>
          </div>
          <div className="client-layout">
            <p>
              Tools and frameworks I use across AI prototypes,
              production web apps, databases, and data
              workflows.
            </p>
            <div className="stack-group">
              <div className="stack-category">
                <h4>Languages</h4>
                <p>Python, TypeScript, JavaScript, C++, Java</p>
              </div>
              <div className="stack-category">
                <h4>AI / ML</h4>
                <p>PyTorch, LangChain, LangGraph, OpenCV, Chroma, Ollama, MediaPipe</p>
              </div>
              <div className="stack-category">
                <h4>Backend Frameworks</h4>
                <p>FastAPI, Node.js - Express, Spring Boot</p>
              </div>
              <div className="stack-category">
                <h4>Frontend Frameworks</h4>
                <p>React</p>
              </div>
              <div className="stack-category">
                <h4>Databases</h4>
                <p>MySQL, Firestore, Pinecone, MongoDB</p>
              </div>
              <div className="stack-category">
                <h4>Data Science</h4>
                <p>pandas, NumPy, Matplotlib, Seaborn, Streamlit,</p>
              </div>
              <div className="stack-category">
                <h4>Other</h4>
                <p>GCP - Google Cloud Platform</p>
              </div>
            </div>
          </div>
        </section>

          <section className="section testimonial">
            <div className="section-title">
              <h2>Highlights</h2>
            </div>
            <div className="quote-row">
              <button
                className="round-button"
                aria-label="Previous highlight"
                onClick={() =>
                  setHighlightIndex(
                    (i) =>
                      (i - 1 + highlights.length) %
                      highlights.length
                  )
                }
              >
                ‹
              </button>
              <blockquote key={highlightIndex}>
                <p>{highlights[highlightIndex].text}</p>
                <cite>
                  {highlights[highlightIndex].title}
                  <br />
                  {highlights[highlightIndex].subtitle}
                </cite>
              </blockquote>
              <button
                className="round-button"
                aria-label="Next highlight"
                onClick={() =>
                  setHighlightIndex(
                    (i) => (i + 1) % highlights.length
                  )
                }
              >
                ›
              </button>
            </div>
          </section>

        <section className="section" id="contact">
          <div className="section-title">
            <h2>Say Hello</h2>
          </div>
          <div className="two-col contact-layout">
            <div>
              <p>
                Looking to collaborate on AI products, full-stack apps, RAG workflows, or computer
                vision projects? Send a note and I'll get back to you.
              </p>
              <p>
                If contact forms aren't your thing, send me an email at{" "}
                <a href="mailto:krishnakoundinyachemboli@gmail.com">
                  krishnakoundinyachemboli@gmail.com
                </a>
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Button
                asChild
                className="w-full bg-[var(--matcha)] hover:bg-[var(--matcha-dark)] text-white cursor-pointer"
              >
                <a href="mailto:krishnakoundinyachemboli@gmail.com">
                  <Mail className="size-4" />
                  Email
                </a>
              </Button>
              <Button
                asChild
                className="w-full bg-[var(--matcha)] hover:bg-[var(--matcha-dark)] text-white cursor-pointer"
              >
                <a
                  href="https://www.linkedin.com/in/krishna-koundinya-chemboli-05bb37354"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="size-4" />
                  LinkedIn
                </a>
              </Button>
              <Button
                asChild
                className="w-full bg-[var(--matcha)] hover:bg-[var(--matcha-dark)] text-white cursor-pointer"
              >
                <a
                  href="https://github.com/kkchemboli"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="size-4" />
                  GitHub
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a
          className="brand"
          href="#top"
          aria-label="Krishna Koundinya Chemboli home"
        >
          KKC
        </a>
        <span>
          ©2026 Krishna Koundinya Chemboli. Mumbai, India.
        </span>
      </footer>
    </div>
  );
}