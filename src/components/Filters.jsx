import React from 'react'
import { TextField, FormControl, InputLabel, Select, MenuItem, Box } from '@mui/material'

export default function Filters({ search, setSearch, statusFilter, setStatusFilter, statuses }) {
  return (
    <Box sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center' }}>
      <TextField size="small" label="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
      <FormControl size="small" sx={{ minWidth: 160 }}>
        <InputLabel>Status</InputLabel>
        <Select label="Status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <MenuItem value="">All</MenuItem>
          {statuses.map(s => (
            <MenuItem key={s} value={s}>{s}</MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  )
}
