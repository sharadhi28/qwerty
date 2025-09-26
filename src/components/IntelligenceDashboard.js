import React, { useState, useEffect } from 'react';
import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    Chip,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Avatar,
    LinearProgress,
    IconButton,
    Tooltip,
    Button
} from '@mui/material';
import {
    LocationOn as LocationIcon,
    TrendingUp as TrendingUpIcon,
    TrendingDown as TrendingDownIcon,
    LocalShipping as ShippingIcon,
    Psychology as AIIcon,
    Analytics as AnalyticsIcon,
    Group as TeamIcon,
    Refresh as RefreshIcon,
    Circle as StatusIcon,
    Schedule as TimeIcon,
    Warning as WarningIcon
} from '@mui/icons-material';
import AnomalyModal from './AnomalyModal';
import ShipmentTrackingChart from './ShipmentTrackingChart';

// Mock data for demonstration
const mockShipments = [
    { id: 'SH001', destination: 'New York', status: 'in_transit', priority: 'high', eta: '2h 30m' },
    { id: 'SH002', destination: 'Los Angeles', status: 'delivered', priority: 'normal', eta: 'Delivered' },
    { id: 'SH003', destination: 'Chicago', status: 'delayed', priority: 'urgent', eta: '4h 15m' },
    { id: 'SH004', destination: 'Miami', status: 'in_transit', priority: 'normal', eta: '1h 45m' },
    { id: 'SH005', destination: 'Seattle', status: 'pending', priority: 'low', eta: '6h 20m' }
];

const mockKPIs = [
    { name: 'Active Shipments', value: 847, change: 12.5, trend: 'up', sparkline: [20, 25, 30, 28, 35, 40, 45] },
    { name: 'Delivery Rate', value: 94.2, change: -2.1, trend: 'down', sparkline: [95, 96, 94, 93, 94, 95, 94], unit: '%' },
    { name: 'Average Delay', value: 18, change: -5.2, trend: 'up', sparkline: [25, 22, 20, 18, 19, 17, 18], unit: 'min' },
    { name: 'Revenue Today', value: 125400, change: 8.7, trend: 'up', sparkline: [100, 105, 110, 115, 120, 125, 125], unit: '$' }
];

const mockSmartPrompts = [
    { 
        id: 1, 
        title: 'Anomaly Detection', 
        description: 'Chicago routes showing 15% higher delays than normal', 
        severity: 'warning', 
        time: '2m ago',
        isAnomaly: true,
        anomalyData: {
            id: 'ANO-2024-0127',
            type: 'delivery_delay',
            severity: 'high',
            title: 'Unusual Delivery Delays in Chicago Region',
            description: 'Detected 47% increase in delivery times compared to historical baseline',
            impact: 'High',
            affectedShipments: 23,
            detectedAt: new Date().toISOString(),
            confidence: 94,
            region: 'Chicago, IL'
        }
    },
    { id: 2, title: 'Optimization Opportunity', description: 'Consolidating 3 LA shipments could save $450', severity: 'info', time: '5m ago', isAnomaly: false },
    { id: 3, title: 'Demand Forecast', description: 'Miami demand expected to spike 30% next week', severity: 'success', time: '8m ago', isAnomaly: false },
    { id: 4, title: 'Risk Alert', description: 'Weather conditions may affect East Coast deliveries', severity: 'error', time: '12m ago', isAnomaly: false }
];

const mockTeamQueries = [
    { user: 'Sarah Chen', query: 'West Coast delivery performance this month', time: '3m ago', avatar: 'SC' },
    { user: 'Mike Rodriguez', query: 'Peak hour shipping cost analysis', time: '7m ago', avatar: 'MR' },
    { user: 'Emma Thompson', query: 'Customer satisfaction by region', time: '15m ago', avatar: 'ET' },
    { user: 'David Kim', query: 'Inventory turnover rates Q3', time: '28m ago', avatar: 'DK' }
];

