// Export/import helpers. No backend — everything happens in the browser.

function escapeCsv(value) {
  const str = String(value ?? '')
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function transactionsToCsv(transactions) {
  const header = ['id', 'type', 'amount', 'category', 'note', 'date']
  const rows = transactions.map((t) =>
    [t.id, t.type, t.amount, t.category, t.note || '', t.date].map(escapeCsv).join(',')
  )
  return [header.join(','), ...rows].join('\n')
}

export function downloadFile(filename, content, mime = 'text/plain') {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function exportCsv(transactions) {
  const stamp = new Date().toISOString().slice(0, 10)
  downloadFile(`saku-transactions-${stamp}.csv`, transactionsToCsv(transactions), 'text/csv')
}

export function exportJson(data) {
  const stamp = new Date().toISOString().slice(0, 10)
  downloadFile(`saku-backup-${stamp}.json`, JSON.stringify(data, null, 2), 'application/json')
}

export function readJsonFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        resolve(JSON.parse(reader.result))
      } catch (err) {
        reject(err)
      }
    }
    reader.onerror = reject
    reader.readAsText(file)
  })
}
