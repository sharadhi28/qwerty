import React, { useState, useEffect } from 'react';
import {
    Modal,
    Box,
    Typography,
    Button,
    Fade,
    Backdrop,
    Card,
    CardContent,
    IconButton,
    Stepper,
    Step,
    StepLabel,
    TextField,
    Chip,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Alert,
    AlertTitle,
    Divider,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    TextareaAutosize,
    LinearProgress
} from '@mui/material';
import {
    Close as CloseIcon,
    Warning as WarningIcon,
    Search as InvestigateIcon,
    Analytics as AnalyzeIcon,
    Assignment as ActionIcon,
    TrendingDown as TrendDownIcon,
    TrendingUp as TrendUpIcon,
    LocationOn as LocationIcon,
    Schedule as TimeIcon,
    Person as AssigneeIcon,
    Send as SendIcon,
    CheckCircle as CheckIcon
} from '@mui/icons-material';

// Mock anomaly data
const mockAnomaly = {
    id: 'ANO-2024-0127',
    type: 'delivery_delay',
    severity: 'high',
    title: 'Unusual Delivery Delays in Chicago Region',
    description: 'Detected 47% increase in delivery times compared to historical baseline',
    impact: 'High',
    affectedShipments: 23,
    detectedAt: new Date().toISOString(),
    confidence: 94,
    region: 'Chicago, IL',
    analysis: {
        rootCause: 'Weather-related traffic congestion combined with increased shipment volume',
        narrative: `Our AI analysis has identified a significant anomaly in the Chicago delivery network. 
        The system detected a 47% increase in average delivery times starting at 2:15 PM today, 
        affecting 23 active shipments. Cross-referencing with weather data and traffic patterns 
        reveals that unexpected rainfall combined with rush hour traffic is creating cascading 
        delays throughout the network. The impact is estimated to affect customer satisfaction 
        scores and may require proactive communication.`,
        chartData: [
            { time: '12:00', normal: 45, actual: 46 },
            { time: '13:00', normal: 48, actual: 52 },
            { time: '14:00', normal: 47, actual: 58 },
            { time: '15:00', normal: 49, actual: 72 },
            { time: '16:00', normal: 51, actual: 75 },
            { time: '17:00', normal: 53, actual: 78 }
        ],
        recommendations: [
            'Reroute 8 shipments through alternative routes',
            'Notify customers of potential delays proactively',
            'Deploy additional delivery vehicles in affected area',
            'Activate contingency protocol for weather events'
        ]
    },
    ticket: {
        title: 'Emergency: Chicago Delivery Network Optimization',
        priority: 'High',
        assignee: '',
        category: 'Operations',
        description: `Immediate action required for Chicago delivery network anomaly.

ISSUE SUMMARY:
- 47% increase in delivery times detected
- 23 shipments currently affected
- Customer impact: High
- Confidence level: 94%

RECOMMENDED ACTIONS:
1. Implement alternative routing for affected shipments
2. Deploy additional delivery resources
3. Initiate proactive customer communications
4. Monitor situation for next 4 hours

BUSINESS IMPACT:
- Potential customer satisfaction degradation
- SLA breach risk for affected shipments
- Revenue impact if not addressed promptly`,
        estimatedHours: 4,
        dueDate: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString().split('T')[0]
    }
};