const IntelligenceDashboard = () => {
    const [lastUpdate, setLastUpdate] = useState(new Date());
    const [refreshing, setRefreshing] = useState(false);
    const [anomalyModalOpen, setAnomalyModalOpen] = useState(false);
    const [selectedAnomaly, setSelectedAnomaly] = useState(null);

    const handleRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setLastUpdate(new Date());
            setRefreshing(false);
        }, 1500);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setLastUpdate(new Date());
        }, 30000); // Auto refresh every 30 seconds
        return () => clearInterval(interval);
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'delivered': return 'success';
            case 'in_transit': return 'info';
            case 'delayed': return 'warning';
            case 'pending': return 'default';
            default: return 'default';
        }
    };

    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'error': return 'error';
            case 'warning': return 'warning';
            case 'success': return 'success';
            case 'info': return 'info';
            default: return 'default';
        }
    };

    const handleAnomalyClick = (prompt) => {
        if (prompt.isAnomaly && prompt.anomalyData) {
            setSelectedAnomaly(prompt.anomalyData);
            setAnomalyModalOpen(true);
        }
    };

    const handleAnomalyModalClose = () => {
        setAnomalyModalOpen(false);
        setSelectedAnomaly(null);
    };

    const Sparkline = ({ data, color = '#1976d2' }) => (
        <svg width="60" height="20" viewBox="0 0 60 20">
            <polyline
                fill="none"
                stroke={color}
                strokeWidth="2"
                points={data.map((value, index) => `${(index * 10)},${20 - (value / Math.max(...data)) * 15}`).join(' ')}
            />
        </svg>
    );

    return (
        <Box sx={{ p: 3, minHeight: '100vh', backgroundColor: 'background.default' }}>
            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, fontSize: '2.2rem' }}>
                        🧠 Intelligence Briefing
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
                        Real-time operations overview • Last updated {lastUpdate.toLocaleTimeString()}
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Button
                        variant="outlined"
                        size="small"
                        startIcon={<WarningIcon />}
                        onClick={() => {
                            const anomaly = mockSmartPrompts.find(p => p.isAnomaly);
                            handleAnomalyClick(anomaly);
                        }}
                        sx={{ mr: 1 }}
                    >
                        Demo Anomaly
                    </Button>
                    <Tooltip title="Refresh Dashboard">
                        <IconButton 
                            onClick={handleRefresh} 
                            disabled={refreshing}
                            sx={{ backgroundColor: 'primary.main', color: 'white', '&:hover': { backgroundColor: 'primary.dark' } }}
                        >
                            <RefreshIcon />
                        </IconButton>
                    </Tooltip>
                </Box>
            </Box>

            {/* Enhanced Dashboard Grid */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                {/* Top Row - 2x2 Grid */}
                <Grid item xs={12} md={6} lg={3}>
                    <Card sx={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
                        <CardContent sx={{ flexGrow: 1, p: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: 48,
                                        height: 48,
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)',
                                        mr: 2,
                                        boxShadow: '0 4px 20px rgba(76, 175, 80, 0.3)',
                                        animation: 'pulse 2s infinite'
                                    }}
                                >
                                    <LocationIcon sx={{ color: 'white', fontSize: '1.8rem' }} />
                                </Box>
                                <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1.3rem', flex: 1 }}>
                                    Live Operations
                                </Typography>
                                <Chip 
                                    label="5 Active" 
                                    size="medium" 
                                    sx={{ 
                                        fontSize: '0.9rem',
                                        background: 'linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)',
                                        color: 'white',
                                        fontWeight: 600,
                                        '& .MuiChip-label': {
                                            px: 2
                                        }
                                    }} 
                                />
                            </Box>
                            
                            {/* Minimalist Map Placeholder */}
                            <Box sx={{ 
                                height: 120, 
                                backgroundColor: 'action.hover', 
                                borderRadius: 2, 
                                mb: 2,
                                position: 'relative',
                                background: 'linear-gradient(135deg, rgba(25,118,210,0.05) 0%, rgba(156,39,176,0.05) 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <Typography variant="body2" color="text.secondary">
                                    🗺️ Interactive Shipment Map
                                </Typography>
                                {/* Status dots overlay */}
                                <Box sx={{ position: 'absolute', top: 20, left: 30 }}>
                                    <StatusIcon sx={{ color: 'success.main', fontSize: 8 }} />
                                </Box>
                                <Box sx={{ position: 'absolute', top: 60, right: 40 }}>
                                    <StatusIcon sx={{ color: 'warning.main', fontSize: 8 }} />
                                </Box>
                                <Box sx={{ position: 'absolute', bottom: 30, left: 50 }}>
                                    <StatusIcon sx={{ color: 'info.main', fontSize: 8 }} />
                                </Box>
                            </Box>

                            {/* Dynamic Shipment List */}
                            <List dense sx={{ maxHeight: 200, overflow: 'auto' }}>
                                {mockShipments.map((shipment) => (
                                    <ListItem key={shipment.id} sx={{ px: 0 }}>
                                        <ListItemIcon>
                                            <ShippingIcon 
                                                color={getStatusColor(shipment.status)}
                                                fontSize="small"
                                            />
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                        {shipment.id}
                                                    </Typography>
                                                    <Chip 
                                                        label={shipment.status.replace('_', ' ')}
                                                        size="small"
                                                        color={getStatusColor(shipment.status)}
                                                    />
                                                </Box>
                                            }
                                            secondary={`${shipment.destination} • ETA: ${shipment.eta}`}
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Top-Right: AI Smart Prompts */}
                <Grid item xs={12} md={6} lg={3}>
                    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                        <CardContent sx={{ flexGrow: 1, p: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: 48,
                                        height: 48,
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #9c27b0 0%, #673ab7 100%)',
                                        mr: 2,
                                        boxShadow: '0 4px 20px rgba(156, 39, 176, 0.3)',
                                        animation: 'glow 3s ease-in-out infinite'
                                    }}
                                >
                                    <AIIcon sx={{ color: 'white', fontSize: '1.8rem' }} />
                                </Box>
                                <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1.3rem', flex: 1 }}>
                                    AI Smart Prompts
                                </Typography>
                                <Chip 
                                    label="Live" 
                                    size="medium" 
                                    sx={{ 
                                        fontSize: '0.9rem',
                                        background: 'linear-gradient(135deg, #9c27b0 0%, #673ab7 100%)',
                                        color: 'white',
                                        fontWeight: 600,
                                        animation: 'pulse 2s infinite',
                                        '& .MuiChip-label': {
                                            px: 2
                                        }
                                    }} 
                                />
                            </Box>

                            <List sx={{ maxHeight: 320, overflow: 'auto' }}>
                                {mockSmartPrompts.map((prompt, index) => (
                                    <ListItem 
                                        key={prompt.id} 
                                        sx={{ 
                                            px: 0, 
                                            alignItems: 'flex-start',
                                            cursor: prompt.isAnomaly ? 'pointer' : 'default',
                                            borderRadius: 1,
                                            '&:hover': prompt.isAnomaly ? {
                                                backgroundColor: 'action.hover'
                                            } : {}
                                        }}
                                        onClick={() => handleAnomalyClick(prompt)}
                                    >
                                        <ListItemIcon sx={{ mt: 1 }}>
                                            {prompt.isAnomaly ? (
                                                <WarningIcon 
                                                    color={getSeverityColor(prompt.severity)}
                                                    fontSize="small"
                                                />
                                            ) : (
                                                <StatusIcon 
                                                    color={getSeverityColor(prompt.severity)}
                                                    fontSize="small"
                                                />
                                            )}
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5, fontSize: '1rem' }}>
                                                        {prompt.title}
                                                    </Typography>
                                                    {prompt.isAnomaly && (
                                                        <Chip 
                                                            label="Click to Investigate" 
                                                            size="small" 
                                                            color="warning"
                                                            sx={{ fontSize: '0.7rem', height: 20 }}
                                                        />
                                                    )}
                                                </Box>
                                            }
                                            secondary={
                                                <Box>
                                                    <Typography variant="body1" color="text.secondary" sx={{ mb: 0.5, fontSize: '0.95rem' }}>
                                                        {prompt.description}
                                                    </Typography>
                                                    <Typography variant="caption" color="text.disabled">
                                                        {prompt.time}
                                                    </Typography>
                                                </Box>
                                            }
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Bottom-Left: KPIs with Sparklines */}
                <Grid item xs={12} md={6} lg={3}>
                    <Card sx={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
                        <CardContent sx={{ flexGrow: 1, p: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: 48,
                                        height: 48,
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)',
                                        mr: 2,
                                        boxShadow: '0 4px 20px rgba(255, 152, 0, 0.3)',
                                        animation: 'bounce 2s ease-in-out infinite'
                                    }}
                                >
                                    <AnalyticsIcon sx={{ color: 'white', fontSize: '1.8rem' }} />
                                </Box>
                                <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1.3rem', flex: 1 }}>
                                    Key Performance Indicators
                                </Typography>
                            </Box>

                            <Grid container spacing={2}>
                                {mockKPIs.map((kpi, index) => (
                                    <Grid item xs={6} key={index}>
                                        <Card variant="outlined" sx={{ p: 2, height: '140px' }}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                                                    {kpi.name}
                                                </Typography>
                                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                    {kpi.trend === 'up' ? 
                                                        <TrendingUpIcon sx={{ color: 'success.main', fontSize: 16 }} /> :
                                                        <TrendingDownIcon sx={{ color: 'error.main', fontSize: 16 }} />
                                                    }
                                                    <Typography 
                                                        variant="caption" 
                                                        sx={{ 
                                                            color: kpi.trend === 'up' ? 'success.main' : 'error.main',
                                                            ml: 0.5
                                                        }}
                                                    >
                                                        {Math.abs(kpi.change)}%
                                                    </Typography>
                                                </Box>
                                            </Box>
                                            
                                            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, fontSize: '1.8rem' }}>
                                                {kpi.unit === '$' ? '$' : ''}{kpi.value.toLocaleString()}{kpi.unit && kpi.unit !== '$' ? kpi.unit : ''}
                                            </Typography>
                                            
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <Sparkline 
                                                    data={kpi.sparkline} 
                                                    color={kpi.trend === 'up' ? '#4caf50' : '#f44336'}
                                                />
                                                <Typography variant="caption" color="text.disabled">
                                                    7 days
                                                </Typography>
                                            </Box>
                                        </Card>
                                    </Grid>
                                ))}
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Bottom-Right: Recent Team Queries */}
                <Grid item xs={12} md={6} lg={3}>
                    <Card sx={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
                        <CardContent sx={{ flexGrow: 1, p: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: 48,
                                        height: 48,
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
                                        mr: 2,
                                        boxShadow: '0 4px 20px rgba(33, 150, 243, 0.3)',
                                        animation: 'rotate 4s linear infinite'
                                    }}
                                >
                                    <TeamIcon sx={{ color: 'white', fontSize: '1.8rem' }} />
                                </Box>
                                <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1.3rem', flex: 1 }}>
                                    Recent Team Queries
                                </Typography>
                                <Chip 
                                    label="Collaborative" 
                                    size="medium" 
                                    sx={{ 
                                        fontSize: '0.9rem',
                                        background: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
                                        color: 'white',
                                        fontWeight: 600,
                                        '& .MuiChip-label': {
                                            px: 2
                                        }
                                    }} 
                                />
                            </Box>

                            <List sx={{ maxHeight: 320, overflow: 'auto' }}>
                                {mockTeamQueries.map((query, index) => (
                                    <ListItem key={index} sx={{ px: 0, alignItems: 'flex-start' }}>
                                        <ListItemIcon>
                                            <Avatar 
                                                sx={{ 
                                                    width: 32, 
                                                    height: 32, 
                                                    fontSize: '0.75rem',
                                                    backgroundColor: 'primary.main'
                                                }}
                                            >
                                                {query.avatar}
                                            </Avatar>
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={
                                                <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5, fontSize: '1rem' }}>
                                                    {query.user}
                                                </Typography>
                                            }
                                            secondary={
                                                <Box>
                                                    <Typography variant="body1" color="text.secondary" sx={{ mb: 0.5, fontSize: '0.95rem' }}>
                                                        "{query.query}"
                                                    </Typography>
                                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                        <TimeIcon sx={{ fontSize: 14, mr: 0.5, color: 'text.disabled' }} />
                                                        <Typography variant="caption" color="text.disabled" sx={{ fontSize: '0.8rem' }}>
                                                            {query.time}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            }
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Full Width Shipment Tracking Chart */}
            <Grid container spacing={3} sx={{ mt: 2 }}>
                <Grid item xs={12}>
                    <ShipmentTrackingChart />
                </Grid>
            </Grid>

            {/* Add CSS for animations */}
            <style jsx global>{`
                @keyframes pulse {
                    0% { opacity: 1; }
                    50% { opacity: 0.7; }
                    100% { opacity: 1; }
                }
                
                @keyframes glow {
                    0%, 100% { 
                        box-shadow: 0 4px 20px rgba(156, 39, 176, 0.3);
                    }
                    50% { 
                        box-shadow: 0 8px 30px rgba(156, 39, 176, 0.5);
                    }
                }
                
                @keyframes bounce {
                    0%, 20%, 50%, 80%, 100% { 
                        transform: translateY(0); 
                    }
                    40% { 
                        transform: translateY(-10px); 
                    }
                    60% { 
                        transform: translateY(-5px); 
                    }
                }
                
                @keyframes rotate {
                    from { 
                        transform: rotate(0deg); 
                    }
                    to { 
                        transform: rotate(360deg); 
                    }
                }
            `}</style>

            {/* Progress bar for refreshing state */}
            {refreshing && (
                <LinearProgress 
                    sx={{ 
                        position: 'fixed', 
                        top: 72, 
                        left: 0, 
                        right: 0, 
                        zIndex: 1200 
                    }} 
                />
            )}

            {/* Anomaly Detection Modal */}
            {selectedAnomaly && (
                <AnomalyModal
                    open={anomalyModalOpen}
                    onClose={handleAnomalyModalClose}
                    anomaly={selectedAnomaly}
                />
            )}
        </Box>
    );
};

export default IntelligenceDashboard;
