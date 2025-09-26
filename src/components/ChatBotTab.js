import React, { useState, useRef, useEffect } from 'react';
import {
    Box,
    Typography,
    TextField,
    IconButton,
    Paper,
    List,
    ListItem,
    Avatar,
    Card,
    CardContent,
    CircularProgress,
    Grid
} from '@mui/material';
import {
    Send as SendIcon,
    SmartToy as BotIcon,
    Person as PersonIcon,
    Clear as ClearIcon,
    BarChart as ChartIcon
} from '@mui/icons-material';

const ChatBotTab = ({ datasets, selectedDataset, gwData }) => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            type: 'bot',
            text: 'Hello! I\'m your GraphicWalker AI Assistant. I can help you create visualizations, analyze your data, and answer questions about your dashboards.\n\nI can generate charts based on your data. Try asking me to:\n• "Create a bar chart showing sales by category"\n• "Show me a line chart of trends over time"\n• "Generate a pie chart of the top 5 items"\n\nWhat would you like to visualize?',
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [generatedCharts, setGeneratedCharts] = useState([]);
    const messagesEndRef = useRef(null);
    const textFieldRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if (textFieldRef.current) {
            textFieldRef.current.focus();
        }
    }, []);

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

        // Simulate AI response and chart generation
        setTimeout(() => {
            const response = generateBotResponse(userMessage.text);
            const botResponse = {
                id: Date.now() + 1,
                type: 'bot',
                text: response.text,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botResponse]);
            
            if (response.chart) {
                setGeneratedCharts(prev => [...prev, response.chart]);
            }
            
            setIsLoading(false);
        }, 1500 + Math.random() * 2000);
    };

    const generateBotResponse = (userInput) => {
        const input = userInput.toLowerCase();
        
        if (input.includes('bar chart') || input.includes('bar graph')) {
            return {
                text: 'Great! I\'ve generated a bar chart for you. This visualization shows categorical data using rectangular bars with heights proportional to the values they represent. You can see it in the visualization panel on the right.',
                chart: {
                    id: Date.now(),
                    type: 'bar',
                    title: 'Bar Chart Analysis',
                    description: 'Generated based on your request for bar chart visualization',
                    config: { type: 'bar', encoding: 'categorical' }
                }
            };
        }
        
        if (input.includes('line chart') || input.includes('line graph') || input.includes('trend')) {
            return {
                text: 'I\'ve created a line chart to show trends over time. Line charts are perfect for displaying continuous data and identifying patterns, trends, and changes over time periods. Check the visualization panel!',
                chart: {
                    id: Date.now(),
                    type: 'line',
                    title: 'Trend Analysis - Line Chart',
                    description: 'Time series visualization showing data trends',
                    config: { type: 'line', encoding: 'temporal' }
                }
            };
        }
        
        if (input.includes('pie chart') || input.includes('pie graph')) {
            return {
                text: 'Perfect! I\'ve generated a pie chart showing the proportional representation of your data. Pie charts are excellent for displaying parts of a whole, making it easy to see the relative sizes of different categories.',
                chart: {
                    id: Date.now(),
                    type: 'pie',
                    title: 'Distribution Analysis - Pie Chart',
                    description: 'Proportional breakdown of data categories',
                    config: { type: 'arc', encoding: 'nominal' }
                }
            };
        }
        
        if (input.includes('scatter plot') || input.includes('scatter')) {
            return {
                text: 'I\'ve created a scatter plot to show the relationship between two variables. Scatter plots are great for identifying correlations, outliers, and patterns in your data relationships.',
                chart: {
                    id: Date.now(),
                    type: 'scatter',
                    title: 'Correlation Analysis - Scatter Plot',
                    description: 'Shows relationships between two variables',
                    config: { type: 'point', encoding: 'quantitative' }
                }
            };
        }
        
        if (input.includes('histogram') || input.includes('distribution')) {
            return {
                text: 'I\'ve generated a histogram to show the distribution of your data. Histograms are perfect for understanding the frequency distribution and identifying the shape of your data.',
                chart: {
                    id: Date.now(),
                    type: 'histogram',
                    title: 'Data Distribution - Histogram',
                    description: 'Frequency distribution of numerical data',
                    config: { type: 'rect', encoding: 'quantitative' }
                }
            };
        }
        
        if (input.includes('chart') || input.includes('visualization') || input.includes('visualize')) {
            return {
                text: 'I can help you create various types of charts! Here are some options:\n\n• Bar Charts - Compare categorical data\n• Line Charts - Show trends over time\n• Pie Charts - Display proportions\n• Scatter Plots - Show correlations\n• Histograms - Data distributions\n\nJust tell me what type of chart you\'d like and I\'ll generate it for you!',
                chart: null
            };
        }
        
        if (input.includes('data') || input.includes('dataset')) {
            const datasetInfo = selectedDataset ? `Currently working with: "${selectedDataset}"` : 'No dataset selected yet';
            return {
                text: `${datasetInfo}\n\nI can help you understand and visualize your data. You can:\n• Upload Excel files\n• Connect to stored procedures\n• Create interactive charts\n• Build comprehensive dashboards\n\nWhat would you like to explore in your data?`,
                chart: null
            };
        }
        
        if (input.includes('dashboard')) {
            return {
                text: 'Dashboards combine multiple visualizations to tell a complete data story. I can help you:\n\n• Design effective dashboard layouts\n• Choose the right chart types\n• Create KPI widgets\n• Organize multiple views\n\nWould you like me to suggest some charts for your dashboard?',
                chart: null
            };
        }
        
        if (input.includes('help') || input.includes('how')) {
            return {
                text: 'I\'m here to help you create amazing data visualizations! I can:\n\n🎯 Generate charts on demand\n📊 Analyze your datasets  \n💡 Suggest best practices\n🎨 Help with dashboard design\n📈 Explain visualization types\n\nJust describe what you want to see or ask me to create a specific type of chart!',
                chart: null
            };
        }
        
        if (input.includes('hello') || input.includes('hi')) {
            return {
                text: 'Hello! Ready to create some amazing visualizations? I can generate charts instantly based on your requests. Try asking me to create a specific type of chart, and I\'ll make it appear in the visualization panel!',
                chart: null
            };
        }
        
        return {
            text: 'That\'s interesting! While I\'m learning more about your specific request, I can help you create various types of charts and visualizations. Try asking me to:\n\n• "Create a bar chart"\n• "Show me a line graph"\n• "Generate a pie chart"\n\nWhat type of visualization would you like to see?',
            chart: null
        };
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
                text: 'Chat cleared! Ready to create some new visualizations? Just tell me what type of chart you\'d like to see!',
                timestamp: new Date()
            }
        ]);
        setGeneratedCharts([]);
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const ChartPlaceholder = ({ chart }) => (
        <Card sx={{ mb: 2, border: '2px dashed', borderColor: 'primary.main', bgcolor: 'primary.light', opacity: 0.1 }}>
            <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <ChartIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" color="primary.main" gutterBottom>
                    {chart.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {chart.description}
                </Typography>
                <Typography variant="caption" display="block" sx={{ mt: 1, fontStyle: 'italic' }}>
                    Chart Type: {chart.type.toUpperCase()}
                </Typography>
            </CardContent>
        </Card>
    );

    return (
        <Box sx={{ height: 'calc(100vh - 200px)' }}>
            <Grid container spacing={2} sx={{ height: '100%' }}>
                {/* Visualization Panel - 70% */}
                <Grid item xs={8.4}>
                    <Paper 
                        elevation={2}
                        sx={{ 
                            height: '100%', 
                            p: 3,
                            display: 'flex',
                            flexDirection: 'column'
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                            <Typography variant="h6" fontWeight={600}>
                                AI Generated Visualizations
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {generatedCharts.length} chart{generatedCharts.length !== 1 ? 's' : ''} generated
                            </Typography>
                        </Box>
                        
                        <Box sx={{ flex: 1, overflow: 'auto' }}>
                            {generatedCharts.length === 0 ? (
                                <Box sx={{ 
                                    display: 'flex', 
                                    flexDirection: 'column', 
                                    alignItems: 'center', 
                                    justifyContent: 'center',
                                    height: '100%',
                                    color: 'text.secondary'
                                }}>
                                    <ChartIcon sx={{ fontSize: 80, mb: 2, opacity: 0.3 }} />
                                    <Typography variant="h6" gutterBottom>
                                        No charts generated yet
                                    </Typography>
                                    <Typography variant="body2" textAlign="center">
                                        Ask the AI assistant to create charts and they'll appear here!<br />
                                        Try: "Create a bar chart" or "Show me a pie chart"
                                    </Typography>
                                </Box>
                            ) : (
                                generatedCharts.map((chart) => (
                                    <ChartPlaceholder key={chart.id} chart={chart} />
                                ))
                            )}
                        </Box>
                    </Paper>
                </Grid>

                {/* Chat Panel - 30% */}
                <Grid item xs={3.6}>
                    <Paper 
                        elevation={2}
                        sx={{ 
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column'
                        }}
                    >
                        {/* Chat Header */}
                        <Box sx={{ 
                            p: 2, 
                            borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                                    <BotIcon fontSize="small" />
                                </Avatar>
                                <Box>
                                    <Typography variant="subtitle2" fontWeight={600}>
                                        AI Assistant
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        Ready to create charts
                                    </Typography>
                                </Box>
                            </Box>
                            <IconButton size="small" onClick={handleClearChat} title="Clear chat">
                                <ClearIcon fontSize="small" />
                            </IconButton>
                        </Box>

                        {/* Messages */}
                        <Box sx={{ 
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
                        }}>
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
                                                maxWidth: '85%',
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
                                            <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>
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
                                        <Avatar sx={{ width: 28, height: 28, bgcolor: 'primary.main' }}>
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
                                                Creating...
                                            </Typography>
                                        </Paper>
                                    </ListItem>
                                )}
                            </List>
                            <div ref={messagesEndRef} />
                        </Box>

                        {/* Input */}
                        <Box sx={{ 
                            p: 2, 
                            borderTop: (theme) => `1px solid ${theme.palette.divider}`
                        }}>
                            <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-end' }}>
                                <TextField
                                    ref={textFieldRef}
                                    fullWidth
                                    multiline
                                    maxRows={3}
                                    variant="outlined"
                                    placeholder="Ask me to create a chart..."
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
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default ChatBotTab;
