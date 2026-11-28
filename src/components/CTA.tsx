import { whatsappLink } from '../data/site'
import { Button } from './ui/Button'

export function CTA() {
  return (
    <section className="section section--dark cta">
      <div className="container">
        <div className="cta__inner" data-reveal>
          <p className="eyebrow eyebrow--inv">Let&apos;s work together</p>
          <h2 className="cta__title">Have a website or an app in mind? Let&apos;s build it.</h2>
          <p className="cta__text">
            Send me what you are trying to build. You get a written scope, a fixed price and a
            timeline before any work starts — no hourly surprises.
          </p>
          <div className="cta__actions">
            <Button href="#contact" variant="light" arrow>
              Start a Project
            </Button>
            <Button href={whatsappLink()} variant="on-dark">
              WhatsApp Me
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
