/* eslint-disable @next/next/no-img-element -- These WebP frames are pre-rendered for a static export. */
import Script from "next/script";

export default function Home() {
  return (
    <>
      <header>
        <a id="logo" href="#top" aria-label="Sidcore home">
          sidcore<span className="square"></span>
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="/Sidhant_Resume.pdf" target="_blank" rel="noopener">
            Resume
            <svg viewBox="0 0 18 18" aria-hidden="true">
              <path d="M3 15 15 3M3 3h12v12" />
            </svg>
          </a>
        </nav>
      </header>
      <main id="top">
        <div className="stage">
          <section id="intro">
            <div className="eyebrow">Full-stack developer</div>
            <h1 aria-label="Sidhant Kumar">
              Sidhant
              <br />
              Kumar<span className="square"></span>
            </h1>
            <p className="lead">I build developer tools.</p>
            <a href="#work" className="link jump">
              View projects
              <svg viewBox="0 0 18 18" aria-hidden="true">
                <path d="M9 1v15M2 9l7 7 7-7" />
              </svg>
            </a>
          </section>
          <div
            className="art"
            role="group"
            aria-label="An ivory and metal worktable with an orange cube wired to a processor. The cube becomes a key as the parts rearrange."
          >
            <img id="render" src="/frames/0.webp" fetchPriority="high" alt="" />
            <button
              id="trigger"
              type="button"
              hidden
              aria-label="Replay click through the stack"
            ></button>
            <div className="labels stack" hidden aria-hidden="true">
              <svg viewBox="0 0 1000 910" preserveAspectRatio="none">
                <path d="M225 272l64-98h45" />
                <circle cx="225" cy="272" r="4" />
                <path d="M519 366l70-113h45" />
                <circle cx="519" cy="366" r="4" />
                <path d="M757 532l68-102h37" />
                <circle cx="757" cy="532" r="4" />
              </svg>
              <span>UI click</span>
              <span>API</span>
              <span>Database</span>
            </div>

            <div className="labels fields" hidden aria-hidden="true">
              <svg viewBox="0 0 1000 910">
                <path d="M493 280l67-104h40" />
                <circle cx="493" cy="280" r="4" />
                <path d="M207 436l-55-115h-39" />
                <circle cx="207" cy="436" r="4" />
                <path d="M712 475l61-116h37" />
                <circle cx="712" cy="475" r="4" />
              </svg>
              <span>Users</span>
              <span>Orders</span>
              <span>Reviews</span>
            </div>
            <div className="labels roads" hidden aria-hidden="true">
              <svg viewBox="0 0 1000 910">
                <path d="M430 387l62-253h45" />
                <circle cx="430" cy="387" r="4" />
              </svg>
              <span>Road closed</span>
            </div>
          </div>
          <section id="work">
            <div className="eyebrow">01 / Developer tools</div>
            <h2>
              CodeAutopsy<span className="square"></span>
            </h2>
            <p className="lead">Trace a click through the stack.</p>
            <p className="description">
              Run a GitHub project in a sandbox. Click a button and replay the
              function calls, API requests and database queries it triggers.
            </p>
            <div className="links">
              <a
                className="link"
                href="https://codeautopsy-lyart.vercel.app/"
                target="_blank"
                rel="noopener"
              >
                Try live{" "}
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M3 15 15 3M3 3h12v12" />
                </svg>
              </a>
              <a
                className="link"
                href="https://github.com/Sidhant0707/codeautopsy"
                target="_blank"
                rel="noopener"
              >
                GitHub{" "}
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M3 15 15 3M3 3h12v12" />
                </svg>
              </a>
            </div>
            <img
              className="still"
              loading="lazy"
              src="/frames/48.webp"
              alt="An orange key wired to an API processor and a database stack."
            />
          </section>
          <section id="mockmorph">
            <div className="eyebrow">02 / Developer tools</div>
            <h2>
              MockMorph<span className="square"></span>
            </h2>
            <p className="lead">Test data that fits together.</p>
            <p className="description">
              Turn a SQL schema into test data with valid foreign keys. Each
              order and review links to an existing user.
            </p>
            <div className="links">
              <a
                className="link"
                href="https://mockmorph.vercel.app/"
                target="_blank"
                rel="noopener"
              >
                Try live{" "}
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M3 15 15 3M3 3h12v12" />
                </svg>
              </a>
              <a
                className="link"
                href="https://github.com/Sidhant0707/mockmorph"
                target="_blank"
                rel="noopener"
              >
                GitHub{" "}
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M3 15 15 3M3 3h12v12" />
                </svg>
              </a>
            </div>
            <img
              className="still"
              loading="lazy"
              src="/frames/72.webp"
              alt="A user drawer connects to two smaller cabinets for orders and reviews."
            />
          </section>
          <section id="fleetsync">
            <div className="eyebrow">03 / In development</div>
            <h2>
              FleetSync<span className="square"></span>
            </h2>
            <p className="lead">When the road closes.</p>
            <p className="description">
              I’m building a delivery simulator’s routing engine. If a road
              closes, the van finishes its current segment and reroutes at the
              next junction.
            </p>
            <div className="links">
              <a
                className="link"
                href="https://github.com/Sidhant0707/FleetSync"
                target="_blank"
                rel="noopener"
              >
                View on GitHub{" "}
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M3 15 15 3M3 3h12v12" />
                </svg>
              </a>
              <button id="reroute" type="button" className="link">
                Replay detour
              </button>
            </div>
            <img
              className="still"
              loading="lazy"
              src="/frames/96.webp"
              alt="A miniature delivery van follows a marked detour past a road closure."
            />
          </section>
          <section id="about">
            <div className="eyebrow">About / Contact</div>
            <h2>
              Let’s build
              <br />
              something<span className="square"></span>
            </h2>
            <p className="description">
              I’m Sidhant, a full-stack developer in Greater Noida, India. I
              study computer science at GL Bajaj and graduate in 2027.
            </p>
            <div className="links" id="contact">
              <a className="link" href="mailto:sidhantkumar0707@gmail.com">
                Email me{" "}
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M3 15 15 3M3 3h12v12" />
                </svg>
              </a>
              <button
                className="copy"
                id="copy"
                type="button"
                aria-live="polite"
              >
                Copy email
              </button>
            </div>
            <div className="links social">
              <a
                className="link"
                href="https://github.com/Sidhant0707"
                target="_blank"
                rel="noopener"
              >
                GitHub{" "}
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M3 15 15 3M3 3h12v12" />
                </svg>
              </a>
              <a
                className="link"
                href="https://linkedin.com/in/sidhant07"
                target="_blank"
                rel="noopener"
              >
                LinkedIn{" "}
                <svg viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M3 15 15 3M3 3h12v12" />
                </svg>
              </a>
            </div>
            <img
              className="still"
              loading="lazy"
              src="/frames/120.webp"
              alt="The orange cable threads through Sidhant’s silver and graphite initials."
            />
          </section>
        </div>
      </main>
      <footer>
        <div className="count">
          <span id="number">01</span> / 05
        </div>
        <div className="track">
          <div></div>
          <input
            type="range"
            min="0"
            max="1000"
            defaultValue="0"
            aria-label="Explore the portfolio"
            aria-valuetext="Introduction"
          />
        </div>
        <button className="scroll" type="button">
          <span>Scroll to explore</span>
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <path d="M9 1v15M2 9l7 7 7-7" />
          </svg>
        </button>
      </footer>
      <Script src="/worktable.js" strategy="afterInteractive" />
    </>
  );
}
