import React, { useState, useRef } from 'react';
import {
    Box,
    Paper,
    Typography,
    Tabs,
    Tab,
    Button,
    IconButton,
    Toolbar,
    AppBar,
    Divider,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Chip,
    TextField,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Card,
    CardContent,
    Grid,
    Switch,
    FormControlLabel,
    Tooltip
} from '@mui/material';
import {
    DataObject as DataIcon,
    BarChart as ChartIcon,
    Settings as ConfigIcon,
    TableView as TableIcon,
    DragIndicator as DragIcon,
    Add as AddIcon,
    PlayArrow as RunIcon,
    Save as SaveIcon,
    Share as ShareIcon,
    Fullscreen as FullscreenIcon,
    Code as CodeIcon,
    Palette as PaletteIcon,
    ViewModule as LayoutIcon,
    Group as CollabIcon,
    Psychology as AIIcon,
    FilterAlt as FilterIcon,
    Functions as FunctionIcon,
    TrendingUp as TrendingIcon,
    PieChart as PieIcon,
    ShowChart as LineIcon,
    ScatterPlot as ScatterIcon
} from '@mui/icons-material';

const AdvancedMode = ({ data, onSaveVisualization }) => {
    const [panels, setPanels] = useState({
        dataFields: { width: 250, visible: true },
        canvas: { width: 'flex', visible: true },
        config: { width: 300, visible: true },
        dataTable: { width: '100%', visible: false }
    });
    
    const [activeTab, setActiveTab] = useState(0);
    const [selectedFields, setSelectedFields] = useState([]);
    const [chartType, setChartType] = useState('bar');
    const [queryBuilder, setQueryBuilder] = useState({
        filters: [],
        aggregations: [],
        groupBy: []
    });
    const [whiteboardOpen, setWhiteboardOpen] = useState(false);
    
    const canvasRef = useRef(null);

    // Mock data fields for demonstration
    const dataFields = [
        { name: 'Revenue', type: 'quantitative', icon: <TrendingIcon />, category: 'Metrics' },
        { name: 'Date', type: 'temporal', icon: <DataIcon />, category: 'Dimensions' },
        { name: 'Category', type: 'nominal', icon: <DataIcon />, category: 'Dimensions' },
        { name: 'Region', type: 'nominal', icon: <DataIcon />, category: 'Dimensions' },
        { name: 'Units Sold', type: 'quantitative', icon: <TrendingIcon />, category: 'Metrics' },
        { name: 'Profit Margin', type: 'quantitative', icon: <TrendingIcon />, category: 'Metrics' },
        { name: 'Customer ID', type: 'nominal', icon: <DataIcon />, category: 'Dimensions' },
        { name: 'Product Name', type: 'nominal', icon: <DataIcon />, category: 'Dimensions' }
    ];

    const chartTypes = [
        { value: 'bar', label: 'Bar Chart', icon: <ChartIcon /> },
        { value: 'line', label: 'Line Chart', icon: <LineIcon /> },
        { value: 'pie', label: 'Pie Chart', icon: <PieIcon /> },
        { value: 'scatter', label: 'Scatter Plot', icon: <ScatterIcon /> }
    ];

    const aggregationFunctions = ['Sum', 'Average', 'Count', 'Min', 'Max', 'Median'];

    const handleFieldDrag = (field) => {
        // Implement drag and drop logic
        console.log('Dragging field:', field);
    };

    const handleAddFilter = () => {
        setQueryBuilder(prev => ({
            ...prev,
            filters: [...prev.filters, { field: '', operator: '=', value: '' }]
        }));
    };

    const handleRemoveFilter = (index) => {
        setQueryBuilder(prev => ({
            ...prev,
            filters: prev.filters.filter((_, i) => i !== index)
        }));
    };

    const renderDataFieldsPanel = () => (
        <Paper sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '1.2rem' }}>
                    <DataIcon />
                    Data Fields
                </Typography>
            </Box>
            
            <Box sx={{ flex: 1, overflow: 'auto', p: 1 }}>
                {/* Metrics */}
                <Typography variant="subtitle2" sx={{ p: 1, fontWeight: 600, fontSize: '1rem' }}>
                    Metrics
                </Typography>
                <List dense>
                    {dataFields.filter(f => f.category === 'Metrics').map((field, index) => (
                        <ListItem
                            key={index}
                            draggable
                            onDragStart={() => handleFieldDrag(field)}
                            sx={{
                                cursor: 'grab',
                                borderRadius: 1,
                                mb: 0.5,
                                '&:hover': { bgcolor: 'action.hover' },
                                '&:active': { cursor: 'grabbing' }
                            }}
                        >
                            <ListItemIcon sx={{ minWidth: 32 }}>
                                {field.icon}
                            </ListItemIcon>
                            <ListItemText 
                                primary={field.name}
                                primaryTypographyProps={{ fontSize: '0.95rem' }}
                            />
                            <Chip 
                                label={field.type} 
                                size="small" 
                                variant="outlined"
                                sx={{ fontSize: '0.75rem' }}
                            />
                        </ListItem>
                    ))}
                </List>

                <Divider sx={{ my: 1 }} />

                {/* Dimensions */}
                <Typography variant="subtitle2" sx={{ p: 1, fontWeight: 600, fontSize: '1rem' }}>
                    Dimensions
                </Typography>
                <List dense>
                    {dataFields.filter(f => f.category === 'Dimensions').map((field, index) => (
                        <ListItem
                            key={index}
                            draggable
                            onDragStart={() => handleFieldDrag(field)}
                            sx={{
                                cursor: 'grab',
                                borderRadius: 1,
                                mb: 0.5,
                                '&:hover': { bgcolor: 'action.hover' },
                                '&:active': { cursor: 'grabbing' }
                            }}
                        >
                            <ListItemIcon sx={{ minWidth: 32 }}>
                                {field.icon}
                            </ListItemIcon>
                            <ListItemText 
                                primary={field.name}
                                primaryTypographyProps={{ fontSize: '0.95rem' }}
                            />
                            <Chip 
                                label={field.type} 
                                size="small" 
                                variant="outlined"
                                sx={{ fontSize: '0.75rem' }}
                            />
                        </ListItem>
                    ))}
                </List>
            </Box>
        </Paper>
    );

    const renderVisualizationCanvas = () => (
        <Paper sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
                <Toolbar variant="dense" sx={{ minHeight: 48, px: 2 }}>
                    <Typography variant="h6" sx={{ flex: 1, fontSize: '1.2rem' }}>
                        Visualization Canvas
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="Run Query">
                            <IconButton size="small" color="primary">
                                <RunIcon />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Save Visualization">
                            <IconButton size="small">
                                <SaveIcon />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Share">
                            <IconButton size="small">
                                <ShareIcon />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Fullscreen">
                            <IconButton size="small">
                                <FullscreenIcon />
                            </IconButton>
                        </Tooltip>
                    </Box>
                </Toolbar>
            </AppBar>

            <Box sx={{ flex: 1, p: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {selectedFields.length === 0 ? (
                    <Box sx={{ textAlign: 'center', color: 'text.secondary' }}>
                        <ChartIcon sx={{ fontSize: 64, mb: 2, opacity: 0.5 }} />
                        <Typography variant="h6" sx={{ mb: 1, fontSize: '1.3rem' }}>
                            Drag fields here to create visualizations
                        </Typography>
                        <Typography sx={{ fontSize: '1rem' }}>
                            Select data fields from the left panel and chart types from the right panel
                        </Typography>
                    </Box>
                ) : (
                    <Box sx={{ width: '100%', height: '100%', bgcolor: 'grey.50', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography variant="h6" color="text.secondary" sx={{ fontSize: '1.2rem' }}>
                            📊 {chartTypes.find(c => c.value === chartType)?.label} Preview
                        </Typography>
                    </Box>
                )}
            </Box>
        </Paper>
    );

    const renderConfigurationPanel = () => (
        <Paper sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <Box sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
                <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)} variant="fullWidth">
                    <Tab label="Chart" icon={<ChartIcon fontSize="small" />} sx={{ fontSize: '0.9rem' }} />
                    <Tab label="Query" icon={<FilterIcon fontSize="small" />} sx={{ fontSize: '0.9rem' }} />
                    <Tab label="Style" icon={<PaletteIcon fontSize="small" />} sx={{ fontSize: '0.9rem' }} />
                </Tabs>
            </Box>

            <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
                {activeTab === 0 && (
                    <Box>
                        <Typography variant="subtitle1" sx={{ mb: 2, fontSize: '1.1rem' }}>Chart Configuration</Typography>
                        
                        <FormControl fullWidth sx={{ mb: 2 }}>
                            <InputLabel>Chart Type</InputLabel>
                            <Select
                                value={chartType}
                                onChange={(e) => setChartType(e.target.value)}
                                label="Chart Type"
                            >
                                {chartTypes.map(type => (
                                    <MenuItem key={type.value} value={type.value}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            {type.icon}
                                            {type.label}
                                        </Box>
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <Typography variant="subtitle2" sx={{ mb: 1, fontSize: '1rem' }}>Selected Fields</Typography>
                        <Box sx={{ mb: 2 }}>
                            {selectedFields.length === 0 ? (
                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.95rem' }}>
                                    No fields selected
                                </Typography>
                            ) : (
                                selectedFields.map((field, index) => (
                                    <Chip
                                        key={index}
                                        label={field.name}
                                        onDelete={() => {
                                            setSelectedFields(prev => prev.filter((_, i) => i !== index));
                                        }}
                                        sx={{ mr: 1, mb: 1, fontSize: '0.9rem' }}
                                    />
                                ))
                            )}
                        </Box>
                    </Box>
                )}

                {activeTab === 1 && (
                    <Box>
                        <Typography variant="subtitle1" sx={{ mb: 2, fontSize: '1.1rem' }}>Visual Query Builder</Typography>
                        
                        <Button
                            startIcon={<AddIcon />}
                            onClick={handleAddFilter}
                            variant="outlined"
                            size="small"
                            sx={{ mb: 2, fontSize: '0.9rem' }}
                        >
                            Add Filter
                        </Button>

                        {queryBuilder.filters.map((filter, index) => (
                            <Card key={index} sx={{ mb: 2, p: 2 }}>
                                <Grid container spacing={2} alignItems="center">
                                    <Grid item xs={3}>
                                        <FormControl fullWidth size="small">
                                            <InputLabel>Field</InputLabel>
                                            <Select
                                                value={filter.field}
                                                onChange={(e) => {
                                                    const newFilters = [...queryBuilder.filters];
                                                    newFilters[index].field = e.target.value;
                                                    setQueryBuilder(prev => ({ ...prev, filters: newFilters }));
                                                }}
                                                label="Field"
                                            >
                                                {dataFields.map(field => (
                                                    <MenuItem key={field.name} value={field.name}>
                                                        {field.name}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={3}>
                                        <FormControl fullWidth size="small">
                                            <InputLabel>Operator</InputLabel>
                                            <Select
                                                value={filter.operator}
                                                onChange={(e) => {
                                                    const newFilters = [...queryBuilder.filters];
                                                    newFilters[index].operator = e.target.value;
                                                    setQueryBuilder(prev => ({ ...prev, filters: newFilters }));
                                                }}
                                                label="Operator"
                                            >
                                                <MenuItem value="=">=</MenuItem>
                                                <MenuItem value="!=">!=</MenuItem>
                                                <MenuItem value=">">&gt;</MenuItem>
                                                <MenuItem value="<">&lt;</MenuItem>
                                                <MenuItem value="contains">Contains</MenuItem>
                                            </Select>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={4}>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            label="Value"
                                            value={filter.value}
                                            onChange={(e) => {
                                                const newFilters = [...queryBuilder.filters];
                                                newFilters[index].value = e.target.value;
                                                setQueryBuilder(prev => ({ ...prev, filters: newFilters }));
                                            }}
                                        />
                                    </Grid>
                                    <Grid item xs={2}>
                                        <IconButton
                                            size="small"
                                            onClick={() => handleRemoveFilter(index)}
                                            color="error"
                                        >
                                            ×
                                        </IconButton>
                                    </Grid>
                                </Grid>
                            </Card>
                        ))}

                        <Typography variant="subtitle2" sx={{ mt: 2, mb: 1, fontSize: '1rem' }}>Aggregations</Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {aggregationFunctions.map(func => (
                                <Chip
                                    key={func}
                                    label={func}
                                    variant="outlined"
                                    size="small"
                                    sx={{ fontSize: '0.85rem' }}
                                />
                            ))}
                        </Box>
                    </Box>
                )}

                {activeTab === 2 && (
                    <Box>
                        <Typography variant="subtitle1" sx={{ mb: 2, fontSize: '1.1rem' }}>Style & Formatting</Typography>
                        
                        <FormControlLabel
                            control={<Switch />}
                            label={<span style={{ fontSize: '1rem' }}>Show Data Labels</span>}
                            sx={{ mb: 2 }}
                        />
                        
                        <FormControlLabel
                            control={<Switch />}
                            label={<span style={{ fontSize: '1rem' }}>Enable Animation</span>}
                            sx={{ mb: 2 }}
                        />
                        
                        <FormControlLabel
                            control={<Switch />}
                            label={<span style={{ fontSize: '1rem' }}>Show Grid Lines</span>}
                            sx={{ mb: 2 }}
                        />

                        <TextField
                            fullWidth
                            label="Chart Title"
                            variant="outlined"
                            size="small"
                            sx={{ mb: 2 }}
                        />

                        <TextField
                            fullWidth
                            label="X-Axis Label"
                            variant="outlined"
                            size="small"
                            sx={{ mb: 2 }}
                        />

                        <TextField
                            fullWidth
                            label="Y-Axis Label"
                            variant="outlined"
                            size="small"
                        />
                    </Box>
                )}
            </Box>
        </Paper>
    );

    const renderDataTable = () => (
        <Paper sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '1.2rem' }}>
                    <TableIcon />
                    Raw Data
                </Typography>
            </Box>
            <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
                <Typography color="text.secondary" sx={{ fontSize: '1rem' }}>
                    Data table will appear here when connected to a data source
                </Typography>
            </Box>
        </Paper>
    );

    const renderCollaborativeWhiteboard = () => (
        <Paper sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '1.2rem' }}>
                    <CollabIcon />
                    Collaborative Whiteboard
                </Typography>
            </Box>
            <Box sx={{ flex: 1, overflow: 'auto', p: 2, bgcolor: 'grey.50' }}>
                <Typography color="text.secondary" sx={{ fontSize: '1rem' }}>
                    🎨 Interactive whiteboard for team collaboration coming soon!
                </Typography>
            </Box>
        </Paper>
    );

    return (
        <Box sx={{ height: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {/* Advanced Mode Toolbar */}
            <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
                <Toolbar sx={{ minHeight: 56 }}>
                    <Typography variant="h6" sx={{ flex: 1, fontSize: '1.3rem' }}>
                        🔬 Advanced Mode
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button
                            startIcon={<CollabIcon />}
                            onClick={() => setWhiteboardOpen(!whiteboardOpen)}
                            variant={whiteboardOpen ? "contained" : "outlined"}
                            size="small"
                            sx={{ fontSize: '0.9rem' }}
                        >
                            Whiteboard
                        </Button>
                        <Button
                            startIcon={<TableIcon />}
                            onClick={() => setPanels(prev => ({
                                ...prev,
                                dataTable: { ...prev.dataTable, visible: !prev.dataTable.visible }
                            }))}
                            variant={panels.dataTable.visible ? "contained" : "outlined"}
                            size="small"
                            sx={{ fontSize: '0.9rem' }}
                        >
                            Data Table
                        </Button>
                        <Button
                            startIcon={<AIIcon />}
                            variant="outlined"
                            size="small"
                            sx={{ fontSize: '0.9rem' }}
                        >
                            AI Assistant
                        </Button>
                    </Box>
                </Toolbar>
            </AppBar>

            {/* Main Layout */}
            <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
                {/* Data Fields Panel */}
                {panels.dataFields.visible && (
                    <Box sx={{ width: panels.dataFields.width, borderRight: '1px solid', borderColor: 'divider' }}>
                        {renderDataFieldsPanel()}
                    </Box>
                )}

                {/* Main Content Area */}
                <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    {/* Visualization Canvas */}
                    <Box sx={{ flex: whiteboardOpen ? 0.5 : 1, borderBottom: whiteboardOpen ? '1px solid' : 'none', borderColor: 'divider' }}>
                        {renderVisualizationCanvas()}
                    </Box>

                    {/* Collaborative Whiteboard */}
                    {whiteboardOpen && (
                        <Box sx={{ flex: 0.5 }}>
                            {renderCollaborativeWhiteboard()}
                        </Box>
                    )}

                    {/* Data Table */}
                    {panels.dataTable.visible && (
                        <Box sx={{ height: 200, borderTop: '1px solid', borderColor: 'divider' }}>
                            {renderDataTable()}
                        </Box>
                    )}
                </Box>

                {/* Configuration Panel */}
                {panels.config.visible && (
                    <Box sx={{ width: panels.config.width, borderLeft: '1px solid', borderColor: 'divider' }}>
                        {renderConfigurationPanel()}
                    </Box>
                )}
            </Box>
        </Box>
    );
};

export default AdvancedMode;
