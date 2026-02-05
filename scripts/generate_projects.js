import fs from 'fs'
const n = 5000
const statuses = ['Active','Planned','Completed','On Hold']
const arr = []
for(let i=1;i<=n;i++){
  const lat = parseFloat((8 + ((i*37)%2700)/100).toFixed(6))
  const lon = parseFloat((68 + ((i*97)%2900)/100).toFixed(6))
  const status = statuses[i % statuses.length]
  const year = 2023 + (i % 3)
  const month = String((i % 12) + 1).padStart(2,'0')
  const day = String((i % 28) + 1).padStart(2,'0')
  arr.push({
    id: i,
    projectName: `Project ${i}`,
    latitude: lat,
    longitude: lon,
    status,
    lastUpdated: `${year}-${month}-${day}`
  })
}
fs.writeFileSync('src/data/projects.json', JSON.stringify(arr, null, 2))
console.log('written', n, 'projects to src/data/projects.json')
