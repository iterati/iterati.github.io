import { Links } from '../components/Layout';

// The captain's own words as approved, the links and one Element.
export function About() {
  return (
    <main className="wrap page">
      <div className="about-grid">
        <div>
          <h1 className="label kicker">About</h1>
          <div className="prose">
            <p>
              I've been interested in technology for 40 years. The things that light me up sit where
              math and art meet: math-as-art (#mathart), 3D printing, geometry, symmetry, and the
              beauty in nature.
            </p>
            <p>
              For most of my career I've owned backends and data pipelines. In my most recent role I
              had to be both the product manager and the engineer, designing systems out of
              undocumented processes and a lot of manual spreadsheet mangling. Along the way I
              built:
            </p>
            <ul>
              <li>a self-improving agentic workflow that was repeatable and deployable;</li>
              <li>
                a sharable knowledge base of the infrastructure, code, documentation and business
                processes, to solve difficult financial reporting problems;
              </li>
              <li>
                asynchronous, agentic processing systems for financial document processing and
                validation, including the steps that need a human to review.
              </li>
            </ul>
            <p>I like to build, I like to create, and I like to challenge myself.</p>
          </div>
          <div className="links">
            <Links />
          </div>
        </div>
        <aside>
          <figure>
            <img src="/media/elements-rhodec.webp" alt="" width="300" height="300" />
            <figcaption className="label">one Element, from the corner</figcaption>
          </figure>
        </aside>
      </div>
    </main>
  );
}
