import { useEffect, useRef, useState } from 'react';
import { projects, type Project } from './projectsData';
import './App.css';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<{ src: string; alt: string; caption: string } | null>(null);
  const zoomDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = zoomDialogRef.current;
    if (zoomedImage && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [zoomedImage]);

  const handleSelectProject = (proj: Project) => {
    setSelectedProject(proj);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // DETAIL PAGE VIEW
  if (selectedProject) {
    return (
      <div className="portfolio-container">
        <button className="back-btn" onClick={() => 
          {setIsPlaying(false);
          setSelectedProject(null);}}>
          ← Back to All Projects
        </button>

        <article className="project-detail">
          <h1>{selectedProject.title}</h1>
          <span className="subtitle">{selectedProject.subtitle}</span>

          <div className="tech-tags">
            {selectedProject.tech.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>

          {selectedProject.videoEmbedUrl && (
            <div className="video-wrapper">
              {selectedProject.title} Trailer
              <iframe
                src={selectedProject.videoEmbedUrl}
                title={`${selectedProject.title} Trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}

          {selectedProject.walkthroughUrl && (
            <div className="video-wrapper">
              {selectedProject.title} Walkthrough
              <iframe
                src={selectedProject.walkthroughUrl}
                title={`${selectedProject.title} Walkthrough`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}

          {selectedProject.images && selectedProject.images.length > 0 && (
            <section className="project-gallery" aria-label={`${selectedProject.title} screenshots`}>
              <h2>Project Screenshots</h2>
              <div className="project-gallery-grid">
                {selectedProject.images.map((image) => (
                  <figure key={image.src} className="project-gallery-item">
                    <button
                      type="button"
                      className="project-image-zoom"
                      onClick={() => setZoomedImage(image)}
                      aria-label={`Enlarge ${image.caption}`}
                    >
                      <img
                        src={`${import.meta.env.BASE_URL}${image.src}`}
                        alt={image.alt}
                      />
                    </button>
                    <figcaption>{image.caption}</figcaption>
                    <span className="project-image-hint">Click to enlarge</span>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <dialog
            ref={zoomDialogRef}
            className="image-zoom-dialog"
            aria-label={zoomedImage?.caption ?? 'Enlarged project image'}
            onClose={() => setZoomedImage(null)}
          >
            {zoomedImage && (
              <>
                <button
                  type="button"
                  className="image-zoom-close"
                  onClick={() => zoomDialogRef.current?.close()}
                  aria-label="Close enlarged image"
                >
                  ×
                </button>
                <img
                  src={`${import.meta.env.BASE_URL}${zoomedImage.src}`}
                  alt={zoomedImage.alt}
                />
                <p>{zoomedImage.caption}</p>
              </>
            )}
          </dialog>

          <h2>Project Overview</h2>
          <p>{selectedProject.summary}</p>

          <h2>Key Engineering Highlights</h2>
          <ul className="highlights-list">
            {selectedProject.highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
          {selectedProject.id === 'circus-platformer' && (
            <div className="game-container">
              <h2>Fractured Circus (better in full screen)</h2>

              {isPlaying ? (
                <>
                  <iframe
                    src={`${import.meta.env.BASE_URL}games/my-game/index.html`}
                    title="Fractured Circus"
                    width="1280"
                    height="650"
                    style={{ border: 'none', maxWidth: '200%' }}
                    allowFullScreen
                  />

                  <button
                    className="game-btn"
                    onClick={() => setIsPlaying(false)}
                  >
                    Stop / Close Game
                  </button>
                </>
              ) : (
                <button
                  className="game-btn"
                  onClick={() => setIsPlaying(true)}
                >
                  Play Fractured Circus
                </button>
              )}
            </div>
          )}
          <div className="card-links">
            {selectedProject.githubUrl && (
            <a href={selectedProject.githubUrl} target="_blank" rel="noreferrer">
              View Source on GitHub
            </a>
            )}
            {selectedProject.liveUrl && (
              <a href={selectedProject.liveUrl} target="_blank" rel="noreferrer">
                Open Live Demo
              </a>
            )}
          </div>
        </article>

        <footer className="footer">
          <p>© 2026 Steven Harrington • Milford, Maine</p>
        </footer>
      </div>
    );
  }

  // HOME PAGE VIEW
  return (
    <div className="portfolio-container">
      <header className="hero">
        <h1>Steven Harrington</h1>
        <p className="tagline">
          Computer Science Junior at the University of Maine (May 2028) • GPA: 3.704
        </p>
        <p className="bio">
          Focused on Full-Stack Web Development, Relational Database Design, Data Analytics, and Software Engineering.
        </p>
        <div className="hero-links">
          <a href="mailto:stevenharrington728@gmail.com">Email</a>
          <a href="https://www.linkedin.com/in/steven-harrington-29604240a/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/Steven-Harrington" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </header>

      <section className="section">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((proj) => {
            const coverImage = proj.coverImage ?? proj.images?.[0];

            return (
              <article key={proj.id} className="project-card">
                {coverImage && (
                  <img
                    className="project-card-image"
                    src={`${import.meta.env.BASE_URL}${coverImage.src}`}
                    alt={coverImage.alt}
                  />
                )}
                <h3>{proj.title}</h3>
                <span className="subtitle">{proj.subtitle}</span>
                <p>{proj.summary}</p>
                <div className="tech-tags">
                  {proj.tech.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
                <button className="details-btn" onClick={() => handleSelectProject(proj)}>
                  View Project Details →
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section">
        <h2>Technical Skills</h2>
        <p><strong>Languages:</strong> Python, SQL, TypeScript, JavaScript, C#, C, C++, Java</p>
        <p><strong>Web & Cloud:</strong> React.js, Vite, HTML5, CSS3, Firebase Firestore, REST APIs</p>
        <p><strong>Data & Databases:</strong> MySQL, MySQL Workbench, Pandas, NumPy, RegEx, 3NF Design, Stored Procedures, Triggers</p>
      </section>

      <footer className="footer">
        <p>© 2026 Steven Harrington • Milford, Maine</p>
      </footer>
    </div>
  );
}