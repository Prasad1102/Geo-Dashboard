import { useState, useMemo } from 'react'
import projectsData from '../data/projects.json'

export default function useProjects() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const statuses = useMemo(() => {
    const s = new Set(projectsData.map(p => p.status))
    return Array.from(s)
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return projectsData.filter(p => {
      if (statusFilter && p.status !== statusFilter) return false
      if (!q) return true
      return p.projectName.toLowerCase().includes(q)
    })
  }, [search, statusFilter])

  return {
    projects: filtered,
    rawProjectsCount: projectsData.length,
    statuses,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
  }
}
