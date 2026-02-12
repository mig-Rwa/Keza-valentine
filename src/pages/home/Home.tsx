import React from 'react'
import './Home.css'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

interface nameProps {
  name: String;
  setName: React.Dispatch<React.SetStateAction<String>>;
}

const reasons = [
  { emoji: "🌙", title: "Our Late Night Calls", desc: "The way we talk for hours until one of us falls asleep. Those nights are my favorite." },
  { emoji: "🌅", title: "Every Morning", desc: "Waking up to your voice makes the distance feel like nothing at all." },
  { emoji: "📱", title: "Always Connected", desc: "No matter the miles between us, we never miss a day. You're my constant." },
  { emoji: "💭", title: "Missing You", desc: "The way missing you makes every moment together - even through a screen - feel precious." },
  { emoji: "⏰", title: "Hours Feel Like Minutes", desc: "How we can talk for hours and it still never feels like enough time." },
  { emoji: "💖", title: "Worth The Wait", desc: "Every second apart just reminds me how much I want forever with you." },
];

export const Home: React.FC<nameProps> = ( {name, setName} ) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/happy');
  }

  useEffect(() => {
    globalThis.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);

  name = String(name).charAt(0).toUpperCase() + String(name).slice(1);
    
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <div className='archive-container'>

        {/* Main Title Section */}
        <section className='title-section'>
          <p className='discreet-message'>We both know I'll keep calling you mon coeur regardless</p>
          <h1 className='main-title'>
            Reasons I <span className='love-text'>Love</span> You
          </h1>
          <p className='subtitle'>
            A few of the infinite reasons why my world is brighter with you in it, {name}.
          </p>
        </section>

        {/* Reasons Grid */}
        <section className='reasons-grid'>
          {reasons.map((reason, index) => (
            <motion.div 
              key={index}
              className='reason-card'
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
            >
              <div className='emoji-circle'>
                <span className='card-emoji'>{reason.emoji}</span>
              </div>
              <h3 className='card-title'>{reason.title}</h3>
              <p className='card-desc'>{reason.desc}</p>
            </motion.div>
          ))}
        </section>

        {/* Date & Location Section */}
        <section className='info-section'>
          <div className='info-item'>
            <span className='info-label'>OUR DATE</span>
            <span className='info-value'>February 14, 2026</span>
          </div>
          <div className='info-item'>
            <span className='info-label'>LOCATION</span>
            <span className='info-value'>Deep in My Heart</span>
          </div>
        </section>

        {/* Final Question Section */}
        <section className='final-section'>
          <div className='big-heart'>💖</div>
          <p className='moment-text'>EVERY MOMENT LED TO THIS...</p>
          <h2 className='final-question'>
            Be My Valentine <span className='forever-text'>Forever?</span>
          </h2>
          <motion.button 
            className='yes-button'
            onClick={handleClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Yes, Always 💕
          </motion.button>
        </section>
      </div>
    </motion.div>
  )
}
