/* eslint-disable */
import React from 'react';
import './Happy.css';
import { motion } from 'framer-motion';

export const Three: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, ease: "easeInOut" }}
    >
      <div className="forever-container">
        <motion.div 
          className="forever-content"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
        >
          <h1 className="forever-text">
            <span className="forever-italic">You are my forever.</span>
            <motion.span 
              className="forever-heart"
              animate={{ 
                scale: [1, 1.2, 1],
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              💖
            </motion.span>
          </h1>
        </motion.div>
        
        {/* Floating particles */}
        <div className="particles">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              initial={{ 
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
                y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 50,
                opacity: 0.6
              }}
              animate={{ 
                y: -50,
                opacity: 0
              }}
              transition={{ 
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "linear"
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};
