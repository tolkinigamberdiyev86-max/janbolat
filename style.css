:root {
  --red: #a60020;
  --red-dark: #39000d;
  --red-light: #e22c48;
  --gold: #f4d28b;
  --cream: #fff4df;
  --ice: #c8efff;
  --white: #fff;
  --dark: #19050b;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html { scroll-behavior: smooth; }

body {
  font-family: "Montserrat", sans-serif;
  color: var(--cream);
  background:
    radial-gradient(ellipse at 75% 15%, rgba(220, 35, 60, .42), transparent 35%),
    linear-gradient(135deg, #700016, #a60020 48%, #4b0011);
  overflow-x: hidden;
}

#snowCanvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 20;
}

.header {
  height: 78px;
  padding: 0 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: absolute;
  width: 100%;
  top: 0;
  z-index: 30;
  border-bottom: 1px solid rgba(255,255,255,.13);
  background: rgba(55,0,13,.22);
  backdrop-filter: blur(12px);
}

.logo {
  color: var(--cream);
  font-size: 25px;
  font-weight: 800;
  text-decoration: none;
  letter-spacing: 3px;
}

.logo span { color: var(--gold); }

.header nav { display: flex; gap: 34px; }

.header nav a {
  color: var(--cream);
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  transition: .25s;
}

.header nav a:hover { color: var(--gold); }

.menu-button {
  display: none;
  border: 0;
  background: transparent;
  color: white;
  font-size: 27px;
}

.hero {
  min-height: 760px;
  padding: 130px 7% 75px;
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  align-items: center;
  gap: 30px;
  position: relative;
}

.hero-copy { max-width: 620px; position: relative; z-index: 2; }

.eyebrow {
  color: var(--gold);
  font-size: 11px;
  letter-spacing: 3px;
  font-weight: 700;
}

.hero h1 {
  font-size: clamp(48px, 6.5vw, 86px);
  line-height: 1.06;
  margin: 25px 0;
  font-weight: 800;
  letter-spacing: -3px;
}

.hero h1 span, .section-heading h2 span,
.santa-copy h2 span { color: var(--gold); }

.hero-copy > p, .santa-copy p {
  color: rgba(255,244,223,.82);
  font-size: 15px;
  line-height: 1.9;
  max-width: 480px;
}

.primary-button {
  display: inline-flex;
  align-items: center;
  gap: 20px;
  margin-top: 30px;
  padding: 16px 24px;
  border-radius: 5px;
  background: var(--gold);
  color: #4a0011;
  font-weight: 800;
  text-decoration: none;
  font-size: 13px;
  box-shadow: 0 8px 30px rgba(0,0,0,.18);
  transition: .25s;
}

.primary-button:hover { transform: translateY(-4px); }

.hero-countdown { margin-top: 45px; }
.hero-countdown > p { font-size: 12px; color: var(--gold); margin-bottom: 12px; }

.countdown { display: flex; gap: 10px; }

.countdown div {
  min-width: 72px;
  padding: 12px 8px;
  text-align: center;
  border: 1px solid rgba(244,210,139,.4);
  background: rgba(35,0,10,.3);
  border-radius: 7px;
}

.countdown strong { display: block; font-size: 25px; color: white; }
.countdown small { color: var(--gold); font-size: 9px; text-transform: uppercase; }

.countdown-message { margin-top: 10px; color: var(--cream) !important; }

.hero-scene {
  min-height: 560px;
  position: relative;
  display: grid;
  place-items: center;
}

.scene-glow {
  position: absolute;
  width: 75%;
  height: 75%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255,221,150,.25), transparent 68%);
  filter: blur(15px);
}

#heroTreeCanvas {
  width: 100%;
  height: 570px;
  display: block;
  position: relative;
  z-index: 1;
}

.scene-label {
  position: absolute;
  bottom: 5px;
  color: var(--gold);
  letter-spacing: 4px;
  font-size: 11px;
}

.santa-section {
  padding: 80px 10%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  background: linear-gradient(110deg, rgba(42,0,12,.4), rgba(255,255,255,.035));
  border-top: 1px solid rgba(255,255,255,.08);
  border-bottom: 1px solid rgba(255,255,255,.08);
}

.santa-image-scene {
  min-height: 390px;
  display: grid;
  place-items: center;
  position: relative;
  overflow: hidden;
  border-radius: 18px;
  background:
    radial-gradient(circle at 50% 35%, rgba(255,228,174,.23), transparent 45%),
    linear-gradient(145deg, rgba(28,0,9,.55), rgba(255,255,255,.06));
}

.santa-glow {
  position: absolute;
  width: 240px;
  height: 300px;
  background: rgba(255,220,150,.13);
  filter: blur(45px);
  border-radius: 50%;
}

.santa-figure {
  position: relative;
  width: 220px;
  height: 330px;
  filter: drop-shadow(0 20px 20px rgba(0,0,0,.3));
  animation: santaFloat 4s ease-in-out infinite;
}

@keyframes santaFloat {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-9px); }
}

