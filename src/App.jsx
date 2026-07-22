import { lazy, Suspense } from 'react';
import logo from '../BusBox.jpeg';

const MagicRings = lazy(() => import('./MagicRings')); 

export default function App() {
  return (
    <main className="site-shell">
      <div className="route-lines" aria-hidden="true">
        <span className="route route-one" />
        <span className="route route-two" />
        <span className="route route-three" />
      </div>

      <header className="topbar">
        <a className="brand" href="#main-content" aria-label="BusBox home">
          <img src={logo} alt="BusBox" />
        </a>
        <p className="availability"><span /> Site under construction</p>
      </header>

      <section className="hero" id="main-content">
        <div className="hero-copy reveal">
          <p className="eyebrow">We are building the next route</p>
          <h1>A smarter courier experience is <em>on its way.</em></h1>
          <p className="intro">BusBox is under construction. We are preparing a simpler, faster way to move what matters.</p>
          <div className="construction-note" role="status">
            <span className="construction-icon" aria-hidden="true">↗</span>
            <div>
              <strong>Under construction</strong>
              <p>Our site is being prepared for the road ahead.</p>
            </div>
          </div>
        </div>

        <div className="package-stage reveal" aria-label="Animated BusBox delivery route">
          <div className="rings-wrap" aria-hidden="true">
            <Suspense fallback={null}>
              <MagicRings
                color="#ff7107"
                colorTwo="#7d746f"
                ringCount={5}
                speed={0.45}
                attenuation={11.5}
                lineThickness={1.15}
                baseRadius={0.2}
                radiusStep={0.112}
                scaleRate={0.07}
                opacity={0.78}
                blur={0}
                noiseAmount={0.012}
                rotation={-12}
                ringGap={1.38}
                fadeIn={0.85}
                fadeOut={0.68}
                followMouse={false}
                mouseInfluence={0}
                hoverScale={1}
                parallax={0}
                clickBurst={false}
              />
            </Suspense>
          </div>
          <div className="package-shadow" />
          <div className="package">
            <div className="package-top"><span /></div>
            <div className="package-front">
              <div className="package-mark">B</div>
              <div className="package-label">
                <span>BUSBOX</span>
                <small>COMING SOON</small>
              </div>
            </div>
            <div className="package-side" />
          </div>
          <p className="stage-note">Routes are being mapped</p>
        </div>
      </section>

      <footer className="footer reveal">
        <p>BusBox <span>/</span> Your smarter courier, already on the road.</p>
        <p>Coming soon</p>
      </footer>
    </main>
  );
}
