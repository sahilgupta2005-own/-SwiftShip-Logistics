// Python creates data.js. The browser only displays results and filters rows.
const $ = selector => document.querySelector(selector)
const dlg = $("dialog")
const stats = data.stats
const fields = ["carrier", "tier", "kind"]
const labels = ["All carriers", "All tiers", "All exceptions"]

function escapeText(value) {
    return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
}

function card(label, value, note) {
    return `<div class="card">${label}<b>${value}</b><small>${note}</small></div>`
}

$("#count").textContent = data.quarantine.length
$("#metrics").innerHTML =
    card("Total at risk", stats.total, data.cases.length + " exceptions") +
    card("SLA breach rate", stats.rate, stats.late + " of " + stats.active + " active orders") +
    card("Overcharges", stats.over, "Invoices flagged") +
    card("Quarantined", data.quarantine.length, "Records to correct")

function chart(title, totals) {
    let html = "<article><h2>" + title + "</h2>"
    // Use the relative size of each amount only to draw the bars.
    const numbers = Object.values(totals).map(v => Number(v.replace(/[$,]/g, "")))
    const largest = Math.max(1, ...numbers)
    Object.entries(totals).forEach(([name, amount], index) => {
        const width = 100 * numbers[index] / largest
        html += `<div class="bar">${escapeText(name)}<div class="track">
            <div style="width:${width}%"></div></div><b>${amount}</b></div>`
    })
    return html + "</article>"
}
$("#breakdown").innerHTML = chart("Risk by exception", stats.types) + chart("Risk by carrier", stats.carriers)

fields.forEach((field, index) => {
    const select = document.createElement("select")
    select.setAttribute("aria-label", labels[index])
    select.add(new Option(labels[index], ""))
    const values = new Set(data.cases.map(row => row[field]))
    for (const value of values) select.add(new Option(value, value))
    select.onchange = render
    $("#filters").append(select)
})

const filters = document.querySelectorAll("select")
function home() {
    for (const filter of filters) filter.value = ""
    render()
}

function render() {
    $("#rows").innerHTML = ""
    let count = 0
    for (const row of data.cases) {
        const matches = fields.every((field, i) => !filters[i].value || filters[i].value === row[field])
        if (!matches) continue
        const tr = document.createElement("tr")
        const color = Object.keys(stats.types).indexOf(row.kind)
        tr.innerHTML = `<td><button>${row.order}</button></td><td>${row.carrier}</td>
            <td>${row.tier}</td><td><i class="t${color}">${row.kind}</i></td>
            <td>${row.why}</td><td>${row.money}</td>`
        tr.onclick = () => details(row)
        $("#rows").append(tr)
        count++
    }
    $("#num").textContent = count
    if (!count) $("#rows").innerHTML = '<tr><td colspan="6">No matches. Try clearing a filter.</td></tr>'
}

function details(row) {
    $("#title").textContent = row.order + " · " + row.kind + " · " + row.money
    $("#body").textContent = row.why + " " + row.ref
    const group = data.groups[row.order]
    const sources = {"ERP order": group.orders, "Tracking · UTC": group.events, "Invoices · UTC": group.bills}
    const panel = document.createElement("div")
    panel.className = "evidence"
    for (const [name, rows] of Object.entries(sources)) {
        const records = rows.map(item => Object.entries(item).map(([k,v]) => k + ": " + v).join("\n"))
        panel.innerHTML += `<article><b>${name}</b><pre>${escapeText(records.join("\n\n") || "No matching record")}</pre></article>`
    }
    $("#body").append(panel)
    dlg.showModal()
}

function quarantine() {
    $("#title").textContent = "Quarantined records"
    $("#body").innerHTML = ""
    for (const [source, reason, raw] of data.quarantine) {
        $("#body").innerHTML += `<article><b>${source} · ${escapeText(reason)}</b><pre>${escapeText(raw)}</pre></article>`
    }
    dlg.showModal()
}
render()
