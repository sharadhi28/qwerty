import React from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Switch,
    ToggleButtonGroup,
    ToggleButton,
    Tabs,
    Tab,
    Chip,
    IconButton,
    Tooltip
} from '@mui/material';
import {
    Analytics as AnalyticsIcon,
    Brightness4 as DarkIcon,
    Brightness7 as LightIcon,
    RocketLaunch as SimpleIcon,
    Science as AdvancedIcon,
    Dashboard as DashboardIcon,
    Visibility as ViewIcon,
    SmartToy as ChatBotIcon,
    Add as AddIcon,
    CloudUpload as UploadIcon,
    Psychology as IntelligenceIcon
} from '@mui/icons-material';
import AILogo from './AILogo';

const AppHeader = ({ 
    themeMode, 
    toggleTheme, 
    experienceMode, 
    onModeChange,
    activeTab,
    onTabChange,
    onAddDataset,
    onUploadFile,
    datasetCount = 0,
    dashboardCount = 0
}) => {
    const tabsData = [
        {
            value: 'intelligence',
            label: 'Intelligence',
            icon: <IntelligenceIcon fontSize="small" />,
            count: null
        },
        {
            value: 'design',
            label: 'Design',
            icon: <DashboardIcon fontSize="small" />,
            count: null
        },
        {
            value: 'view',
            label: 'View',
            icon: <ViewIcon fontSize="small" />,
            count: dashboardCount
        },
        {
            value: 'analytics',
            label: 'Analytics',
            icon: <AnalyticsIcon fontSize="small" />,
            count: datasetCount
        },
        {
            value: 'chatbot',
            label: 'AI Assistant',
            icon: <ChatBotIcon fontSize="small" />,
            count: null
        }
    ];

    return (
        <AppBar
            position="sticky"
            elevation={0}
            color="transparent"
            sx={{
                backdropFilter: 'blur(12px)',
                backgroundColor: (theme) =>
                    theme.palette.mode === 'light'
                        ? 'rgba(250, 250, 255, 0.95)'
                        : 'rgba(18, 18, 24, 0.95)',
                borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
                zIndex: (theme) => theme.zIndex.drawer + 1
            }}
        >
            <Toolbar sx={{ py: 1, px: 3, minHeight: '72px' }}>
                {/* Logo and Title */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mr: 4 }}>
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 80,
                            height: 80,
                            borderRadius: 3,
                            background: (theme) =>
                                theme.palette.mode === 'light'
                                    ? 'linear-gradient(135deg, rgba(25,118,210,0.08) 0%, rgba(156,39,176,0.12) 100%)'
                                    : 'linear-gradient(135deg, rgba(144,202,249,0.12) 0%, rgba(206,147,216,0.12) 100%)',
                            border: '1px solid',
                            borderColor: (theme) =>
                                theme.palette.mode === 'light' ? 'rgba(25,118,210,0.15)' : 'rgba(144,202,249,0.15)',
                            position: 'relative',
                            overflow: 'hidden',
                            '&::before': {
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                left: '-100%',
                                width: '100%',
                                height: '100%',
                                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                                animation: 'shimmer 3s ease-in-out infinite',
                            },
                            '@keyframes shimmer': {
                                '0%': { left: '-100%' },
                                '100%': { left: '100%' },
                            },
                        }}
                    >
                        <AILogo 
                            size={64} 
                            animated={true}
                            sx={{ 
                                color: 'primary.main',
                                filter: 'drop-shadow(0 2px 8px rgba(25, 118, 210, 0.3))'
                            }}
                        />
                    </Box>
                    <Box>
                        <Typography 
                            variant="h5" 
                            sx={{ 
                                fontWeight: 800, 
                                fontSize: '1.5rem', 
                                lineHeight: 1.2,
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
                            THE CASE STUDIO
                        </Typography>
                        <Typography 
                            variant="caption" 
                            color="text.secondary" 
                            sx={{ 
                                fontSize: '0.8rem',
                                fontWeight: 600,
                                letterSpacing: '1px',
                                textTransform: 'uppercase'
                            }}
                        >
                            Analytics Intelligence Hub
                        </Typography>
                    </Box>
                </Box>

                {/* Main Navigation Tabs */}
                <Box sx={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                    <Tabs
                        value={activeTab}
                        onChange={(e, newValue) => onTabChange(newValue)}
                        sx={{
                            minHeight: 'auto',
                            '& .MuiTab-root': {
                                textTransform: 'none',
                                fontWeight: 600,
                                fontSize: '0.9rem',
                                minHeight: 48,
                                px: 2.5,
                                mx: 0.5,
                                borderRadius: 2,
                                transition: 'all 0.2s ease-in-out',
                                '&:hover': {
                                    backgroundColor: (theme) =>
                                        theme.palette.mode === 'light'
                                            ? 'rgba(25,118,210,0.08)'
                                            : 'rgba(144,202,249,0.08)'
                                },
                                '&.Mui-selected': {
                                    backgroundColor: (theme) =>
                                        theme.palette.mode === 'light'
                                            ? 'rgba(25,118,210,0.12)'
                                            : 'rgba(144,202,249,0.12)',
                                    color: 'primary.main'
                                }
                            },
                            '& .MuiTabs-indicator': {
                                display: 'none'
                            }
                        }}
                    >
                        {tabsData.map((tab) => (
                            <Tab
                                key={tab.value}
                                value={tab.value}
                                label={
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        {tab.icon}
                                        {tab.label}
                                        {tab.count !== null && tab.count > 0 && (
                                            <Chip 
                                                label={tab.count} 
                                                size="small" 
                                                color="primary"
                                                sx={{ 
                                                    height: 20,
                                                    fontSize: '0.75rem',
                                                    fontWeight: 600
                                                }}
                                            />
                                        )}
                                    </Box>
                                }
                            />
                        ))}
                    </Tabs>
                </Box>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 3 }}>
                    <Tooltip title="Add Dataset">
                        <IconButton
                            onClick={onAddDataset}
                            size="small"
                            sx={{
                                backgroundColor: 'primary.main',
                                color: 'white',
                                width: 36,
                                height: 36,
                                '&:hover': {
                                    backgroundColor: 'primary.dark',
                                }
                            }}
                        >
                            <AddIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title="Upload File">
                        <IconButton
                            onClick={onUploadFile}
                            size="small"
                            sx={{
                                backgroundColor: 'secondary.main',
                                color: 'white',
                                width: 36,
                                height: 36,
                                '&:hover': {
                                    backgroundColor: 'secondary.dark',
                                }
                            }}
                        >
                            <UploadIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                </Box>

                {/* Experience Mode Toggle */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <ToggleButtonGroup
                        value={experienceMode}
                        exclusive
                        onChange={(event, value) => value && onModeChange(value)}
                        size="small"
                        sx={{
                            '& .MuiToggleButton-root': {
                                textTransform: 'none',
                                fontWeight: 600,
                                px: 2,
                                py: 0.5,
                                borderRadius: 2,
                                fontSize: '0.8rem',
                                border: 'none',
                                '&.Mui-selected': {
                                    backgroundColor: 'primary.main',
                                    color: 'white',
                                    '&:hover': {
                                        backgroundColor: 'primary.dark',
                                    }
                                }
                            },
                        }}
                    >
                        <ToggleButton value="simple">
                            <SimpleIcon sx={{ mr: 0.5 }} fontSize="small" />
                            Simple
                        </ToggleButton>
                        <ToggleButton value="advanced" id="advanced-mode">
                            <AdvancedIcon sx={{ mr: 0.5 }} fontSize="small" />
                            Advanced
                        </ToggleButton>
                    </ToggleButtonGroup>

                    {/* Theme Toggle */}
                    <Box sx={{ 
                        display: 'flex', 
                        alignItems: 'center',
                        backgroundColor: (theme) =>
                            theme.palette.mode === 'light' ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)',
                        borderRadius: 2,
                        px: 1
                    }}>
                        <LightIcon sx={{ 
                            fontSize: 16, 
                            opacity: themeMode === 'dark' ? 0.4 : 1,
                            color: themeMode === 'dark' ? 'text.secondary' : 'orange'
                        }} />
                        <Switch
                            checked={themeMode === 'dark'}
                            onChange={toggleTheme}
                            size="small"
                            sx={{ mx: 0.5 }}
                        />
                        <DarkIcon sx={{ 
                            fontSize: 16, 
                            opacity: themeMode === 'dark' ? 1 : 0.4,
                            color: themeMode === 'dark' ? 'primary.main' : 'text.secondary'
                        }} />
                    </Box>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default AppHeader;