.santa-head {
  position: absolute;
  top: 48px;
  left: 65px;
  width: 90px;
  height: 95px;
  border-radius: 48% 48% 45% 45%;
  background: #e9b98e;
  z-index: 3;
  box-shadow: inset -9px -5px 12px rgba(100,35,10,.15);
}

.santa-face { position: absolute; inset: 0; }

.santa-hat {
  position: absolute;
  z-index: 5;
  top: 20px;
  left: 61px;
  width: 100px;
  height: 65px;
  background: #b50025;
  border-radius: 70% 20% 0 0;
  transform: rotate(-8deg);
}

.santa-hat::before {
  content: "";
  position: absolute;
  bottom: -8px;
  left: -5px;
  width: 108px;
  height: 22px;
  border-radius: 20px;
  background: #fff8e9;
  box-shadow: 0 3px 8px rgba(0,0,0,.15);
}

.santa-hat i {
  position: absolute;
  right: -13px;
  top: -4px;
  width: 24px;
  height: 24px;
  background: white;
  border-radius: 50%;
}

.eye {
  position: absolute;
  top: 38px;
  width: 7px;
  height: 8px;
  border-radius: 50%;
  background: #30201b;
}

.eye-left { left: 24px; }
.eye-right { right: 24px; }

.nose {
  position: absolute;
  top: 48px;
  left: 39px;
  width: 14px;
  height: 13px;
  border-radius: 50%;
  background: #c77c62;
  z-index: 5;
}

.moustache {
  position: absolute;
  top: 54px;
  width: 35px;
  height: 19px;
  background: #fff;
  border-radius: 50%;
  z-index: 4;
}

.moustache-left { left: 7px; transform: rotate(15deg); }
.moustache-right { right: 7px; transform: rotate(-15deg); }

