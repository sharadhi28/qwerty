import React, { useState, useRef, useEffect } from 'react';
import {
    Drawer,
    Box,
    Typography,
    TextField,
    IconButton,
    Paper,
    List,
    ListItem,
    ListItemText,
    Avatar,
    Divider,
    Button,
    CircularProgress
} from '@mui/material';
import {
    Close as CloseIcon,
    Send as SendIcon,
    SmartToy as BotIcon,
    Person as PersonIcon,
    Clear as ClearIcon
} from '@mui/icons-material';

const ChatBot = ({ open, onClose }) => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            type: 'bot',
            text: 'Hello! I\'m your GraphicWalker Assistant. I can help you with data visualization, dashboard creation, and analytics questions. What would you like to know?',
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const textFieldRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if (open && textFieldRef.current) {
            // Focus the input field when the chatbot opens
            setTimeout(() => {
                textFieldRef.current?.focus();
            }, 100);
        }
    }, [open]);

    const handleSendMessage = async () => {
        if (!inputValue.trim() || isLoading) return;

        const userMessage = {
            id: Date.now(),
            type: 'user',
            text: inputValue.trim(),
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);

        // Simulate AI response (replace with actual API call)
        setTimeout(() => {
            const botResponse = {
                id: Date.now() + 1,
                type: 'bot',
                text: generateBotResponse(userMessage.text),
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botResponse]);
            setIsLoading(false);
        }, 1000 + Math.random() * 2000);
    };

    const generateBotResponse = (userInput) => {
        const input = userInput.toLowerCase();
        
        if (input.includes('chart') || input.includes('visualization')) {
            return 'I can help you create various types of charts! GraphicWalker supports bar charts, line charts, scatter plots, pie charts, and more. Would you like me to guide you through creating a specific type of visualization?';
        }
        
        if (input.includes('dashboard')) {
            return 'Dashboards in GraphicWalker allow you to combine multiple charts and KPIs in one view. You can create a dashboard by designing charts in the Design tab, then saving them. Would you like tips on dashboard best practices?';
        }
        
        if (input.includes('data') || input.includes('dataset')) {
            return 'You can work with data from Excel files or database stored procedures. Upload an Excel file or connect to a stored procedure in your dataset dropdown. What type of data are you working with?';
        }
        
        if (input.includes('help') || input.includes('how')) {
            return 'I\'m here to help! You can ask me about:\n• Creating charts and visualizations\n• Building dashboards\n• Working with datasets\n• Analytics and KPIs\n• GraphicWalker features\n\nWhat specific topic would you like help with?';
        }
        
        if (input.includes('hello') || input.includes('hi')) {
            return 'Hello! Great to see you using GraphicWalker. How can I assist you with your data visualization needs today?';
        }
        
        return 'That\'s an interesting question! While I\'m learning more about your specific needs, I can help you with chart creation, dashboard building, data management, and analytics. Could you tell me more about what you\'re trying to accomplish?';
    };

    const handleKeyPress = (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            handleSendMessage();
        }
    };

    const handleClearChat = () => {
        setMessages([
            {
                id: 1,
                type: 'bot',
                text: 'Chat cleared! How can I help you today?',
                timestamp: new Date()
            }
        ]);
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            variant="persistent"
            sx={{
                '& .MuiDrawer-paper': {
                    width: 400,
                    boxSizing: 'border-box',
                    borderLeft: (theme) => `1px solid ${theme.palette.divider}`,
                    background: (theme) => theme.palette.background.default,
                }
            }}
        >
            <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
                {/* Header */}
                <Paper
                    elevation={0}
                    sx={{
                        p: 2,
                        borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
                        background: (theme) => theme.palette.background.paper,
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar
                                sx={{
                                    width: 32,
                                    height: 32,
                                    bgcolor: 'primary.main'
                                }}
                            >
                                <BotIcon fontSize="small" />
                            </Avatar>
                            <Box>
                                <Typography variant="subtitle1" fontWeight={600}>
                                    GraphicWalker Assistant
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Online
                                </Typography>
                            </Box>
                        </Box>
                        <Box>
                            <IconButton size="small" onClick={handleClearChat} title="Clear chat">
                                <ClearIcon fontSize="small" />
                            </IconButton>
                            <IconButton size="small" onClick={onClose} title="Close chat">
                                <CloseIcon fontSize="small" />
                            </IconButton>
                        </Box>
                    </Box>
                </Paper>

                {/* Messages */}
                <Box
                    sx={{
                        flex: 1,
                        overflow: 'auto',
                        p: 1,
                        '&::-webkit-scrollbar': {
                            width: 6,
                        },
                        '&::-webkit-scrollbar-thumb': {
                            backgroundColor: (theme) => theme.palette.divider,
                            borderRadius: 3,
                        }
                    }}
                >
                    <List sx={{ p: 0 }}>
                        {messages.map((message) => (
                            <ListItem
                                key={message.id}
                                sx={{
                                    display: 'flex',
                                    flexDirection: message.type === 'user' ? 'row-reverse' : 'row',
                                    alignItems: 'flex-start',
                                    gap: 1,
                                    mb: 1.5,
                                    px: 1
                                }}
                            >
                                <Avatar
                                    sx={{
                                        width: 28,
                                        height: 28,
                                        bgcolor: message.type === 'user' ? 'secondary.main' : 'primary.main',
                                        mt: 0.5
                                    }}
                                >
                                    {message.type === 'user' ? (
                                        <PersonIcon fontSize="small" />
                                    ) : (
                                        <BotIcon fontSize="small" />
                                    )}
                                </Avatar>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 1.5,
                                        maxWidth: '75%',
                                        bgcolor: message.type === 'user' 
                                            ? 'primary.main' 
                                            : 'background.paper',
                                        color: message.type === 'user' 
                                            ? 'primary.contrastText' 
                                            : 'text.primary',
                                        border: (theme) => message.type === 'bot' 
                                            ? `1px solid ${theme.palette.divider}` 
                                            : 'none',
                                        borderRadius: 2,
                                        whiteSpace: 'pre-wrap'
                                    }}
                                >
                                    <Typography variant="body2">
                                        {message.text}
                                    </Typography>
                                    <Typography 
                                        variant="caption" 
                                        sx={{ 
                                            display: 'block', 
                                            mt: 0.5, 
                                            opacity: 0.7,
                                            textAlign: message.type === 'user' ? 'right' : 'left'
                                        }}
                                    >
                                        {formatTime(message.timestamp)}
                                    </Typography>
                                </Paper>
                            </ListItem>
                        ))}
                        {isLoading && (
                            <ListItem sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1 }}>
                                <Avatar
                                    sx={{
                                        width: 28,
                                        height: 28,
                                        bgcolor: 'primary.main'
                                    }}
                                >
                                    <BotIcon fontSize="small" />
                                </Avatar>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 1.5,
                                        border: (theme) => `1px solid ${theme.palette.divider}`,
                                        borderRadius: 2,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1
                                    }}
                                >
                                    <CircularProgress size={16} />
                                    <Typography variant="body2" color="text.secondary">
                                        Thinking...
                                    </Typography>
                                </Paper>
                            </ListItem>
                        )}
                    </List>
                    <div ref={messagesEndRef} />
                </Box>

                {/* Input */}
                <Paper
                    elevation={0}
                    sx={{
                        p: 2,
                        borderTop: (theme) => `1px solid ${theme.palette.divider}`,
                        background: (theme) => theme.palette.background.paper,
                    }}
                >
                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-end' }}>
                        <TextField
                            ref={textFieldRef}
                            fullWidth
                            multiline
                            maxRows={4}
                            variant="outlined"
                            placeholder="Ask me about charts, dashboards, or analytics..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            disabled={isLoading}
                            size="small"
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                }
                            }}
                        />
                        <IconButton
                            onClick={handleSendMessage}
                            disabled={!inputValue.trim() || isLoading}
                            color="primary"
                            sx={{
                                bgcolor: 'primary.main',
                                color: 'primary.contrastText',
                                '&:hover': {
                                    bgcolor: 'primary.dark',
                                },
                                '&:disabled': {
                                    bgcolor: 'action.disabled',
                                }
                            }}
                        >
                            <SendIcon fontSize="small" />
                        </IconButton>
                    </Box>
                </Paper>
            </Box>
        </Drawer>
    );
};

export default ChatBot;
