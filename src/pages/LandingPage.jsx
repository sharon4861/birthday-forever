import React, { useEffect, useRef } from 'react';
import CountdownTimer from '../components/CountdownTimer';
import FloatingParticles from '../components/FloatingParticles';
import AudioPlayer from '../components/AudioPlayer';
import { Heart, Calendar, Coffee, Gift } from 'lucide-react';

const LandingPage = () => {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-visible');
        }
      });
    }, observerOptions);

    const sections = sectionsRef.current;
    sections.forEach(section => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach(section => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  const addToRefs = (el) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  return (
    <div className="landing-page">
      <FloatingParticles />
      <AudioPlayer />

      {/* Hero Section */}
      <section className="hero-section" ref={addToRefs}>
        <div className="hero-content">
          <div className="hero-icon">
            <Heart className="heart-icon" size={48} />
          </div>
          <h1 className="hero-title">From 27 April to Forever.</h1>
          <p className="hero-subtitle">Our story didn't just begin. It aligned.</p>
          <div className="hero-decoration"></div>
        </div>
      </section>

      {/* Section 1: Birthday Countdown */}
      <section className="content-section countdown-section" ref={addToRefs}>
        <div className="section-container">
          <Calendar className="section-icon" size={40} />
          <h2 className="section-title">Counting Down to You</h2>
          <CountdownTimer 
            targetDate="2026-02-16T00:00:00" 
            title=""
          />
        </div>
      </section>

      {/* Section 2: The Day Our Stars Aligned */}
      <section className="content-section story-section" ref={addToRefs}>
        <div className="section-container">
          <div className="story-content">
            <h2 className="section-title">The Day Our Stars Aligned</h2>
            <div className="story-text">
              <p>We met on Bumble on 27 April.</p>
              <p>And on that exact same day, we met in real life at Wellness Medical.</p>
              <p className="highlight-text">It felt like fate had already decided for us.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The Vapulent Spray Moment */}
      <section className="content-section story-section alternate" ref={addToRefs}>
        <div className="section-container">
          <div className="story-content">
            <h2 className="section-title">The Vapulent Spray Moment</h2>
            <div className="story-text">
              <p>You came to Wellness Medical just to get a vapulent spray.</p>
              <p>But really, you just wanted to see me.</p>
              <p className="highlight-text">And that was the moment I knew… I mattered to you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: The Shawarma Memory */}
      <section className="content-section story-section" ref={addToRefs}>
        <div className="section-container">
          <Coffee className="section-icon" size={40} />
          <div className="story-content">
            <h2 className="section-title">The Shawarma Memory</h2>
            <div className="story-text">
              <p>After that, you brought shawarmas for me and my friends.</p>
              <p>Such a small gesture.</p>
              <p className="highlight-text">But it meant everything.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: The Proposal */}
      <section className="content-section story-section proposal-section" ref={addToRefs}>
        <div className="section-container">
          <Gift className="section-icon" size={40} />
          <div className="story-content">
            <h2 className="section-title">The Day I Said Yes</h2>
            <div className="story-text">
              <p>On 4 May 2025,</p>
              <p>with a flower and a chocolate,</p>
              <p>you asked me to be yours.</p>
              <p className="highlight-text">Since that day, we've been inseparable.</p>
              <p>We fight.</p>
              <p>We argue.</p>
              <p className="highlight-text">But we always choose each other.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: About You */}
      <section className="content-section about-section" ref={addToRefs}>
        <div className="section-container">
          <div className="story-content">
            <h2 className="section-title">About You</h2>
            <div className="story-text about-text">
              <p>You are calm.</p>
              <p>You are gentle.</p>
              <p>You are loving.</p>
              <p>You love BGMI.</p>
              <p>You love One Piece.</p>
              <p className="highlight-text">And somehow, you love me the most.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Final Birthday Message */}
      <section className="content-section birthday-message-section" ref={addToRefs}>
        <div className="section-container">
          <Heart className="section-icon pulse-animation" size={40} />
          <div className="story-content">
            <h2 className="section-title">Happy Birthday, My Love</h2>
            <div className="story-text">
              <p>You are my safe place.</p>
              <p>My chaos and my calm.</p>
              <p>My favourite person.</p>
              <p className="highlight-text">This birthday is just another chapter before our forever.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Final Surprise - Anniversary Countdown */}
      <section className="content-section final-section" ref={addToRefs}>
        <div className="section-container">
          <div className="story-content">
            <h2 className="section-title">And Our Story Continues…</h2>
            <CountdownTimer 
              targetDate="2026-04-27T00:00:00" 
              title=""
            />
            <p className="final-text">Next stop — one year of us.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
