import React, { useState, useRef, useEffect } from 'react';
import {
    Box,
    TextField,
    InputAdornment,
    Paper,
    Popper,
    ClickAwayListener,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Typography,
    Chip,
    Fade,
    Divider,
    IconButton
} from '@mui/material';
import {
    Search as SearchIcon,
    Psychology as AIIcon,
    Analytics as AnalyticsIcon,
    Dashboard as DashboardIcon,
    DataObject as DataIcon,
    AutoAwesome as SparkleIcon,
    TrendingUp as TrendingIcon,
    FilterAlt as FilterIcon,
    Functions as FunctionIcon,
    Lightbulb as IdeaIcon,
    RocketLaunch as RocketIcon
} from '@mui/icons-material';

const OmniSearchBar = ({ onCommandSelect, onOpenCommandPalette }) => {
    const [query, setQuery] = useState('');
    const [open, setOpen] = useState(false);
    const [suggestions, setSuggestions] = useState([]);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const inputRef = useRef(null);
    const anchorRef = useRef(null);

    // Enhanced command suggestions with categories
    const commands = [
        // Quick Actions
        { 
            category: 'Quick Actions',
            title: 'Create Dashboard', 
            description: 'Build a new analytics dashboard',
            icon: <DashboardIcon />,
            action: 'dashboard',
            keywords: ['dashboard', 'create', 'new', 'build']
        },
        { 
            category: 'Quick Actions',
            title: 'Import Data', 
            description: 'Upload or connect data source',
            icon: <DataIcon />,
            action: 'import',
            keywords: ['import', 'data', 'upload', 'connect', 'source']
        },
        { 
            category: 'Quick Actions',
            title: 'Advanced Mode', 
            description: 'Switch to professional IDE layout',
            icon: <RocketIcon />,
            action: 'advanced',
            keywords: ['advanced', 'ide', 'professional', 'mode']
        },

        // AI Commands
        { 
            category: 'AI Intelligence',
            title: 'Analyze Trends', 
            description: 'AI-powered trend analysis',
            icon: <TrendingIcon />,
            action: 'analyze-trends',
            keywords: ['analyze', 'trends', 'ai', 'intelligence', 'pattern']
        },
        { 
            category: 'AI Intelligence',
            title: 'Find Anomalies', 
            description: 'Detect data anomalies automatically',
            icon: <SparkleIcon />,
            action: 'anomalies',
            keywords: ['anomalies', 'detect', 'outliers', 'unusual', 'ai']
        },
        { 
            category: 'AI Intelligence',
            title: 'Smart Recommendations', 
            description: 'Get AI suggestions for your data',
            icon: <IdeaIcon />,
            action: 'recommendations',
            keywords: ['recommendations', 'suggestions', 'ai', 'smart', 'insights']
        },

        // Data Operations
        { 
            category: 'Data Operations',
            title: 'Filter Data', 
            description: 'Apply filters to current dataset',
            icon: <FilterIcon />,
            action: 'filter',
            keywords: ['filter', 'where', 'condition', 'subset']
        },
        { 
            category: 'Data Operations',
            title: 'Aggregate Data', 
            description: 'Sum, count, average calculations',
            icon: <FunctionIcon />,
            action: 'aggregate',
            keywords: ['aggregate', 'sum', 'count', 'average', 'group', 'calculate']
        },
        { 
            category: 'Data Operations',
            title: 'Join Tables', 
            description: 'Combine multiple data sources',
            icon: <DataIcon />,
            action: 'join',
            keywords: ['join', 'merge', 'combine', 'tables', 'relate']
        },

        // Visualizations
        { 
            category: 'Visualizations',
            title: 'Bar Chart', 
            description: 'Create bar chart visualization',
            icon: <AnalyticsIcon />,
            action: 'chart-bar',
            keywords: ['bar', 'chart', 'column', 'histogram']
        },
        { 
            category: 'Visualizations',
            title: 'Line Chart', 
            description: 'Show trends over time',
            icon: <TrendingIcon />,
            action: 'chart-line',
            keywords: ['line', 'chart', 'trend', 'time', 'series']
        },
        { 
            category: 'Visualizations',
            title: 'Scatter Plot', 
            description: 'Find correlations between variables',
            icon: <AnalyticsIcon />,
            action: 'chart-scatter',
            keywords: ['scatter', 'plot', 'correlation', 'relationship']
        }
    ];

    // Smart search function
    const searchCommands = (searchQuery) => {
        if (!searchQuery.trim()) return [];

        const query = searchQuery.toLowerCase();
        const scored = commands.map(cmd => {
            let score = 0;
            
            // Exact title match gets highest score
            if (cmd.title.toLowerCase().includes(query)) {
                score += 100;
            }
            
            // Keyword matches
            const keywordMatches = cmd.keywords.filter(keyword => 
                keyword.includes(query) || query.includes(keyword)
            ).length;
            score += keywordMatches * 50;
            
            // Description matches
            if (cmd.description.toLowerCase().includes(query)) {
                score += 25;
            }
            
            // Category matches
            if (cmd.category.toLowerCase().includes(query)) {
                score += 10;
            }

            return { ...cmd, score };
        })
        .filter(cmd => cmd.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 8); // Show top 8 results

        return scored;
    };

    useEffect(() => {
        if (query.length > 0) {
            const results = searchCommands(query);
            setSuggestions(results);
            setOpen(results.length > 0);
            setHighlightedIndex(-1);
        } else {
            setSuggestions([]);
            setOpen(false);
        }
    }, [query]);

    const handleKeyDown = (event) => {
        if (!open) return;

        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                setHighlightedIndex(prev => 
                    prev < suggestions.length - 1 ? prev + 1 : 0
                );
                break;
            case 'ArrowUp':
                event.preventDefault();
                setHighlightedIndex(prev => 
                    prev > 0 ? prev - 1 : suggestions.length - 1
                );
                break;
            case 'Enter':
                event.preventDefault();
                if (highlightedIndex >= 0 && highlightedIndex < suggestions.length) {
                    handleSelectSuggestion(suggestions[highlightedIndex]);
                } else if (query.trim()) {
                    // Open command palette with the query
                    onOpenCommandPalette(query);
                    setQuery('');
                    setOpen(false);
                }
                break;
            case 'Escape':
                setOpen(false);
                setHighlightedIndex(-1);
                inputRef.current?.blur();
                break;
            case '/':
                // Global shortcut to focus search
                if (event.ctrlKey || event.metaKey) {
                    event.preventDefault();
                    inputRef.current?.focus();
                }
                break;
            default:
                break;
        }
    };

    const handleSelectSuggestion = (suggestion) => {
        onCommandSelect(suggestion);
        setQuery('');
        setOpen(false);
        setHighlightedIndex(-1);
        inputRef.current?.blur();
    };

    const handleInputFocus = () => {
        if (query.length > 0) {
            const results = searchCommands(query);
            setSuggestions(results);
            setOpen(results.length > 0);
        }
    };

    const handleClickAway = () => {
        setOpen(false);
        setHighlightedIndex(-1);
    };

    const groupedSuggestions = suggestions.reduce((acc, suggestion) => {
        const category = suggestion.category;
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(suggestion);
        return acc;
    }, {});

    return (
        <ClickAwayListener onClickAway={handleClickAway}>
            <Box sx={{ position: 'relative', width: '100%', maxWidth: 600 }}>
                <TextField
                    ref={inputRef}
                    fullWidth
                    variant="outlined"
                    placeholder="Search anything... (⌘/Ctrl + / to focus)"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={handleInputFocus}
                    onKeyDown={handleKeyDown}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon sx={{ color: 'text.secondary', fontSize: '1.3rem' }} />
                            </InputAdornment>
                        ),
                        endAdornment: query && (
                            <InputAdornment position="end">
                                <IconButton
                                    size="small"
                                    onClick={() => {
                                        onOpenCommandPalette(query);
                                        setQuery('');
                                        setOpen(false);
                                    }}
                                    sx={{ color: 'primary.main' }}
                                >
                                    <AIIcon />
                                </IconButton>
                            </InputAdornment>
                        )
                    }}
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            fontSize: '1.1rem',
                            borderRadius: 3,
                            backgroundColor: (theme) =>
                                theme.palette.mode === 'light'
                                    ? 'rgba(255, 255, 255, 0.8)'
                                    : 'rgba(255, 255, 255, 0.05)',
                            backdropFilter: 'blur(12px)',
                            transition: 'all 0.2s ease-in-out',
                            '& fieldset': {
                                borderColor: 'divider',
                                borderWidth: 1,
                            },
                            '&:hover fieldset': {
                                borderColor: 'primary.main',
                                borderWidth: 2,
                            },
                            '&.Mui-focused fieldset': {
                                borderColor: 'primary.main',
                                borderWidth: 2,
                                boxShadow: '0 0 0 3px rgba(25, 118, 210, 0.1)',
                            }
                        }
                    }}
                />

                <Popper
                    open={open}
                    anchorEl={anchorRef.current || inputRef.current}
                    placement="bottom-start"
                    style={{ zIndex: 9999, width: inputRef.current?.offsetWidth }}
                    transition
                >
                    {({ TransitionProps }) => (
                        <Fade {...TransitionProps} timeout={200}>
                            <Paper
                                sx={{
                                    mt: 1,
                                    maxHeight: 400,
                                    overflow: 'auto',
                                    borderRadius: 3,
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    backdropFilter: 'blur(20px)',
                                    backgroundColor: (theme) =>
                                        theme.palette.mode === 'light'
                                            ? 'rgba(255, 255, 255, 0.95)'
                                            : 'rgba(30, 30, 30, 0.95)',
                                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                                }}
                            >
                                {Object.entries(groupedSuggestions).map(([category, items], categoryIndex) => (
                                    <Box key={category}>
                                        {categoryIndex > 0 && <Divider />}
                                        <Typography
                                            variant="overline"
                                            sx={{
                                                px: 2,
                                                py: 1,
                                                display: 'block',
                                                fontWeight: 600,
                                                fontSize: '0.8rem',
                                                color: 'primary.main',
                                                textTransform: 'uppercase',
                                                letterSpacing: 1
                                            }}
                                        >
                                            {category}
                                        </Typography>
                                        <List dense sx={{ py: 0 }}>
                                            {items.map((suggestion, index) => {
                                                const globalIndex = suggestions.indexOf(suggestion);
                                                const isHighlighted = globalIndex === highlightedIndex;
                                                return (
                                                    <ListItem
                                                        key={`${category}-${index}`}
                                                        button
                                                        onClick={() => handleSelectSuggestion(suggestion)}
                                                        selected={isHighlighted}
                                                        sx={{
                                                            borderRadius: 2,
                                                            mx: 1,
                                                            mb: 0.5,
                                                            transition: 'all 0.1s',
                                                            '&:hover': {
                                                                backgroundColor: 'action.hover',
                                                                transform: 'translateX(4px)',
                                                            },
                                                            '&.Mui-selected': {
                                                                backgroundColor: 'primary.main',
                                                                color: 'primary.contrastText',
                                                                '& .MuiListItemIcon-root': {
                                                                    color: 'inherit',
                                                                },
                                                            }
                                                        }}
                                                    >
                                                        <ListItemIcon sx={{ minWidth: 36 }}>
                                                            {suggestion.icon}
                                                        </ListItemIcon>
                                                        <ListItemText
                                                            primary={suggestion.title}
                                                            secondary={suggestion.description}
                                                            primaryTypographyProps={{ 
                                                                fontSize: '1rem', 
                                                                fontWeight: 500 
                                                            }}
                                                            secondaryTypographyProps={{ 
                                                                fontSize: '0.9rem',
                                                                color: isHighlighted ? 'inherit' : 'text.secondary'
                                                            }}
                                                        />
                                                        {suggestion.score && suggestion.score >= 100 && (
                                                            <Chip
                                                                label="Best Match"
                                                                size="small"
                                                                color="primary"
                                                                sx={{ 
                                                                    height: 20, 
                                                                    fontSize: '0.7rem',
                                                                    opacity: isHighlighted ? 0.8 : 1
                                                                }}
                                                            />
                                                        )}
                                                    </ListItem>
                                                );
                                            })}
                                        </List>
                                    </Box>
                                ))}
                                
                                {query && (
                                    <>
                                        <Divider />
                                        <ListItem
                                            button
                                            onClick={() => {
                                                onOpenCommandPalette(query);
                                                setQuery('');
                                                setOpen(false);
                                            }}
                                            sx={{
                                                borderRadius: 2,
                                                mx: 1,
                                                my: 1,
                                                backgroundColor: 'action.hover',
                                                '&:hover': {
                                                    backgroundColor: 'primary.main',
                                                    color: 'primary.contrastText',
                                                }
                                            }}
                                        >
                                            <ListItemIcon>
                                                <AIIcon />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary={`Ask C-ACAI: "${query}"`}
                                                secondary="Open AI Command Palette"
                                                primaryTypographyProps={{ fontSize: '1rem', fontWeight: 500 }}
                                                secondaryTypographyProps={{ fontSize: '0.9rem' }}
                                            />
                                        </ListItem>
                                    </>
                                )}
                            </Paper>
                        </Fade>
                    )}
                </Popper>
            </Box>
        </ClickAwayListener>
    );
};

export default OmniSearchBar;
