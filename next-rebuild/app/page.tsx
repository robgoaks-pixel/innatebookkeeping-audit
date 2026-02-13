export default function HomePage() {
  return (
    <main>
      {/* HERO */}
      <section className="section">
        <div className="container">
          <div className="hero">
            <div>
              <p className="eyebrow">Remote-first bookkeeping for UK small businesses</p>
              <h1 className="h1">
                Bookkeeping that keeps you compliant — and gives you your headspace back.
              </h1>
              <p className="lead">
                Innate Bookkeeping helps busy founders stay on top of records, VAT, and Making Tax Digital —
                with clean numbers, simple systems, and friendly support.
              </p>

              <div className="ctaRow">
                <a className="btnPrimary" href="/contact">Book a free intro call</a>
                <a className="btnGhost" href="#services">See how we help</a>
              </div>

              <p className="fine">
                Based in Chester • Serving clients UK-wide • Xero & QuickBooks supported
              </p>
            </div>

            <div className="heroCard" aria-label="Key benefits">
              <div className="card">
                <h2 className="h3">What you get</h2>
                <ul className="list">
                  <li>Monthly bookkeeping done properly</li>
                  <li>VAT returns and MTD-ready records</li>
                  <li>Clear monthly reports (no jargon)</li>
                  <li>Support when you need it</li>
                </ul>
              </div>

              <div className="card">
                <h2 className="h3">Great fit for</h2>
                <ul className="list">
                  <li>Trades & service businesses</li>
                  <li>Consultants & creatives</li>
                  <li>E-commerce & Amazon sellers</li>
                  <li>Growing teams needing control</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="section sectionMuted">
        <div className="container">
          <div className="trustStrip">
            <div className="pill">MTD-minded systems</div>
            <div className="pill">Remote & responsive</div>
            <div className="pill">Clean reconciliations</div>
            <div className="pill">Simple monthly reporting</div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section">
        <div className="container">
          <h2 className="h2">Services</h2>
          <p className="lead">
            Choose the level of support you need — from tidy monthly bookkeeping to hands-on help with systems and cashflow.
          </p>

          <div className="grid3">
            <div className="card">
              <h3 className="h3">Monthly bookkeeping</h3>
              <p className="p">
                Bank reconciliation, categorisation, sales/purchase processing, and month-end tidy-up — done consistently.
              </p>
              <ul className="list">
                <li>Accurate records</li>
                <li>Better visibility</li>
                <li>Less stress</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="h3">VAT & compliance</h3>
              <p className="p">
                VAT returns prepared and filed, with systems set up to keep you compliant with Making Tax Digital.
              </p>
              <ul className="list">
                <li>Correct VAT treatment</li>
                <li>Deadlines handled</li>
                <li>Digital records sorted</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="h3">Systems & support</h3>
              <p className="p">
                Xero/QuickBooks setup, cleanup, and training — plus ongoing help so you’re not left guessing.
              </p>
              <ul className="list">
                <li>Cleanup & catch-up</li>
                <li>Simple workflows</li>
                <li>Support on demand</li>
              </ul>
            </div>
          </div>

          <div className="ctaBand">
            <div>
              <h3 className="h3">Not sure what you need?</h3>
              <p className="p">We’ll ask a few questions and point you to the right level of support.</p>
            </div>
            <a className="btnPrimary" href="/contact">Book a free intro call</a>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section sectionMuted">
        <div className="container">
          <h2 className="h2">How it works</h2>

          <div className="grid3">
            <div className="card">
              <div className="stepNum">1</div>
              <h3 className="h3">Quick intro call</h3>
              <p className="p">We learn what you do, what software you use, and what’s currently painful.</p>
            </div>

            <div className="card">
              <div className="stepNum">2</div>
              <h3 className="h3">We get you organised</h3>
              <p className="p">We set up a clean workflow, reconcile, and fix any messy bits so your numbers are reliable.</p>
            </div>

            <div className="card">
              <div className="stepNum">3</div>
              <h3 className="h3">Monthly rhythm</h3>
              <p className="p">You get consistent bookkeeping, clear reporting, and proactive support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <div className="container">
          <div className="about">
            <div>
              <h2 className="h2">A friendly, proactive bookkeeping team</h2>
              <p className="p">
                Innate Bookkeeping is a husband-and-wife practice based in Chester, working remotely with clients across the UK.
                We’re big on clean processes, plain-English communication, and removing the overwhelm from your finances.
              </p>
              <p className="p">
                If you want someone reliable who keeps things tidy, flags issues early, and helps you stay compliant — you’ll fit right in.
              </p>
              <a className="btnGhost" href="/contact">Talk to us</a>
            </div>

            <div className="card">
              <h3 className="h3">What we value</h3>
              <ul className="list">
                <li>Accuracy over guesswork</li>
                <li>Clarity over jargon</li>
                <li>Consistency over chaos</li>
                <li>Support that feels human</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section sectionDark">
        <div className="container">
          <div className="finalCta">
            <h2 className="h2">Ready for calmer, cleaner bookkeeping?</h2>
            <p className="lead">
              Book a quick intro call and we’ll map out the simplest next steps.
            </p>
            <a className="btnPrimary" href="/contact">Book a free intro call</a>
          </div>
        </div>
      </section>
    </main>
  );
}
