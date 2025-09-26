import React from 'react';
import { Box, Typography, Paper, Chip } from '@mui/material';
import {
    CheckCircle as CompletedIcon,
    RadioButtonUnchecked as PendingIcon,
    AccessTime as ProcessingIcon,
    LocalShipping as TransitIcon,
    Inventory as PackagedIcon,
    LocationOn as DeliveredIcon
} from '@mui/icons-material';

const ShipmentTrackingChart = ({ shipmentId = "SH-2024-001", data }) => {
    // Mock tracking data - in real app this would come from props
    const trackingStages = [
        { 
            id: 1, 
            name: 'Order Received', 
            status: 'completed', 
            timestamp: '2024-01-15 09:00',
            icon: CompletedIcon,
            color: '#4caf50'
        },
        { 
            id: 2, 
            name: 'Processing', 
            status: 'completed', 
            timestamp: '2024-01-15 10:30',
            icon: ProcessingIcon,
            color: '#2196f3'
        },
        { 
            id: 3, 
            name: 'Packaged', 
            status: 'completed', 
            timestamp: '2024-01-15 14:15',
            icon: PackagedIcon,
            color: '#ff9800'
        },
        { 
            id: 4, 
            name: 'In Transit', 
            status: 'active', 
            timestamp: '2024-01-16 08:00',
            icon: TransitIcon,
            color: '#9c27b0'
        },
        { 
            id: 5, 
            name: 'Out for Delivery', 
            status: 'pending', 
            timestamp: null,
            icon: TransitIcon,
            color: '#ff5722'
        },
        { 
            id: 6, 
            name: 'Delivered', 
            status: 'pending', 
            timestamp: null,
            icon: DeliveredIcon,
            color: '#4caf50'
        }
    ];

    const getStageStatus = (stage) => {
        switch (stage.status) {
            case 'completed':
                return { opacity: 1, backgroundColor: stage.color, transform: 'scale(1)' };
            case 'active':
                return { 
                    opacity: 1, 
                    backgroundColor: stage.color, 
                    transform: 'scale(1.1)', 
                    boxShadow: `0 0 20px ${stage.color}40`,
                    animation: 'pulse 2s infinite'
                };
            case 'pending':
                return { opacity: 0.3, backgroundColor: '#e0e0e0', transform: 'scale(0.9)' };
            default:
                return { opacity: 0.3, backgroundColor: '#e0e0e0' };
        }
    };

    const renderConnectionLine = (index, stage, nextStage) => {
        if (index === trackingStages.length - 1) return null;
        
        const isCompleted = stage.status === 'completed';
        const isActive = stage.status === 'active' || nextStage.status === 'active';
        
        return (
            <Box
                key={`line-${index}`}
                sx={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: 'calc(100% - 60px)',
                    height: '4px',
                    ml: '30px',
                    mt: '-2px',
                    background: isCompleted 
                        ? `linear-gradient(90deg, ${stage.color}, ${nextStage.status === 'completed' ? nextStage.color : '#e0e0e0'})`
                        : isActive
                        ? `linear-gradient(90deg, ${stage.color}80, #e0e0e0)`
                        : '#e0e0e0',
                    borderRadius: '2px',
                    transition: 'all 0.3s ease-in-out',
                    '&::after': isActive ? {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `linear-gradient(90deg, transparent 0%, ${stage.color} 50%, transparent 100%)`,
                        borderRadius: '2px',
                        animation: 'flow 2s infinite'
                    } : {}
                }}
            />
        );
    };

    return (
        <Paper 
            elevation={3} 
            sx={{ 
                p: 3, 
                height: '100%', 
                background: (theme) =>
                    theme.palette.mode === 'light'
                        ? 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(248,250,255,0.9) 100%)'
                        : 'linear-gradient(135deg, rgba(30,30,30,0.9) 0%, rgba(25,25,35,0.9) 100%)',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 3,
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, #4caf50, #2196f3, #ff9800, #9c27b0, #ff5722, #4caf50)',
                    opacity: 0.6
                }
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1.3rem', mb: 1 }}>
                        📦 Shipment Tracking
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '1rem' }}>
                            Tracking ID: {shipmentId}
                        </Typography>
                        <Chip 
                            label="In Transit" 
                            size="small" 
                            color="primary" 
                            sx={{ 
                                fontSize: '0.75rem',
                                animation: 'pulse 2s infinite',
                                backgroundColor: '#9c27b0',
                                color: 'white'
                            }} 
                        />
                    </Box>
                </Box>
            </Box>

            {/* Tracking Timeline */}
            <Box sx={{ position: 'relative', mt: 2 }}>
                <Box 
                    sx={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(6, 1fr)', 
                        gap: 2,
                        position: 'relative'
                    }}
                >
                    {trackingStages.map((stage, index) => {
                        const Icon = stage.icon;
                        const stageStyle = getStageStatus(stage);
                        const nextStage = trackingStages[index + 1];
                        
                        return (
                            <Box key={stage.id} sx={{ position: 'relative', textAlign: 'center' }}>
                                {/* Connection Line */}
                                {renderConnectionLine(index, stage, nextStage)}
                                
                                {/* Stage Icon */}
                                <Box
                                    sx={{
                                        position: 'relative',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: 60,
                                        height: 60,
                                        borderRadius: '50%',
                                        border: '3px solid',
                                        borderColor: stageStyle.backgroundColor,
                                        backgroundColor: 'background.paper',
                                        mb: 2,
                                        transition: 'all 0.3s ease-in-out',
                                        zIndex: 2,
                                        ...stageStyle,
                                        '&:hover': {
                                            transform: 'scale(1.1)',
                                            boxShadow: `0 8px 25px ${stage.color}40`
                                        }
                                    }}
                                >
                                    <Icon 
                                        sx={{ 
                                            fontSize: 28, 
                                            color: stage.status === 'pending' ? 'text.disabled' : 'white',
                                            filter: stage.status === 'active' ? 'drop-shadow(0 0 8px rgba(255,255,255,0.8))' : 'none'
                                        }} 
                                    />
                                    
                                    {/* Active indicator */}
                                    {stage.status === 'active' && (
                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                inset: -8,
                                                borderRadius: '50%',
                                                border: '2px solid',
                                                borderColor: stage.color,
                                                animation: 'ripple 2s infinite',
                                                opacity: 0.6
                                            }}
                                        />
                                    )}
                                </Box>
                                
                                {/* Stage Info */}
                                <Box>
                                    <Typography 
                                        variant="body2" 
                                        sx={{ 
                                            fontWeight: stage.status === 'active' ? 700 : 500,
                                            fontSize: '0.85rem',
                                            mb: 0.5,
                                            color: stage.status === 'pending' ? 'text.secondary' : 'text.primary'
                                        }}
                                    >
                                        {stage.name}
                                    </Typography>
                                    
                                    {stage.timestamp && (
                                        <Typography 
                                            variant="caption" 
                                            color="text.secondary"
                                            sx={{ fontSize: '0.7rem', display: 'block' }}
                                        >
                                            {new Date(stage.timestamp).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </Typography>
                                    )}
                                    
                                    {stage.status === 'active' && (
                                        <Typography 
                                            variant="caption" 
                                            sx={{ 
                                                fontSize: '0.7rem', 
                                                color: stage.color,
                                                fontWeight: 600,
                                                display: 'block',
                                                mt: 0.5
                                            }}
                                        >
                                            Current Stage
                                        </Typography>
                                    )}
                                </Box>
                            </Box>
                        );
                    })}
                </Box>
            </Box>
            
            {/* Progress Bar */}
            <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontSize: '0.9rem' }}>
                    Overall Progress: 60% Complete
                </Typography>
                <Box
                    sx={{
                        width: '100%',
                        height: 8,
                        backgroundColor: 'grey.200',
                        borderRadius: 4,
                        overflow: 'hidden',
                        position: 'relative'
                    }}
                >
                    <Box
                        sx={{
                            width: '60%',
                            height: '100%',
                            background: 'linear-gradient(90deg, #4caf50, #2196f3, #ff9800, #9c27b0)',
                            borderRadius: 4,
                            position: 'relative',
                            '&::after': {
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)',
                                animation: 'shimmer 2s infinite'
                            }
                        }}
                    />
                </Box>
            </Box>

            {/* Global Styles for Animations */}
            <style jsx global>{`
                @keyframes pulse {
                    0% { opacity: 1; }
                    50% { opacity: 0.7; }
                    100% { opacity: 1; }
                }
                
                @keyframes ripple {
                    0% { transform: scale(1); opacity: 0.6; }
                    50% { transform: scale(1.1); opacity: 0.3; }
                    100% { transform: scale(1.2); opacity: 0; }
                }
                
                @keyframes flow {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
                
                @keyframes shimmer {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
            `}</style>
        </Paper>
    );
};

export default ShipmentTrackingChart;