const AnomalyModal = ({ open, onClose, anomaly = mockAnomaly }) => {
    const [currentStage, setCurrentStage] = useState(1);
    const [ticketData, setTicketData] = useState(anomaly.ticket);
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const stages = [
        { label: 'Detect', icon: <WarningIcon /> },
        { label: 'Analyze', icon: <AnalyzeIcon /> },
        { label: 'Act', icon: <ActionIcon /> }
    ];

    // Reset modal state when opened
    useEffect(() => {
        if (open) {
            setCurrentStage(1);
            setSubmitted(false);
            setSubmitting(false);
            setTicketData(anomaly.ticket);
        }
    }, [open, anomaly]);

    const handleNext = () => {
        if (currentStage < 3) {
            setCurrentStage(currentStage + 1);
        }
    };

    const handleBack = () => {
        if (currentStage > 1) {
            setCurrentStage(currentStage - 1);
        }
    };

    const handleTicketSubmit = async () => {
        setSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setSubmitting(false);
            setSubmitted(true);
            setTimeout(() => {
                onClose();
            }, 2000);
        }, 2000);
    };

    const handleTicketChange = (field, value) => {
        setTicketData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'high': return 'error';
            case 'medium': return 'warning';
            case 'low': return 'info';
            default: return 'default';
        }
    };

    const RootCauseChart = ({ data }) => (
        <Box sx={{ width: '100%', height: 200, position: 'relative', mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
                Delivery Time Comparison (Minutes)
            </Typography>
            <svg width="100%" height="160" viewBox="0 0 400 160">
                {/* Grid lines */}
                {[0, 1, 2, 3, 4].map(i => (
                    <line key={i} x1="40" y1={30 + i * 25} x2="360" y2={30 + i * 25} 
                          stroke="#e0e0e0" strokeWidth="1" />
                ))}
                
                {/* Normal baseline */}
                <polyline
                    fill="none"
                    stroke="#4caf50"
                    strokeWidth="2"
                    points={data.map((d, i) => `${60 + i * 50},${150 - d.normal}`).join(' ')}
                />
                
                {/* Actual values */}
                <polyline
                    fill="none"
                    stroke="#f44336"
                    strokeWidth="3"
                    points={data.map((d, i) => `${60 + i * 50},${150 - d.actual}`).join(' ')}
                />
                
                {/* Data points */}
                {data.map((d, i) => (
                    <g key={i}>
                        <circle cx={60 + i * 50} cy={150 - d.normal} r="3" fill="#4caf50" />
                        <circle cx={60 + i * 50} cy={150 - d.actual} r="4" fill="#f44336" />
                    </g>
                ))}
                
                {/* Labels */}
                {data.map((d, i) => (
                    <text key={i} x={60 + i * 50} y={170} textAnchor="middle" fontSize="10" fill="#666">
                        {d.time}
                    </text>
                ))}
                
                {/* Legend */}
                <g>
                    <line x1="260" y1="15" x2="280" y2="15" stroke="#4caf50" strokeWidth="2" />
                    <text x="285" y="19" fontSize="12" fill="#666">Normal</text>
                    <line x1="320" y1="15" x2="340" y2="15" stroke="#f44336" strokeWidth="3" />
                    <text x="345" y="19" fontSize="12" fill="#666">Actual</text>
                </g>
            </svg>
        </Box>
    );

    const renderStage1 = () => (
        <Box sx={{ textAlign: 'center', p: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                <Box sx={{ 
                    p: 2, 
                    borderRadius: '50%', 
                    backgroundColor: `${getSeverityColor(anomaly.severity)}.light`,
                    color: `${getSeverityColor(anomaly.severity)}.dark`
                }}>
                    <WarningIcon sx={{ fontSize: 48 }} />
                </Box>
            </Box>
            
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
                Anomaly Detected
            </Typography>
            
            <Typography variant="h6" color="text.secondary" gutterBottom>
                {anomaly.title}
            </Typography>
            
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: 400, mx: 'auto' }}>
                {anomaly.description}
            </Typography>
            
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 3 }}>
                <Chip 
                    label={`${anomaly.severity.toUpperCase()} Severity`}
                    color={getSeverityColor(anomaly.severity)}
                    size="small"
                />
                <Chip 
                    label={`${anomaly.confidence}% Confidence`}
                    color="info"
                    size="small"
                />
                <Chip 
                    label={`${anomaly.affectedShipments} Affected`}
                    color="default"
                    size="small"
                />
            </Box>
            
            <Button
                variant="contained"
                size="large"
                startIcon={<InvestigateIcon />}
                onClick={handleNext}
                sx={{ mt: 2, px: 4, py: 1.5 }}
            >
                Investigate Anomaly
            </Button>
        </Box>
    );

    const renderStage2 = () => (
        <Box sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
                AI Analysis Results
            </Typography>
            
            {/* Key Metrics */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={3}>
                    <Card variant="outlined" sx={{ textAlign: 'center', p: 2 }}>
                        <Typography variant="h4" color="error.main" sx={{ fontWeight: 700 }}>
                            47%
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Delay Increase
                        </Typography>
                    </Card>
                </Grid>
                <Grid item xs={3}>
                    <Card variant="outlined" sx={{ textAlign: 'center', p: 2 }}>
                        <Typography variant="h4" color="warning.main" sx={{ fontWeight: 700 }}>
                            23
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Affected Shipments
                        </Typography>
                    </Card>
                </Grid>
                <Grid item xs={3}>
                    <Card variant="outlined" sx={{ textAlign: 'center', p: 2 }}>
                        <LocationIcon color="info" />
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {anomaly.region}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Primary Location
                        </Typography>
                    </Card>
                </Grid>
                <Grid item xs={3}>
                    <Card variant="outlined" sx={{ textAlign: 'center', p: 2 }}>
                        <TimeIcon color="action" />
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            2:15 PM
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Detection Time
                        </Typography>
                    </Card>
                </Grid>
            </Grid>
            
            {/* AI Narrative */}
            <Alert severity="info" sx={{ mb: 3 }}>
                <AlertTitle>Root Cause Analysis</AlertTitle>
                <Typography variant="body2">
                    <strong>Primary Cause:</strong> {anomaly.analysis.rootCause}
                </Typography>
            </Alert>
            
            <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.6 }}>
                {anomaly.analysis.narrative}
            </Typography>
            
            {/* Root Cause Chart */}
            <RootCauseChart data={anomaly.analysis.chartData} />
            
            {/* Recommendations */}
            <Typography variant="h6" sx={{ mt: 3, mb: 2, fontWeight: 600 }}>
                AI Recommendations
            </Typography>
            <List dense>
                {anomaly.analysis.recommendations.map((rec, index) => (
                    <ListItem key={index} sx={{ py: 0.5 }}>
                        <ListItemIcon>
                            <CheckIcon color="success" fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary={rec} />
                    </ListItem>
                ))}
            </List>
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                <Button variant="outlined" onClick={handleBack}>
                    Back to Alert
                </Button>
                <Button
                    variant="contained"
                    startIcon={<ActionIcon />}
                    onClick={handleNext}
                    sx={{ px: 4 }}
                >
                    Create Action Plan
                </Button>
            </Box>
        </Box>
    );

    const renderStage3 = () => (
        <Box sx={{ p: 4 }}>
            {submitted ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                    <CheckIcon sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
                        Ticket Created Successfully!
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Maintenance ticket {anomaly.id} has been submitted and assigned.
                    </Typography>
                </Box>
            ) : (
                <>
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
                        Create Maintenance Ticket
                    </Typography>
                    
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Ticket Title"
                                value={ticketData.title}
                                onChange={(e) => handleTicketChange('title', e.target.value)}
                                variant="outlined"
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Priority</InputLabel>
                                <Select
                                    value={ticketData.priority}
                                    label="Priority"
                                    onChange={(e) => handleTicketChange('priority', e.target.value)}
                                >
                                    <MenuItem value="Low">Low</MenuItem>
                                    <MenuItem value="Medium">Medium</MenuItem>
                                    <MenuItem value="High">High</MenuItem>
                                    <MenuItem value="Critical">Critical</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Assignee"
                                value={ticketData.assignee}
                                onChange={(e) => handleTicketChange('assignee', e.target.value)}
                                placeholder="Enter assignee email"
                                variant="outlined"
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Due Date"
                                type="date"
                                value={ticketData.dueDate}
                                onChange={(e) => handleTicketChange('dueDate', e.target.value)}
                                variant="outlined"
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Description"
                                multiline
                                rows={8}
                                value={ticketData.description}
                                onChange={(e) => handleTicketChange('description', e.target.value)}
                                variant="outlined"
                                helperText="Pre-filled based on AI analysis. Modify as needed."
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Estimated Hours"
                                type="number"
                                value={ticketData.estimatedHours}
                                onChange={(e) => handleTicketChange('estimatedHours', parseInt(e.target.value))}
                                variant="outlined"
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Category</InputLabel>
                                <Select
                                    value={ticketData.category}
                                    label="Category"
                                    onChange={(e) => handleTicketChange('category', e.target.value)}
                                >
                                    <MenuItem value="Operations">Operations</MenuItem>
                                    <MenuItem value="Technical">Technical</MenuItem>
                                    <MenuItem value="Infrastructure">Infrastructure</MenuItem>
                                    <MenuItem value="Customer Service">Customer Service</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                    
                    {submitting && (
                        <Box sx={{ mt: 3 }}>
                            <Typography variant="body2" color="text.secondary" gutterBottom>
                                Creating ticket...
                            </Typography>
                            <LinearProgress />
                        </Box>
                    )}
                    
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                        <Button variant="outlined" onClick={handleBack} disabled={submitting}>
                            Back to Analysis
                        </Button>
                        <Button
                            variant="contained"
                            startIcon={<SendIcon />}
                            onClick={handleTicketSubmit}
                            disabled={submitting || !ticketData.title || !ticketData.assignee}
                            sx={{ px: 4 }}
                        >
                            {submitting ? 'Creating...' : 'Create Ticket'}
                        </Button>
                    </Box>
                </>
            )}
        </Box>
    );

    return (
        <Modal
            open={open}
            onClose={onClose}
            closeAfterTransition
            BackdropComponent={Backdrop}
            BackdropProps={{
                timeout: 500,
                sx: { backgroundColor: 'rgba(0, 0, 0, 0.8)' }
            }}
        >
            <Fade in={open}>
                <Box
                    sx={{
                        position: 'absolute',
                        top: '5%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: currentStage === 1 ? 500 : currentStage === 2 ? 800 : 700,
                        maxHeight: '90vh',
                        overflow: 'auto',
                        backgroundColor: 'background.paper',
                        borderRadius: 3,
                        boxShadow: 24,
                        outline: 'none',
                        transition: 'width 0.3s ease-in-out'
                    }}
                >
                    {/* Header */}
                    <Box sx={{ 
                        p: 3, 
                        pb: 2, 
                        borderBottom: '1px solid', 
                        borderColor: 'divider',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                    }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                Anomaly Alert: {anomaly.id}
                            </Typography>
                            <Chip 
                                label={anomaly.type.replace('_', ' ').toUpperCase()}
                                size="small"
                                color={getSeverityColor(anomaly.severity)}
                            />
                        </Box>
                        <IconButton onClick={onClose} size="small">
                            <CloseIcon />
                        </IconButton>
                    </Box>
                    
                    {/* Progress Stepper */}
                    <Box sx={{ px: 3, pt: 2 }}>
                        <Stepper activeStep={currentStage - 1} alternativeLabel>
                            {stages.map((stage, index) => (
                                <Step key={stage.label}>
                                    <StepLabel 
                                        icon={stage.icon}
                                        sx={{
                                            '& .MuiStepLabel-iconContainer': {
                                                color: index < currentStage ? 'primary.main' : 'action.disabled'
                                            }
                                        }}
                                    >
                                        {stage.label}
                                    </StepLabel>
                                </Step>
                            ))}
                        </Stepper>
                    </Box>
                    
                    {/* Stage Content */}
                    <Box sx={{ minHeight: currentStage === 1 ? 300 : currentStage === 2 ? 600 : 500 }}>
                        {currentStage === 1 && renderStage1()}
                        {currentStage === 2 && renderStage2()}
                        {currentStage === 3 && renderStage3()}
                    </Box>
                </Box>
            </Fade>
        </Modal>
    );
};

export default AnomalyModal;
