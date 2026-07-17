import { useEffect, useState } from "react";
import { api } from "./api.js";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [data, setData] = useState({
    profile: null,
    education: [],
    experience: [],
    projects: [],
    skills: [],
  });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [apiOnline, setApiOnline] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [profile, education, experience, projects, skills] = await Promise.all([
          api.getProfile(),
          api.getEducation(),
          api.getExperience(),
          api.getProjects(),
          api.getSkills(),
        ]);
        setData({ profile, education, experience, projects, skills });
        setApiOnline(true);
      } catch (err) {
        console.error(err);
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-base">
        <p className="animate-pulse font-mono text-sm text-muted">GET /profile …</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-base px-6 text-center">
        <p className="font-mono text-sm text-[#FF6B6B]">500 — could not reach the API</p>
        <p className="max-w-sm text-sm text-muted">
          The backend (Express + PostgreSQL) isn't reachable right now.
          Make sure the server and database containers are running.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base">
      <Nav profile={data.profile} apiOnline={apiOnline} />
      <Hero profile={data.profile} />
      <Education education={data.education} />
      <Experience experience={data.experience} />
      <Projects projects={data.projects} />
      <Skills skills={data.skills} />
      <Contact profile={data.profile} />
      <Footer profile={data.profile} />
    </div>
  );
}