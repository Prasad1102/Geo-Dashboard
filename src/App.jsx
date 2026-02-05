import React, { useState, useMemo } from 'react'
import { Container, Paper, Typography, Box } from '@mui/material'
import MapIcon from '@mui/icons-material/Map'
import useProjects from './hooks/useProjects'
import GeoDataTable from './components/GeoDataTable'
import MapView from './components/MapView'
import Filters from './components/Filters'

export default function App() {
  const {
    projects,
    rawProjectsCount,
    statuses,
    search,
    setSearch,
    statusFilter,
    setStatusFilter
  } = useProjects()

  const [selectedProjectId, setSelectedProjectId] = useState(null)

  const shownProjects = useMemo(() => projects, [projects])

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      <Box sx={{ bgcolor: 'primary.main', color: '#fff', px: 2, py: 1 }}>
        <Container maxWidth="xl" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6">Geo Dashboard</Typography>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="body2">Developer Prasad Shelke</Typography>
            <Typography variant="body2">Call: +91 8080398067</Typography>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Typography variant="h6" gutterBottom sx={{ mb: 1, color: '#333' }}>Geo Dashboard — {rawProjectsCount} projects</Typography>
        <Filters
          search={search}
          setSearch={setSearch}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          statuses={statuses}
        />

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
          <Paper sx={{ position: 'relative', width: '100%', bgcolor: '#ffffff', boxShadow: 3, borderRadius: 2, p: 2 }}>
            <Box sx={{ position: 'absolute', top: 12, left: 12, bgcolor: 'rgba(255,255,255,0.95)', borderRadius: 1, p: 0.5, display: 'flex', alignItems: 'center', gap: 1 }}>
              <MapIcon sx={{ color: '#1976d2', fontSize: 20 }} />
              <Typography variant="body2" sx={{ color: '#333' }}>Map</Typography>
            </Box>
            <Box sx={{ height: { xs: '40vh', md: '60vh' }, width: '100%' }}>
              <MapView
                projects={shownProjects}
                selectedProjectId={selectedProjectId}
                setSelectedProjectId={setSelectedProjectId}
              />
            </Box>
          </Paper>

          <Paper sx={{ width: '100%', bgcolor: '#ffffff', boxShadow: 3, borderRadius: 2, p: 2 }}>
            <Box sx={{ width: '100%' }}>
              <GeoDataTable
                projects={shownProjects}
                selectedProjectId={selectedProjectId}
                setSelectedProjectId={setSelectedProjectId}
              />
            </Box>
          </Paper>
        </Box>
      </Container>
    </Box>
  )
}
