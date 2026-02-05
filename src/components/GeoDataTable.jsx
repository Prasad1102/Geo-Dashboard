import React, { useMemo } from 'react'
import { DataGrid } from '@mui/x-data-grid'

export default function GeoDataTable({ projects, selectedProjectId, setSelectedProjectId }) {
  const columns = useMemo(() => [
    { field: 'projectName', headerName: 'Project', flex: 1, sortable: true },
    { field: 'latitude', headerName: 'Latitude', width: 140, type: 'number' },
    { field: 'longitude', headerName: 'Longitude', width: 140, type: 'number' },
    { field: 'status', headerName: 'Status', width: 140 }
  ], [])

  const rows = useMemo(() => projects, [projects])

  return (
    <div style={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSizeOptions={[10, 25, 50]}
        initialState={{ pagination: { paginationModel: { pageSize: 25 } } }}
        pagination
        rowCount={rows.length}
        getRowId={(row) => row.id}
        onRowClick={(params) => setSelectedProjectId(params.id)}
        selectionModel={selectedProjectId ? [selectedProjectId] : []}
        disableColumnFilter={false}
        disableColumnMenu={false}
        density="compact"
        sx={{
          height: '65vh',
          color: '#333',
          '& .MuiDataGrid-columnHeaders': {
            position: 'sticky',
            top: 0,
            zIndex: 2,
            backgroundColor: '#fff'
          },
          '& .MuiDataGrid-virtualScroller': {
            backgroundColor: '#fff'
          }
        }}
      />
    </div>
  )
}
