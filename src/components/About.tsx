import { Section } from './ui/Section'

const focusAreas = ['Business websites', 'Booking systems', 'React & TypeScript', 'UI/UX', 'Performance']

export function About() {
  return (
    <Section id="about" eyebrow="About" index="06" title="Hi, I'm Collins.">
      <div className="about__grid">
        <div data-reveal>
          <div className="about__text">
            <p>
              I&apos;m a self-taught developer in Kisii, Kenya. I build websites and web apps for
              businesses here and abroad — the kind that get found, get trusted and get paid.
            </p>
            <p>
              I started with HTML and CSS and moved into React and TypeScript. That now covers
              everything from a one-page launch to a booking system with logins, a database and
              M-Pesa payments.
            </p>
            <p>
              I care about the parts that decide whether a website earns its keep: how fast it loads
              on a phone with a weak connection, whether the copy reads clearly, and whether the next
              step is obvious.
            </p>
          </div>

          <div className="about__focus">
            <p className="label">Currently working on</p>
            <ul className="about__focus-list">
              {focusAreas.map((area) => (
                <li className="chip" key={area}>
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="about-card" data-reveal>
          <p className="about-card__mono">
            CM<span>.</span>
          </p>
          <dl className="about-card__rows">
            <div className="about-card__row">
              <dt>Based</dt>
              <dd>Kisii, Kenya</dd>
            </div>
            <div className="about-card__row">
              <dt>Working with</dt>
              <dd>Clients in Kenya &amp; abroad</dd>
            </div>
            <div className="about-card__row">
              <dt>Focus</dt>
              <dd>Websites &amp; web apps</dd>
            </div>
            <div className="about-card__row">
              <dt>Status</dt>
              <dd className="about-card__status">Open for projects</dd>
            </div>
          </dl>
        </div>
      </div>
    </Section>
  )
}
