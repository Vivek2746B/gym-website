import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/home.css';

function Home() {
  const navigate = useNavigate();

  /* navigation helpers */
  const goToUserDetails = () => navigate('/user-details');
  const goToArena       = () => navigate('/arena');
  const readTestimonials = () => console.log('TODO: navigate to full testimonials');

  /* hero heading words (two lines) */
  const line1 = ['Strength', 'is', 'Earned.'];
  const line2 = ['Weakness', 'is', 'a', 'Choice.'];

  const baseBtn = 'cta-button';

  return (
    <div className="home-container">
      {/* ╔════════ HERO ════════╗ */}
      <section className="hero-section">
        <video
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
          poster="https://t3.ftcdn.net/jpg/06/74/96/46/360_F_674964630_8sbi0HVwMwGPLPSg3w2CRq0kPKFUO5LR.jpg"
        >
          <source src="/assets/hero-gym.mp4" type="video/mp4" />
        </video>

        <div className="hero-content">
          <h1 className="hero-heading">
            {line1.map((word, i) => (
              <span key={word + i} style={{ animationDelay: `${i * 0.15}s` }}>
                {word}&nbsp;
              </span>
            ))}
            <br />
            {line2.map((word, i) => (
              <span
                key={word + i}
                style={{ animationDelay: `${(line1.length + i) * 0.15}s` }}
              >
                {word}&nbsp;
              </span>
            ))}
          </h1>

          <p>
            HUNGER isn’t a gym—it’s your battlefield. <br />Step up or step
            aside.
          </p>

          <div className="hero-buttons">
            <button
              className={`${baseBtn} primary-hero-button`}
              onClick={goToUserDetails}
            >
              🔥 Unleash My Dominance
            </button>

            <button
              className={`${baseBtn} secondary-hero-button`}
              onClick={goToArena}
            >
              🛡️ Enter The Arena
            </button>
          </div>
        </div>
      </section>

      {/* ╔════════ BLOCK #1 ════════╗ */}
      <section className="content-block image-left">
        <div className="content-image-wrapper">
          <img
            src="https://images.pexels.com/photos/32422963/pexels-photo-32422963/free-photo-of-athlete-kneeling-in-gym-with-dramatic-lighting.jpeg?auto=compress&cs=tinysrgb&w=600"
            alt="Athlete kneeling in dramatic gym lighting"
            className="content-image"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/400x300/2a2a2a/ffffff?text=Image+Error';
            }}
          />
        </div>

        <div className="content-text-wrapper">
          <h2>The Ego’s Ascent</h2>
          <p>
            At HUNGER, we forge an iron will. Every drop of sweat buys supremacy.
            You don’t train here—you ascend.
          </p>
        </div>
      </section>

      {/* ╔════════ BLOCK #2 ════════╗ */}
      <section className="content-block image-right">
        <div className="content-text-wrapper">
          <h2>Unleash the Beast Within</h2>
          <p>
            Every lift rewrites your legacy. Confront limits, crush them. Today’s
            max is tomorrow’s warm‑up.
          </p>
        </div>

        <div className="content-image-wrapper">
          <img
            src="https://images.pexels.com/photos/2780762/pexels-photo-2780762.jpeg?auto=compress&cs=tinysrgb&w=600"
            alt="Heavy deadlift in action"
            className="content-image"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/400x300/2a2a2a/ffffff?text=Image+Error';
            }}
          />
        </div>
      </section>

      {/* ╔════════ BLOCK #3 ════════╗ */}
      <section className="content-block image-left">
        <div className="content-image-wrapper">
          <img
            src="https://images.pexels.com/photos/4761779/pexels-photo-4761779.jpeg?auto=compress&cs=tinysrgb&w=600"
            alt="Training partners pushing limits"
            className="content-image"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/400x300/2a2a2a/ffffff?text=Image+Error';
            }}
          />
        </div>

        <div className="content-text-wrapper">
          <h2>Dominate Together</h2>
          <p>
            Greatness is contagious. Surround yourself with lions and amplify
            your roar.
          </p>
        </div>
      </section>

      {/* ╔════════ TESTIMONIALS ════════╗ */}
      <section className="testimonials-section">
        <h2>Voices of the Ruthless</h2>

        <div className="remarks-grid">

          {/* reviewer 1 */}
          <div className="remark-item">
            <img
              src="https://i.ytimg.com/vi/8CwvhqPDANk/hqdefault.jpg"
              alt="KANGAN – fitness influencer"
              className="testimonial-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/300x200?text=Reviewer+1';
              }}
            />
            <span className="remark-icon">⭐</span>
            <p className="remark-text">
              “HUNGER isn’t just a gym; it’s a movement. Chennai needed this!”
            </p>
            <p className="remark-author">‑ KANGAN, Fitness Influencer</p>
          </div>

          {/* reviewer 2 */}
          <div className="remark-item">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRsu7bFLMl8Ym2W_7Zlpz--BUMcR04J51Crw&s"
              alt="PRIYA – competitive powerlifter"
              className="testimonial-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/300x200?text=Reviewer+2';
              }}
            />
            <span className="remark-icon">🏆</span>
            <p className="remark-text">
              “World‑class facilities and elite coaching. This is where champions train.”
            </p>
            <p className="remark-author">‑ PRIYA, Powerlifter</p>
          </div>

          {/* reviewer 3 */}
          <div className="remark-item">
            <img
              src="https://yt3.googleusercontent.com/BZxOQsE6o22vTDnIr3ewVRxgozLCV-XjrWqb6D_2CUnFJeVBbCUJpw-vrceh2wkPQK82F_I_5g=s900-c-k-c0x00ffffff-no-rj"
              alt="PREM – lifestyle blogger"
              className="testimonial-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/300x200?text=Reviewer+3';
              }}
            />
            <span className="remark-icon">💪</span>
            <p className="remark-text">
              “The energy here rewired my mindset. You don’t just train—you transform.”
            </p>
            <p className="remark-author">‑ PREM, Wellness Blogger</p>
          </div>
        </div>

        <button
          className={`${baseBtn} secondary-button`}
          onClick={readTestimonials}
        >
          More Warrior Stories →
        </button>
      </section>
    </div>
  );
}

export default Home;