.beard {
  position: absolute;
  bottom: -25px;
  left: 9px;
  width: 72px;
  height: 65px;
  background: linear-gradient(120deg, #fff, #e7e5df);
  border-radius: 20% 20% 50% 50%;
  clip-path: polygon(0 0,100% 0,90% 65%,50% 100%,10% 65%);
  z-index: 3;
}

.santa-body {
  position: absolute;
  top: 135px;
  left: 38px;
  width: 145px;
  height: 155px;
  border-radius: 48px 48px 24px 24px;
  background: linear-gradient(100deg, #8c001d, #d20d32 55%, #850019);
  box-shadow: inset -12px 0 15px rgba(0,0,0,.18);
}

.santa-trim {
  position: absolute;
  left: 62px;
  top: 0;
  width: 20px;
  height: 100%;
  background: #fff5e5;
  border-radius: 10px;
}

.santa-belt {
  position: absolute;
  top: 92px;
  width: 100%;
  height: 17px;
  background: #25160e;
}

.santa-buckle {
  position: absolute;
  top: 88px;
  left: 60px;
  width: 26px;
  height: 25px;
  border: 5px solid var(--gold);
  border-radius: 4px;
  z-index: 2;
}

.santa-arm {
  position: absolute;
  top: 151px;
  width: 42px;
  height: 115px;
  border-radius: 25px;
  background: linear-gradient(90deg, #8e001d, #c30a2e);
  z-index: -1;
}

.arm-left { left: 16px; transform: rotate(22deg); }
.arm-right { right: 10px; transform: rotate(-22deg); }

.santa-boots {
  position: absolute;
  bottom: 0;
  left: 43px;
  display: flex;
  gap: 23px;
}

.santa-boots i {
  width: 57px;
  height: 27px;
  border-radius: 20px 20px 9px 9px;
  background: #24130e;
}

.santa-copy h2 {
  font-size: clamp(35px, 4vw, 55px);
  line-height: 1.2;
  margin: 20px 0;
}

.magic-section, .wishes-section { padding: 100px 7%; }

.section-heading { text-align: center; margin-bottom: 45px; }

.section-heading h2 {
  font-size: clamp(36px, 5vw, 58px);
  margin: 17px 0;
}

.section-heading p {
  color: rgba(255,244,223,.75);
  font-size: 13px;
  line-height: 1.8;
}

.tree-card {
  max-width: 1050px;
  margin: auto;
  padding: 20px;
  border-radius: 18px;
  border: 1px solid rgba(244,210,139,.25);
  background: linear-gradient(145deg, rgba(31,0,9,.62), rgba(255,255,255,.07));
  box-shadow: 0 25px 80px rgba(25,0,7,.25);
}

.tree-stage {
  position: relative;
  height: 570px;
  border-radius: 12px;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 45%, rgba(255,214,130,.13), transparent 45%),
    linear-gradient(#41000f, #190009);
}

#hero3DCanvas { width: 100%; height: 100%; display: block; }

.tree-loading {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: var(--gold);
  font-size: 13px;
  pointer-events: none;
}

.tree-controls {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 20px 0 10px;
}

.tree-controls button, .wish-form button {
  border: 1px solid rgba(244,210,139,.55);
  border-radius: 5px;
  background: rgba(255,255,255,.07);
  color: var(--cream);
  padding: 13px 18px;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: .25s;
}

.tree-controls button:hover, .wish-form button:hover {
  background: var(--gold);
  color: #45000e;
}

.tree-hint {
  text-align: center;
  color: rgba(255,244,223,.55);
  font-size: 11px;
  padding: 10px;
}

.wishes-section {
  background: rgba(39,0,10,.28);
  border-top: 1px solid rgba(255,255,255,.08);
}

.wish-form {
  max-width: 750px;
  margin: auto;
  display: flex;
  gap: 10px;
}

.wish-form input {
  flex: 1;
  min-width: 0;
  border: 1px solid rgba(244,210,139,.4);
  border-radius: 5px;
  background: rgba(30,0,8,.45);
  color: white;
  padding: 16px;
  font: inherit;
  outline: none;
}

.wish-form input::placeholder { color: rgba(255,255,255,.5); }

.wish-form button {
  background: var(--gold);
  color: #45000e;
  font-weight: 800;
}

.wish-list {
  max-width: 750px;
  margin: 25px auto 0;
  display: grid;
  gap: 10px;
}

.wish-item {
  padding: 15px 18px;
  border: 1px solid rgba(244,210,139,.2);
  background: rgba(255,255,255,.06);
  border-radius: 6px;
  color: var(--cream);
  font-size: 13px;
}

footer {
  text-align: center;
  padding: 65px 20px 30px;
  background: #260009;
}

.footer-star { color: var(--gold); font-size: 30px; }
footer h2 { margin: 15px 0; font-size: 28px; }
footer p { color: rgba(255,244,223,.7); font-size: 13px; margin-bottom: 35px; }
footer small { color: rgba(255,244,223,.4); font-size: 10px; }

.toast {
  position: fixed;
  bottom: 25px;
  left: 50%;
  transform: translate(-50%, 20px);
  opacity: 0;
  z-index: 50;
  background: var(--gold);
  color: #39000d;
  padding: 13px 20px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 700;
  transition: .3s;
  pointer-events: none;
}

.toast.show { opacity: 1; transform: translate(-50%, 0); }

@media (max-width: 850px) {
  .hero { grid-template-columns: 1fr; padding-top: 120px; }
  .hero-copy { text-align: center; margin: auto; }
  .hero-copy > p { margin: auto; }
  .hero-scene { min-height: 460px; }
  #heroTreeCanvas { height: 480px; }
  .hero-countdown { display: flex; flex-direction: column; align-items: center; }
  .santa-section { grid-template-columns: 1fr; gap: 35px; }
  .santa-copy { text-align: center; }
  .santa-copy p { margin: auto; }
}

@media (max-width: 600px) {
  .header { height: 65px; }
  .menu-button { display: block; }
  .header nav {
    display: none;
    position: absolute;
    top: 65px;
    left: 0;
    width: 100%;
    padding: 20px;
    background: #520012;
    flex-direction: column;
    gap: 20px;
  }
  .header nav.open { display: flex; }
  .hero { padding-left: 5%; padding-right: 5%; }
  .hero h1 { letter-spacing: -1px; }
  .countdown { gap: 5px; }
  .countdown div { min-width: 62px; padding: 10px 4px; }
  .countdown strong { font-size: 20px; }
  .santa-section, .magic-section, .wishes-section { padding: 65px 5%; }
  .tree-card { padding: 9px; }
  .tree-stage { height: 430px; }
  .wish-form { flex-direction: column; }
  .wish-form button { padding: 15px; }
}/* =================================
   FULL SCREEN YOUTUBE BACKGROUND
================================= */

body {
  background: transparent !important;
}

.video-background {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: -3;
  background: #700016;
}

#youtubePlayer,
#youtubePlayer iframe {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100vw;
  height: 56.25vw;
  min-width: 177.78vh;
  min-height: 100vh;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.video-overlay {
  position: fixed;
  inset: 0;
  z-index: -2;
  pointer-events: none;
  background:
    linear-gradient(
      90deg,
      rgba(65, 0, 15, .78),
      rgba(110, 0, 24, .42),
      rgba(45, 0, 12, .65)
    );
}

.video-controls {
  position: fixed;
  top: 95px;
  left: 22px;
  z-index: 100;
  display: flex;
  gap: 10px;
}

.video-controls button {
  width: 45px;
  height: 45px;
  border: 1px solid rgba(244, 210, 139, .7);
  border-radius: 50%;
  background: rgba(40, 0, 10, .75);
  color: white;
  font-size: 19px;
  cursor: pointer;
  backdrop-filter: blur(10px);
  transition: .25s;
}

.video-controls button:hover {
  background: #f4d28b;
  color: #45000e;
  transform: scale(1.1);
}

@media (max-width: 600px) {
  .video-controls {
    top: 78px;
    left: 12px;
  }

  .video-controls button {
    width: 40px;
    height: 40px;
  }
}
