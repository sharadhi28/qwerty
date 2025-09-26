import React from 'react';
import { Box, keyframes } from '@mui/material';

const AILogo = ({ size = 72, className = '', animated = true }) => {
  const pulseAnimation = keyframes`
    0% {
      transform: scale(1) rotate(0deg);
      opacity: 0.9;
    }
    50% {
      transform: scale(1.08) rotate(2deg);
      opacity: 1;
    }
    100% {
      transform: scale(1) rotate(0deg);
      opacity: 0.9;
    }
  `;

  const shimmerAnimation = keyframes`
    0% {
      transform: translateX(-100%);
      opacity: 0;
    }
    50% {
      opacity: 1;
    }
    100% {
      transform: translateX(100%);
      opacity: 0;
    }
  `;

  const orbitalAnimation = keyframes`
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  `;

  return (
    <Box
      className={className}
      sx={{
        width: size,
        height: size,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        animation: animated ? `${pulseAnimation} 4s ease-in-out infinite` : 'none',
        cursor: 'pointer',
        filter: 'drop-shadow(0 4px 16px rgba(25, 118, 210, 0.3))',
      }}
    >
      {/* Outer Orbital Ring */}
      <Box
        sx={{
          position: 'absolute',
          width: '95%',
          height: '95%',
          borderRadius: '50%',
          border: '3px solid',
          borderColor: 'transparent',
          background: (theme) =>
            theme.palette.mode === 'light'
              ? 'conic-gradient(from 0deg, #1976d2, #9c27b0, #ff9800, #4caf50, #1976d2)'
              : 'conic-gradient(from 0deg, #90caf9, #ce93d8, #ffb74d, #81c784, #90caf9)',
          animation: animated ? `${orbitalAnimation} 8s linear infinite` : 'none',
          opacity: 0.6,
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: '3px',
            borderRadius: '50%',
            background: (theme) =>
              theme.palette.mode === 'light' ? '#fff' : '#1a1a1a',
          }
        }}
      />
      
      {/* Creative Studio Icon */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        style={{ position: 'relative', zIndex: 3 }}
      >
        {/* Background Circle */}
        <circle
          cx="40"
          cy="40"
          r="32"
          fill="url(#studioGradient)"
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.9"
        />
        
        {/* Creative Elements - Brush/Design Tools */}
        <g transform="translate(40,40)">
          {/* Central Diamond */}
          <path
            d="M -8,-8 L 0,-16 L 8,-8 L 16,0 L 8,8 L 0,16 L -8,8 L -16,0 Z"
            fill="url(#diamondGradient)"
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="1.5"
          />
          
          {/* Creative Sparks */}
          <g opacity="0.8">
            <path d="M -20,-12 L -18,-10 L -20,-8 L -22,-10 Z" fill="#ff9800" />
            <path d="M 20,-12 L 22,-10 L 20,-8 L 18,-10 Z" fill="#4caf50" />
            <path d="M -20,12 L -18,10 L -20,8 L -22,10 Z" fill="#9c27b0" />
            <path d="M 20,12 L 22,10 L 20,8 L 18,10 Z" fill="#f44336" />
          </g>
          
          {/* Design Tools */}
          <g opacity="0.9">
            {/* Brush */}
            <path
              d="M -24,-20 L -20,-24 L -18,-22 L -22,-18 Z"
              fill="#ff9800"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="1"
            />
            
            {/* Pen */}
            <path
              d="M 18,-24 L 24,-20 L 22,-18 L 20,-22 Z"
              fill="#4caf50"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="1"
            />
            
            {/* Ruler */}
            <path
              d="M -24,18 L -18,24 L -20,26 L -26,20 Z"
              fill="#9c27b0"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="1"
            />
            
            {/* Color Palette */}
            <circle cx="24" cy="20" r="4" fill="#f44336" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
          </g>
        </g>
        
        {/* Animated Shimmer Effect */}
        {animated && (
          <rect
            x="0"
            y="0"
            width="10"
            height="80"
            fill="url(#shimmerGradient)"
            opacity="0.6"
            style={{
              animation: `${shimmerAnimation} 3s ease-in-out infinite`,
            }}
          />
        )}
        
        {/* Gradient Definitions */}
        <defs>
          <linearGradient id="studioGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1976d2" stopOpacity="0.8" />
            <stop offset="25%" stopColor="#9c27b0" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#ff9800" stopOpacity="0.8" />
            <stop offset="75%" stopColor="#4caf50" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#1976d2" stopOpacity="0.8" />
          </linearGradient>
          
          <radialGradient id="diamondGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
            <stop offset="100%" stopColor="rgba(25,118,210,0.6)" />
          </radialGradient>
          
          <linearGradient id="shimmerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.8)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Creative Glow Effect */}
      <Box
        sx={{
          position: 'absolute',
          width: '70%',
          height: '70%',
          borderRadius: '50%',
          background: (theme) =>
            theme.palette.mode === 'light'
              ? 'radial-gradient(circle, rgba(25,118,210,0.15) 0%, rgba(156,39,176,0.1) 30%, rgba(255,152,0,0.05) 60%, transparent 100%)'
              : 'radial-gradient(circle, rgba(144,202,249,0.2) 0%, rgba(206,147,216,0.15) 30%, rgba(255,183,77,0.1) 60%, transparent 100%)',
          animation: animated ? `${pulseAnimation} 6s ease-in-out infinite` : 'none',
          zIndex: 1,
        }}
      />
    </Box>
  );
};

export default AILogo;
