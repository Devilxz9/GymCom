import Image from "next/image";
import Link from "next/link";

const programs = [
  {
    name: "Beginner",
    number: "01",
    description: "Build your foundation. Every expert started somewhere.",
    href: "/beginners",
    className: "beginner",
    level: "Just getting started",
  },
  {
    name: "Intermediate",
    number: "02",
    description: "Find your rhythm and turn good habits into real progress.",
    href: "/intermediate",
    className: "intermediate",
    level: "Ready for more",
  },
  {
    name: "Advanced",
    number: "03",
    description: "Push your limits. You’ve got the discipline to go further.",
    href: "/advanced",
    className: "advanced",
    level: "Take it further",
  },
];

const cardioPrograms = [
  {
    name: "Beginner",
    number: "01",
    description: "Start building stamina with easy, low-impact cardio.",
    href: "/cardio/beginners",
    className: "cardio-beginner",
    level: "Low impact",
  },
  {
    name: "Intermediate",
    number: "02",
    description: "Build endurance with faster pace and dynamic movement.",
    href: "/cardio/intermediate",
    className: "cardio-intermediate",
    level: "Build endurance",
  },
  {
    name: "Advanced",
    number: "03",
    description: "Challenge yourself with explosive, high-intensity intervals.",
    href: "/cardio/advanced",
    className: "cardio-advanced",
    level: "High intensity",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      fill="none"
      viewBox="0 0 20 20"
    >
      <path
        d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <div aria-hidden="true" className="home-background">
        <Image
          alt=""
          fetchPriority="high"
          fill
          preload
          quality={90}
          sizes="100vw"
          src="/Cinematic Barbell and Dumbbell Gym Banner.png"
        />
      </div>
      <main className="home-page">
        <header className="site-header">
          <Link aria-label="GymCom home" className="brand" href="/">
            <span aria-hidden="true" className="brand-mark">
              G
            </span>
            <span>GymCom</span>
          </Link>
        </header>

        <section aria-labelledby="hero-title" className="hero">
          <div aria-hidden="true" className="hero-orbit hero-orbit-one" />
          <div aria-hidden="true" className="hero-orbit hero-orbit-two" />
          <div className="hero-content">
            <h1 id="hero-title">
              The only bad workout
              <br className="desktop-break" /> is the one that{" "}
              <em>didn’t happen.</em>
            </h1>
          </div>
        </section>

        <section
          aria-labelledby="programs-title"
          className="programs"
          id="programs"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Your journey, your strength</p>
              <h2 id="programs-title">Strength Training</h2>
            </div>
          </div>

          <div className="program-grid">
            {programs.map((program, index) => (
              <Link
                className={`program-card ${program.className}`}
                href={program.href}
                key={program.name}
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <span className="card-image" />
                <span aria-hidden="true" className="card-number">
                  {program.number}
                </span>
                <span className="card-content">
                  <span className="card-level">{program.level}</span>
                  <span className="card-title">{program.name}</span>
                  <span className="card-description">
                    {program.description}
                  </span>
                  <span aria-hidden="true" className="card-action">
                    <ArrowIcon />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="cardio-title"
          className="programs cardio-programs"
          id="cardio"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Move at your pace</p>
              <h2 id="cardio-title">Find your cardio</h2>
            </div>
            <p className="section-aside">
              Choose a level and get moving.
              <br />
              Follow along with each exercise video.
            </p>
          </div>

          <div className="program-grid">
            {cardioPrograms.map((program, index) => (
              <Link
                className={`program-card ${program.className}`}
                href={program.href}
                key={program.name}
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <span className="card-image" />
                <span aria-hidden="true" className="card-number">
                  {program.number}
                </span>
                <span className="card-content">
                  <span className="card-level">{program.level}</span>
                  <span className="card-title">{program.name}</span>
                  <span className="card-description">
                    {program.description}
                  </span>
                  <span aria-hidden="true" className="card-action">
                    <ArrowIcon />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <footer className="site-footer">
          <Link aria-label="GymCom home" className="footer-brand" href="/">
            GymCom
          </Link>
          <span>Progress looks good on you.</span>
          <span className="footer-year">MOVE WITH INTENTION · © 2026</span>
        </footer>
      </main>
    </>
  );
}
