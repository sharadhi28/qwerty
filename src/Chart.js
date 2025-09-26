import React, { useEffect, useState, useCallback } from 'react';
import { Box, Container, Typography } from '@mui/material';
import { 
    AppHeader, 
    DesignTab, 
    ViewTab, 
    AnalyticsTab,
    ChatBotTab,
    AILoadingScreen,
    IntelligenceDashboard
} from './components';
import CommandPalette from './components/CommandPalette';
import AdvancedMode from './components/AdvancedMode';
import OmniSearchBar from './components/OmniSearchBar';
import { TABS, ENDPOINTS, MESSAGES } from './constants/appConstants';
import useDataManager from './hooks/useDataManager';

const Chart = ({ themeMode, toggleTheme }) => {
    const {
        state,
        setState,
        isGraphicWalkerReady,
        setIsGraphicWalkerReady,
        isLoading,
        setIsLoading,
        fetchData,
        handleDatasetChange,
        processExcelData,
        processStoredProcedureData
    } = useDataManager();

    const [experienceMode, setExperienceMode] = useState('simple');
    const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
    const [showAdvancedMode, setShowAdvancedMode] = useState(false);

    useEffect(() => {
        fetchData(ENDPOINTS.DATASET);
    }, [fetchData]);

    useEffect(() => {
        if (state.activeTab === TABS.VIEW) {
            fetchData(ENDPOINTS.DASHBOARD);
        }
    }, [state.activeTab, fetchData]);

    const loadDataset = useCallback(async (datasetName, options = { updateSelection: false }) => {
        if (!datasetName) return null;

        const selectedDatasetObj = state.datasets.items.find(
            dataset => dataset.datasetName === datasetName
        );

        if (!selectedDatasetObj) {
            throw new Error('Selected dataset not found');
        }

        setIsLoading(true);

        try {
            const processedData = selectedDatasetObj.isItFromExcel
                ? await processExcelData(selectedDatasetObj)
                : await processStoredProcedureData(selectedDatasetObj);

            setState(prev => ({
                ...prev,
                gwData: processedData,
                selectedDataset: options.updateSelection ? datasetName : prev.selectedDataset,
            }));

            return processedData;
        } finally {
            setIsLoading(false);
        }
    }, [state.datasets.items, processExcelData, processStoredProcedureData, setIsLoading, setState]);

    const handleTabChange = (newTab) => {
        setState(prev => ({ ...prev, activeTab: newTab }));
    };

    const handleExperienceModeChange = (newMode) => {
        setExperienceMode(newMode);
        if (newMode === 'simple') {
            setState(prev => ({ ...prev, activeTab: TABS.INTELLIGENCE }));
            setShowAdvancedMode(false);
        }
    };

    // Command Palette handlers
    const handleOpenCommandPalette = (initialQuery = '') => {
        setCommandPaletteOpen(true);
    };

    const handleCommandSelect = (command) => {
        console.log('Command selected:', command);
        
        switch (command.action) {
            case 'dashboard':
                setState(prev => ({ ...prev, activeTab: TABS.DESIGN }));
                break;
            case 'advanced':
                setShowAdvancedMode(true);
                setExperienceMode('advanced');
                break;
            case 'import':
                handleUploadFile();
                break;
            case 'analyze-trends':
                setState(prev => ({ ...prev, activeTab: TABS.WIDGETS }));
                break;
            case 'anomalies':
                setState(prev => ({ ...prev, activeTab: TABS.INTELLIGENCE }));
                break;
            default:
                console.log('Unhandled command:', command.action);
        }
        
        setCommandPaletteOpen(false);
    };

    // Global keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (event) => {
            // Cmd+K or Ctrl+K to open command palette
            if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
                event.preventDefault();
                setCommandPaletteOpen(true);
            }
            
            // Cmd+/ or Ctrl+/ handled by OmniSearchBar
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Add handlers for quick actions
    const handleAddDataset = () => {
        // This would trigger dataset creation modal/dialog
        console.log('Add dataset clicked');
        // You can implement a modal here or navigate to dataset creation
    };

    const handleUploadFile = () => {
        // This would trigger file upload
        console.log('Upload file clicked');
        // You can implement file upload logic here
    };

    const handleDashboardAction = async (dashboard, action) => {
        if (action === 'view') {
            setState(prev => ({
                ...prev,
                dashboard: { ...prev.dashboard, selected: dashboard }
            }));
            
            // Load dashboard data
            try {
                await loadDataset(dashboard.datasetName, { updateSelection: true });
            } catch (error) {
                console.error('Error loading dashboard data:', error);
            }
        } else if (action === 'delete') {
            if (window.confirm(`Are you sure you want to delete "${dashboard.dashboardName}"?`)) {
                try {
                    const response = await fetch(`${ENDPOINTS.DASHBOARD_DELETE}/${encodeURIComponent(dashboard.dashboardName)}`, {
                        method: 'DELETE'
                    });
                    
                    if (response.ok) {
                        alert('Dashboard deleted successfully');
                        fetchData(ENDPOINTS.DASHBOARD); // Refresh the list
                    } else {
                        const error = await response.json();
                        alert(error.error || 'Failed to delete dashboard');
                    }
                } catch (error) {
                    console.error('Error deleting dashboard:', error);
                    alert('Failed to delete dashboard');
                }
            }
        }
    };

    const resetDashboardView = () => {
        setState(prev => ({
            ...prev,
            dashboard: { ...prev.dashboard, selected: null }
        }));
    };

    const refreshDashboards = () => {
        fetchData(ENDPOINTS.DASHBOARD);
    };

    // Loading state
    if (state.datasets.loading) {
        return (
            <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
                <AppHeader 
                    themeMode={themeMode} 
                    toggleTheme={toggleTheme}
                    experienceMode={experienceMode}
                    onModeChange={handleExperienceModeChange}
                    activeTab={state.activeTab}
                    onTabChange={handleTabChange}
                    onAddDataset={handleAddDataset}
                    onUploadFile={handleUploadFile}
                    datasetCount={state.datasets.items.length}
                    dashboardCount={state.dashboard.items.length}
                />
                <AILoadingScreen message="Loading datasets and initializing workspace..." />
            </Box>
        );
    }

    // Error state
    if (state.datasets.error) {
        return (
            <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
                <AppHeader 
                    themeMode={themeMode} 
                    toggleTheme={toggleTheme}
                    experienceMode={experienceMode}
                    onModeChange={handleExperienceModeChange}
                    activeTab={state.activeTab}
                    onTabChange={handleTabChange}
                    onAddDataset={handleAddDataset}
                    onUploadFile={handleUploadFile}
                    datasetCount={state.datasets.items.length}
                    dashboardCount={state.dashboard.items.length}
                />
                <Container maxWidth="xl" sx={{ py: 4 }}>
                    <Box sx={{ textAlign: 'center', py: 8 }}>
                        <Typography variant="h6" color="error" gutterBottom>
                            {MESSAGES.ERROR}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {state.datasets.error.message || MESSAGES.FETCH_ERROR}
                        </Typography>
                    </Box>
                </Container>
            </Box>
        );
    }

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
            <AppHeader 
                themeMode={themeMode} 
                toggleTheme={toggleTheme}
                experienceMode={experienceMode}
                onModeChange={handleExperienceModeChange}
                activeTab={state.activeTab}
                onTabChange={handleTabChange}
                onAddDataset={handleAddDataset}
                onUploadFile={handleUploadFile}
                datasetCount={state.datasets.items.length}
                dashboardCount={state.dashboard.items.length}
            />

            {/* Omni-Search Bar - Centered below header */}
            <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                p: 3,
                background: (theme) =>
                    theme.palette.mode === 'light'
                        ? 'linear-gradient(135deg, rgba(25,118,210,0.02) 0%, rgba(156,39,176,0.03) 100%)'
                        : 'linear-gradient(135deg, rgba(144,202,249,0.05) 0%, rgba(206,147,216,0.05) 100%)'
            }}>
                <OmniSearchBar 
                    onCommandSelect={handleCommandSelect}
                    onOpenCommandPalette={handleOpenCommandPalette}
                />
            </Box>

            {/* Command Palette */}
            <CommandPalette
                open={commandPaletteOpen}
                onClose={() => setCommandPaletteOpen(false)}
            />

            <Container 
                maxWidth="xl" 
                sx={{ 
                    py: state.activeTab === TABS.INTELLIGENCE ? 0 : 4,
                    px: state.activeTab === TABS.INTELLIGENCE ? 0 : 3,
                    minHeight: 'calc(100vh - 200px)'
                }}
            >
                {showAdvancedMode ? (
                    <AdvancedMode 
                        data={state.gwData}
                        onSaveVisualization={(config) => {
                            console.log('Saving visualization:', config);
                        }}
                    />
                ) : experienceMode === 'simple' ? (
                    <IntelligenceDashboard />
                ) : (
                    <Box sx={{ width: '100%' }}>
                        {state.activeTab === TABS.INTELLIGENCE && (
                            <IntelligenceDashboard />
                        )}

                        {state.activeTab === TABS.DESIGN && (
                            <DesignTab
                                datasets={state.datasets.items}
                                selectedDataset={state.selectedDataset}
                                onDatasetChange={handleDatasetChange}
                                gwData={state.gwData}
                                isGraphicWalkerReady={isGraphicWalkerReady}
                                onGraphicWalkerReady={setIsGraphicWalkerReady}
                                isLoading={isLoading}
                                setIsLoading={setIsLoading}
                                onRefreshDashboards={refreshDashboards}
                                onLoadDataset={loadDataset}
                            />
                        )}

                        {state.activeTab === TABS.VIEW && (
                            <ViewTab
                                dashboards={state.dashboard.items}
                                loading={state.dashboard.loading}
                                error={state.dashboard.error}
                                selectedDashboard={state.dashboard.selected}
                                gwData={state.gwData}
                                onDashboardAction={handleDashboardAction}
                                onBackToList={resetDashboardView}
                            />
                        )}

                        {state.activeTab === TABS.WIDGETS && (
                            <AnalyticsTab
                                analytics={state.analytics}
                                selectedDataset={state.selectedDataset}
                            />
                        )}

                        {state.activeTab === TABS.CHATBOT && (
                            <ChatBotTab
                                datasets={state.datasets.items}
                                selectedDataset={state.selectedDataset}
                                gwData={state.gwData}
                            />
                        )}
                    </Box>
                )}
            </Container>
        </Box>
    );
};

export default Chart;