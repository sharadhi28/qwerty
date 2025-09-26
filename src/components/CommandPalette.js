import React, { useState, useEffect, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  TextField,
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemText,
  Avatar,
  Chip,
  LinearProgress,
  Paper,
  Button,
  keyframes
} from '@mui/material';
import {
  Search as SearchIcon,
  AutoAwesome as AIIcon,
  Send as SendIcon
} from '@mui/icons-material';
import AILogo from './AILogo';

const CACAICommandPalette = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [conversation, setConversation] = useState([]);
  
  const inputRef = useRef(null);

  // Mock AI personality responses
  const aiPersonality = {
    greeting: "👋 Hello! I'm C-ACAI, your conversational analytics brain. How can I help you explore your data today?",
    suggestions: [
      "Show me sales trends for Q4",
      "Create a customer segmentation analysis", 
      "Find anomalies in shipment data",
      "Generate a performance dashboard",
      "Analyze product performance metrics"
    ]
  };

  // Elegant AI presence animation
  const aiPresence = keyframes`
    0%, 100% {
      transform: scale(1);
      opacity: 0.9;
    }
    50% {
      transform: scale(1.05);
      opacity: 1;
    }
  `;

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
      // Add welcome message when first opened
      if (conversation.length === 0) {
        setConversation([{
          role: 'ai',
          content: aiPersonality.greeting,
          timestamp: Date.now()
        }]);
      }
    }
  }, [open, aiPersonality.greeting]);

  const handleSend = async () => {
    if (!query.trim()) return;
    
    const userMessage = { role: 'user', content: query, timestamp: Date.now() };
    setConversation(prev => [...prev, userMessage]);
    
    setIsThinking(true);
    setQuery('');
    
    // Simulate AI processing
    setTimeout(() => {
      const aiResponse = generateAIResponse(query);
      setConversation(prev => [...prev, {
        role: 'ai',
        content: aiResponse,
        timestamp: Date.now()
      }]);
      setIsThinking(false);
    }, 1500);
  };

  const generateAIResponse = (userQuery) => {
    // Enhanced AI response generation with data visualization
    const responses = [
      {
        text: "I've analyzed your shipment data and found some interesting patterns. Here's what stands out:",
        metrics: [
          { label: 'On-Time Delivery', value: '87.3%', change: '+2.1%' },
          { label: 'Avg Transit Time', value: '3.2 days', change: '-0.4 days' },
          { label: 'Cost per Shipment', value: '$42.18', change: '-$1.20' }
        ]
      },
      {
        text: "Based on the analytics, I recommend focusing on these optimization opportunities:",
        suggestions: [
          "Route consolidation could save 15% on logistics costs",
          "Peak time adjustments might improve delivery windows", 
          "Carrier performance analysis suggests 3 underperforming partners"
        ]
      }
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          backgroundColor: 'background.default',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 24px 48px rgba(0,0,0,0.15)',
          maxHeight: '80vh'
        }
      }}
    >
      <DialogContent sx={{ p: 0 }}>
        <Box sx={{
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          minHeight: '500px',
          display: 'flex',
          flexDirection: 'column'
        }}>
          
          {/* Modal Header */}
          <Box sx={{ 
            p: 3, 
            borderBottom: (theme) => `1px solid ${
              theme.palette.mode === 'light' 
                ? theme.palette.grey[200] 
                : theme.palette.grey[700]
            }`
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <AILogo size={32} />
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 600,
                  color: 'text.primary'
                }}
              >
                C-ACAI Command Center
              </Typography>
            </Box>

            {/* Search Input */}
            <TextField
              ref={inputRef}
              fullWidth
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about your data..."
              variant="outlined"
              InputProps={{
                startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                endAdornment: (
                  <Button 
                    variant="contained" 
                    size="small"
                    onClick={handleSend}
                    disabled={!query.trim() || isThinking}
                    sx={{ 
                      minWidth: 'auto',
                      borderRadius: 2,
                      background: 'linear-gradient(45deg, #2196F3, #21CBF3)',
                      '&:hover': {
                        background: 'linear-gradient(45deg, #1976D2, #0288D1)',
                      }
                    }}
                  >
                    <SendIcon fontSize="small" />
                  </Button>
                ),
                sx: {
                  backgroundColor: 'background.paper',
                  borderRadius: 3,
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'transparent'
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'primary.main'
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'primary.main',
                    borderWidth: 2
                  }
                }
              }}
            />
          </Box>

          {/* Conversation Area */}
          <Box sx={{ flex: 1, p: 3, overflow: 'auto', maxHeight: '400px' }}>
            {conversation.map((message, index) => (
              <Box key={index} sx={{ mb: 3 }}>
                {message.role === 'ai' ? (
                  <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                    <Avatar 
                      sx={{ 
                        width: 32, 
                        height: 32,
                        background: 'linear-gradient(45deg, #2196F3, #21CBF3)',
                        animation: `${aiPresence} 2s ease-in-out infinite`
                      }}
                    >
                      <AIIcon fontSize="small" />
                    </Avatar>
                    <Paper 
                      elevation={0}
                      sx={{ 
                        p: 2, 
                        maxWidth: '80%',
                        backgroundColor: 'background.paper',
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'divider'
                      }}
                    >
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {typeof message.content === 'string' ? message.content : message.content.text}
                      </Typography>
                      
                      {message.content.metrics && (
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
                          {message.content.metrics.map((metric, i) => (
                            <Chip 
                              key={i}
                              label={`${metric.label}: ${metric.value} (${metric.change})`}
                              size="small"
                              color={metric.change.startsWith('+') ? 'success' : 'primary'}
                              variant="outlined"
                            />
                          ))}
                        </Box>
                      )}
                      
                      {message.content.suggestions && (
                        <List dense sx={{ mt: 1 }}>
                          {message.content.suggestions.map((suggestion, i) => (
                            <ListItemButton key={i} sx={{ borderRadius: 2 }}>
                              <ListItemText 
                                primary={suggestion}
                                primaryTypographyProps={{ variant: 'body2' }}
                              />
                            </ListItemButton>
                          ))}
                        </List>
                      )}
                    </Paper>
                  </Box>
                ) : (
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                    <Paper 
                      elevation={0}
                      sx={{ 
                        p: 2, 
                        maxWidth: '70%',
                        background: 'linear-gradient(45deg, #2196F3, #21CBF3)',
                        color: 'white',
                        borderRadius: 3
                      }}
                    >
                      <Typography variant="body2">
                        {message.content}
                      </Typography>
                    </Paper>
                  </Box>
                )}
              </Box>
            ))}
            
            {isThinking && (
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <Avatar 
                  sx={{ 
                    width: 32, 
                    height: 32,
                    background: 'linear-gradient(45deg, #2196F3, #21CBF3)'
                  }}
                >
                  <AIIcon fontSize="small" />
                </Avatar>
                <Paper 
                  elevation={0}
                  sx={{ 
                    p: 2, 
                    backgroundColor: 'background.paper',
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    Analyzing your data...
                  </Typography>
                  <LinearProgress 
                    sx={{ 
                      borderRadius: 1,
                      height: 4,
                      background: `linear-gradient(90deg, 
                        transparent, 
                        rgba(33, 150, 243, 0.3), 
                        transparent
                      )`
                    }} 
                  />
                </Paper>
              </Box>
            )}
          </Box>

          {/* Quick Suggestions */}
          {conversation.length <= 1 && (
            <Box sx={{ p: 3, pt: 0 }}>
              <Typography variant="subtitle2" sx={{ mb: 2, color: 'text.secondary' }}>
                Try these suggestions:
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {aiPersonality.suggestions.slice(0, 3).map((suggestion, index) => (
                  <Chip 
                    key={index}
                    label={suggestion}
                    onClick={() => setQuery(suggestion)}
                    variant="outlined"
                    size="small"
                    sx={{ 
                      borderRadius: 6,
                      '&:hover': {
                        backgroundColor: 'primary.main',
                        color: 'white',
                        borderColor: 'primary.main'
                      }
                    }}
                  />
                ))}
              </Box>
            </Box>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default CACAICommandPalette;
