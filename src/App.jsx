import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Heart, Sparkles, Play, Pause, Volume2, VolumeX, ChevronDown, Stars, Camera, Music2, Smile, HandHeart, Flower2, House, Infinity, Sun } from 'lucide-react';

const photos = [
  { src: '/media/photo-1.jpg', label: 'The beginning' },
  { src: '/media/photo-2.jpg', label: 'My favourite smile' },
  { src: '/media/photo-3.jpg', label: 'Our little world' },
  { src: '/media/photo-4.jpg', label: 'Always you' },
];
const fade = { hidden:{opacity:0,y:28}, show:{opacity:1,y:0,transition:{duration:.8,ease:[.22,1,.36,1]}} };

function Section({ children, id, className='' }) {
  return <motion.section id={id} className={className} variants={fade} initial="hidden" whileInView="show" viewport={{once:true, amount:.18}}>{children}</motion.section>;
}
function App() {
  const [playing,setPlaying] = useState(false);
  const [muted,setMuted] = useState(false);
  const [needsAudioUnlock,setNeedsAudioUnlock] = useState(false);
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress,[0,1],['0%','100%']);
  const [opened,setOpened] = useState(false);
  const audioRef = useRef(null);
  const audioUnlockRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.72;
    audio.muted = false;

    // First try audible autoplay. If the browser blocks it, start muted
    // autoplay and unlock sound on the visitor's first interaction.
    audio.play()
      .then(() => setPlaying(true))
      .catch(async () => {
        audio.muted = true;
        setMuted(true);
        try {
          await audio.play();
          setPlaying(true);
          setNeedsAudioUnlock(true);
        } catch {
          setPlaying(false);
          setNeedsAudioUnlock(true);
        }
      });

    const unlockAudio = async () => {
      if (audioUnlockRef.current) return;
      audioUnlockRef.current = true;
      try {
        audio.muted = false;
        setMuted(false);
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
      setNeedsAudioUnlock(false);
      window.removeEventListener('pointerdown', unlockAudio, true);
      window.removeEventListener('keydown', unlockAudio, true);
    };

    window.addEventListener('pointerdown', unlockAudio, true);
    window.addEventListener('keydown', unlockAudio, true);

    return () => {
      window.removeEventListener('pointerdown', unlockAudio, true);
      window.removeEventListener('keydown', unlockAudio, true);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      audio.muted = false;
      setMuted(false);
      await audio.play();
      setPlaying(true);
      setNeedsAudioUnlock(false);
    } catch {
      setPlaying(false);
      setNeedsAudioUnlock(true);
    }
  };
  return <div className="site-shell">
    <motion.div className="progress" style={{width}} />
    <motion.button
      className="music-float"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1 }}
      onClick={toggleMusic}
      aria-label={playing ? 'Pause background music' : 'Play background music'}
      title={playing ? 'Pause our song' : 'Play our song'}
    >
      <span className="music-float-icon">{playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}</span>
      <span>{playing ? 'Pause song' : 'Play song'}</span>
      <Heart size={13} fill="currentColor" />
    </motion.button>
    <nav className="nav"><a className="brand" href="#top"><span className="brand-mark"><Heart size={14} fill="currentColor"/></span> <span className="brand-names">Sonam <i>&</i> Shivam</span></a><span className="nav-note">A little love story · 10.12.2025 — forever</span><a href="#letter" className="nav-link">A letter for you <Heart size={13}/></a></nav>
    <main id="top">
      <section className="hero">
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <div className="hero-content">
          <motion.div initial={{opacity:0, y:18}} animate={{opacity:1,y:0}} transition={{delay:.2}} className="eyebrow"><Sparkles size={13}/> OUR FIRST ANNIVERSARY <Sparkles size={13}/></motion.div>
          <motion.h1 initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:1,delay:.35}}>One year of us.<br/><em>A lifetime</em> to go.</motion.h1>
          <motion.p className="hero-copy" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}}>To my favourite person, my safest place,<br/>and the most beautiful part of every day.</motion.p>
          <motion.a href="#story" className="discover" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.1}}>Explore our little universe <ChevronDown size={16}/></motion.a>
        </div>
        <motion.div className="hero-photo" initial={{opacity:0,scale:.92,rotate:3}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1.1,delay:.4}}>
          <img src="/media/hero-couple.jpg" alt="A favourite photo of us" onError={e=>e.currentTarget.style.opacity=0}/>
          <div className="photo-fallback"><Heart size={32}/><span>Our favourite moment</span><small>Add your photo here</small></div>
          <div className="photo-caption">my forever favourite <Heart size={12} fill="currentColor"/></div>
        </motion.div>
        <div className="hero-bottom"><span>SCROLL TO FEEL THE LOVE</span><div className="scroll-line"/></div>
      </section>

      <Section id="story" className="intro section-pad">
        <div className="section-kicker">01 — THE BEST YES</div>
        <h2>Dear <em>Sonam,</em></h2>
        <p className="intro-lead">If I had to choose all over again,<br/>in every lifetime, <em>I'd still choose you.</em></p>
        <p className="muted-copy">One year ago, we started writing a story together. It hasn't been about perfect days. It's been about finding magic in ordinary moments, laughing at silly things, holding on through everything, and making a home in each other's hearts.</p>
        <div className="heart-divider"><span/><Heart size={16} fill="currentColor"/><span/></div>
      </Section>

      <Section className="memories section-pad">
        <div className="section-kicker">02 — LITTLE MOMENTS, BIG LOVE</div>
        <div className="section-heading"><h2>Our memories,<br/><em>my treasures.</em></h2><p>Every picture has a thousand feelings<br/>that words could never fully hold.</p></div>
        <div className="photo-grid">{photos.map((p,i)=><motion.figure className={`memory-card card-${i+1}`} key={p.src} whileHover={{y:-8,rotate:i%2?1:-1}} transition={{type:'spring',stiffness:180}}><div className="memory-img"><img src={p.src} alt={p.label} onError={e=>e.currentTarget.style.opacity=0}/><div className="img-placeholder"><Camera size={20}/><span>Add memory {i+1}</span></div></div><figcaption><span>0{i+1}</span>{p.label}</figcaption></motion.figure>)}</div>
      </Section>

      <motion.section
        className="wedding-video-section"
        id="wedding-film"
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="wedding-video-orb wedding-video-orb-one" />
        <div className="wedding-video-orb wedding-video-orb-two" />
        <div className="wedding-video-heading">
          <span className="wedding-film-eyebrow"><span /> OUR MOST BEAUTIFUL DAY <span /></span>
          <h2>The Day We Became <em>Forever</em></h2>
          <p>Every second, a memory. Every memory, a lifetime of love.</p>
        </div>

        <motion.div
          className="wedding-video-frame"
          initial={{ opacity: 0, scale: 0.94, y: 22 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.12 }}
        >
          <div className="wedding-video-frame-glow" />
          <video
            className="wedding-portrait-video"
            controls
            playsInline
            preload="metadata"
            poster="/media/wedding-video-poster.jpg"
          >
            <source src="/media/wedding-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <span className="video-frame-corner corner-tl" />
          <span className="video-frame-corner corner-tr" />
          <span className="video-frame-corner corner-bl" />
          <span className="video-frame-corner corner-br" />
        </motion.div>

        <div className="wedding-video-caption">
          <Heart size={13} fill="currentColor" />
          <span>SHIVAM <i>&</i> SONAM</span>
          <Heart size={13} fill="currentColor" />
        </div>
        <span className="wedding-video-subcaption">10 · 12 · 2025 — THE BEGINNING OF ALWAYS</span>
      </motion.section>

      <Section className="promise-band">
        <div className="promise-inner"><Stars size={20}/><p>“You are my today, my tomorrow,<br/>and every beautiful day in between.”</p><span>— ALWAYS YOURS</span></div>
      </Section>

      <Section className="reasons section-pad">
        <div className="section-kicker">03 — A THOUSAND REASONS</div><h2>Things I love<br/><em>about you.</em></h2>
        <div className="reasons-grid">
          {[
            { text: 'The way your smile changes my whole day.', Icon: Smile },
            { text: 'How you make even silence feel beautiful.', Icon: HandHeart },
            { text: 'Your heart, your kindness, your little ways.', Icon: Flower2 },
            { text: 'The comfort of knowing you are my person.', Icon: House },
            { text: 'The way every place feels like home with you.', Icon: Sun },
            { text: 'Simply because you are you.', Icon: Infinity },
          ].map(({ text, Icon }, i) => (
            <motion.div className="reason" key={i} whileHover={{ y: -7, scale: 1.025 }} transition={{ type: 'spring', stiffness: 190 }}>
              <span className="reason-number">0{i + 1}</span>
              <Icon className="reason-watermark" aria-hidden="true" strokeWidth={1.1} />
              <Heart className="reason-heart" size={15} fill="currentColor" />
              <p>{text}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section className="song-section section-pad">
        <div className="section-kicker">04 — OUR LITTLE ANTHEM</div><div className="song-card">
          <div className="vinyl"><div className="vinyl-center"><Heart fill="currentColor" size={18}/></div></div>
          <div className="song-info"><span className="song-label"><Music2 size={13}/> A SONG FOR SONAM</span><h2>Bas Tum <em>Ho</em></h2><p>Original words, from my heart to yours.</p>
            <div className="lyrics">“Teri hansi se subah meri,<br/>Teri baaton se shaam hai.<br/>Tu paas ho toh lagta hai,<br/>Har dua ka naam hai.<br/><br/>Main raahon ko kya dekhoon,<br/>Jab manzil hi tu hai.<br/>Har janam mein, har safar mein,<br/>Meri mohabbat bas tu hai.”</div>
            <audio ref={audioRef} src="/media/our-song.mp3" loop preload="none" />
            <div className="audio-controls">
              <button onClick={toggleMusic} aria-label={playing ? 'Pause song' : 'Play song'}>
                <span className="play-icon">{playing ? <Pause size={16}/> : <Play size={16} fill="currentColor"/>}</span>
                {playing ? 'Pause song' : 'Play our song'}
              </button>
              <button className="mute" onClick={() => setMuted(!muted)} aria-label="Toggle volume">
                {muted ? <VolumeX size={17}/> : <Volume2 size={17}/>}
              </button>
            </div>
            <small className="audio-hint">
              {needsAudioUnlock ? 'Tap anywhere once to let your browser play the song with sound.' : 'A little melody, playing just for you.'}
            </small>
          </div>
        </div>
      </Section>

      <Section id="letter" className="letter-section section-pad">
        <div className="section-kicker">05 — JUST BETWEEN US</div><h2>A letter, <em>for my Sonam.</em></h2>
        <motion.div className={`letter ${opened?'opened':''}`} onClick={()=>setOpened(!opened)} whileHover={{y:-4}}>
          <div className="letter-top"><Heart size={22}/><span>{opened?'WITH ALL MY LOVE':'OPEN WHEN YOU’RE READY'}</span></div>
          {!opened ? <div className="envelope-prompt"><div className="seal"><Heart fill="currentColor"/></div><p>Tap to open your letter</p></div> :
          <div className="letter-body"><p>My dearest Sonam,</p><p>Happy first anniversary, my love. ❤️</p><p>This one year with you has taught me that love is not just in grand gestures. It is in the little things — your voice, your smile, our silly conversations, and the peace I feel when you're beside me.</p><p>I may not always find the perfect words, but I promise to keep choosing you, respecting you, supporting your dreams, and making you smile. I want to collect a lifetime of sunsets, celebrations, adventures and quiet mornings with you.</p><p>Thank you for being my partner, my best friend, and my home. This is only the first chapter of our forever.</p><p className="signature">Forever yours,<br/><em>Shivam</em> <Heart size={15} fill="currentColor"/></p></div>}
        </motion.div>
      </Section>

      <Section className="finale">
        <div className="finale-glow"/><div className="section-kicker">AND THE STORY CONTINUES…</div><h2>To us, <em>Sonam.</em></h2><p>One year down. Forever to go.</p><div className="big-heart"><Heart fill="currentColor" strokeWidth={0}/></div><span className="forever">I LOVE YOU · TODAY, TOMORROW, ALWAYS</span><div className="footer-date">10 DECEMBER 2026 <span>✦</span> OUR FIRST ANNIVERSARY</div>
      </Section>
    </main>
    <footer><span>Made with every bit of my heart</span><Heart size={12} fill="currentColor"/><span>for Sonam</span></footer>
  </div>;
}
export default App;