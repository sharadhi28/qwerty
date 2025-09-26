import React from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import AILogo from './AILogo';

const AILoadingScreen = ({ message = 'Initializing AI Systems...' }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 72px)',
        gap: 3,
        background: (theme) =>
          theme.palette.mode === 'light'
            ? 'linear-gradient(135deg, rgba(25,118,210,0.02) 0%, rgba(156,39,176,0.02) 100%)'
            : 'linear-gradient(135deg, rgba(144,202,249,0.02) 0%, rgba(206,147,216,0.02) 100%)',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: (theme) =>
            theme.palette.mode === 'light'
              ? 'radial-gradient(circle, rgba(25,118,210,0.1) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(144,202,249,0.1) 0%, transparent 70%)',
          animation: 'pulse 3s ease-in-out infinite',
          zIndex: 1,
        },
      }}
    >
      <Box sx={{ position: 'relative', zIndex: 2 }}>
        <AILogo size={80} animated={true} />
      </Box>
      
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, position: 'relative', zIndex: 2 }}>
        <CircularProgress 
          size={20} 
          thickness={4}
          sx={{ 
            color: 'primary.main',
            '& .MuiCircularProgress-circle': {
              strokeLinecap: 'round',
            }
          }}
        />
        <Typography 
          variant="h6" 
          color="text.secondary"
          sx={{
            fontWeight: 500,
            letterSpacing: '0.5px',
            background: (theme) =>
              theme.palette.mode === 'light'
                ? 'linear-gradient(135deg, #1976d2 0%, #9c27b0 100%)'
                : 'linear-gradient(135deg, #90caf9 0%, #ce93d8 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {message}
        </Typography>
      </Box>
      
      <Box sx={{ 
        position: 'relative', 
        zIndex: 2,
        display: 'flex',
        gap: 1,
        mt: 2
      }}>
        {[0, 1, 2].map((index) => (
          <Box
            key={index}
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: 'primary.main',
              opacity: 0.6,
              animation: `bounce 1.4s ease-in-out infinite both`,
              animationDelay: `${index * 0.16}s`,
              '@keyframes bounce': {
                '0%, 80%, 100%': {
                  transform: 'scale(0)',
                  opacity: 0.3,
                },
                '40%': {
                  transform: 'scale(1)',
                  opacity: 1,
                },
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default AILoadingScreen;
