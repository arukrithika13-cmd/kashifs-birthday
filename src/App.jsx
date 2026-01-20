import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useRef, useState } from "react";
import "./App.css";
import CelebrationPage from "./components/CelebrationPage";
import Countdown from "./components/Countdown";
import Effects from "./components/Effects";
import Gallery from "./components/Gallery";
import Hearts from "./components/Hearts";
import MessageCard from "./components/MessageCard";
import MusicPlayer from "./components/MusicPlayer";

gsap.registerPlugin(ScrollToPlugin);

/* =========================
   🔑 DEV MODE SWITCH
   =========================
   true  → unlocked for YOU (testing)
   false → locked until 21st Jan midnight
*/
const DEV_MODE = true;

function App() {
  const [currentPage, setCurrentPage] = useState(1);

  const [birthdayReached, setBirthdayReached] = useState(false);


  /*const [birthdayReached, setBirthdayReached] = useState(() => {
    const saved = localStorage.getItem("birthdayReached");
    return saved === "true";
  });
  */
  const [showEffects, setShowEffects] = useState(false);

  const page1Ref = useRef(null);
  const page2Ref = useRef(null);
  const page3Ref = useRef(null);
  const page4Ref = useRef(null);
  const musicPlayerRef = useRef(null);

  // 🔓 Final unlock state
  const isUnlocked = DEV_MODE || birthdayReached;

  // 🔐 Safe navigation (prevents early access)
  const safeGoToPage = (pageNumber) => {
    if (!isUnlocked && pageNumber !== 1) return;
    goToPage(pageNumber);
  };

  const goToPage = (pageNumber) => {
    const refs = { 1: page1Ref, 2: page2Ref, 3: page3Ref, 4: page4Ref };
    const currentPageRef = refs[currentPage];
    const nextPageRef = refs[pageNumber];

    const isForward = pageNumber > currentPage;

    gsap.to(currentPageRef.current, {
      x: isForward ? "-100%" : "100%",
      opacity: 0,
      duration: 0.6,
      ease: "power2.inOut",
    });

    gsap.set(nextPageRef.current, {
      x: isForward ? "100%" : "-100%",
      opacity: 0,
      visibility: "visible",
    });

    gsap.to(nextPageRef.current, {
      x: "0%",
      opacity: 1,
      duration: 0.6,
      ease: "power2.inOut",
      delay: 0.2,
      onComplete: () => {
        setCurrentPage(pageNumber);
        gsap.set(currentPageRef.current, { x: "0%", visibility: "hidden" });
        gsap.to(window, { duration: 0.3, scrollTo: { y: 0 } });
      },
    });
  };

  const handleBirthdayReached = () => {
    setBirthdayReached(true);
    localStorage.setItem("birthdayReached", "true");
    setShowEffects(true);
    setTimeout(() => setShowEffects(false), 10000);
  };

  return (
    <div className="app">
      <MusicPlayer ref={musicPlayerRef} />
      <Hearts />

      {/* PAGE 1: COUNTDOWN */}
      <div
        ref={page1Ref}
        className={`page ${currentPage === 1 ? "active" : ""}`}
        style={{ visibility: currentPage === 1 ? "visible" : "hidden" }}
      >
        <section className="hero">
          <h1 id="heroTitle">
            {isUnlocked ? (
              <>
                Happy Birthday <span className="highlight">Kashif</span> 🎂
              </>
            ) : (
              <>
                Counting down to{" "}
                <span className="highlight">Kashif's</span> special day 🎂
              </>
            )}
          </h1>

          <p>
            I made this little surprise just for you, because you mean more to me
            than words can ever say 💗
          </p>
        </section>

        <Countdown
          onBirthdayReached={handleBirthdayReached}
          birthdayReached={birthdayReached}
        />

        <section className="teaser">
          <h2>
            {isUnlocked
              ? "💖 I made something special just for you 💖"
              : "✨ A special celebration awaits you at midnight... ✨"}
          </h2>
          <p className="teaser-hint">
            because today is all about celebrating ✨YOU✨ hehe
          </p>
        </section>

        {birthdayReached && (
  <button
    className="celebrate-btn"
    onClick={() => goToPage(2)}
  >
    🎀 open your surprise
  </button>
)}

      </div>

      {/* PAGE 2 */}
      <div
        ref={page2Ref}
        className={`page ${currentPage === 2 ? "active" : ""}`}
        style={{ visibility: currentPage === 2 ? "visible" : "hidden" }}
      >
        <CelebrationPage
          onComplete={() => safeGoToPage(3)}
          musicPlayerRef={musicPlayerRef}
        />
      </div>

      {/* PAGE 3 */}
      <div
        ref={page3Ref}
        className={`page ${currentPage === 3 ? "active" : ""}`}
        style={{ visibility: currentPage === 3 ? "visible" : "hidden" }}
      >
        <button className="back-btn" onClick={() => safeGoToPage(2)}>
          ← Back
        </button>
        <MessageCard isActive={currentPage === 3} />
        <button className="page-nav-btn" onClick={() => safeGoToPage(4)}>
          📸 View Our Memories
        </button>
      </div>

      {/* PAGE 4 */}
      <div
        ref={page4Ref}
        className={`page ${currentPage === 4 ? "active" : ""}`}
        style={{ visibility: currentPage === 4 ? "visible" : "hidden" }}
      >
        <button className="back-btn" onClick={() => safeGoToPage(3)}>
          ← Back
        </button>
        <Gallery isActive={currentPage === 4} />
        <section className="final">
          <h2 className="final-message">💖 Forever Yours — Krithika 💖</h2>
          <p className="final-subtitle">
            Happy Birthday, my love. I’m always by your side ✨
          </p>
        </section>
      </div>

      {showEffects && <Effects />}
    </div>
  );
}

export default App;
