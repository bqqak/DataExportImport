const input = document.querySelector('#getFile');
const tableWrap = document.querySelector('#tableWrap');
const debug = document.querySelector('#debug');

let currentData = [];
input.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        dynamicTyping: false,
        complete: (results) => {
            debug.textContent = `rows: ${results.data.length}\nerrors: ${results.errors.length}`
            if(results.errors.length) {
                console.log("PapaParse errors:", results.errors);
            }
            currentData = results.data;
            renderTable(results.data);
        }

    })
})

function renderTable(data) {
    
    tableWrap.innerHTML = "";
    if(!data || data.length === 0) {
        tableWrap.textContent = "No data";
        return;
    }
    const columns = Object.keys(data[0]);
    const table = document.createElement("table");
    table.border = 1;
    const thead = document.createElement('thead');
    const headRow = document.createElement('tr'); // first row
    for(const col of columns) {
        const th = document.createElement("th");
        th.textContent = col;
        headRow.appendChild(th);
    }
    thead.appendChild(headRow);
    table.appendChild(thead);
    const tbody = document.createElement('tbody');
    for(const row of data) {
        const newRow = document.createElement('tr');
        for(const key in row) {
            const td = document.createElement('td');
            td.textContent = row[key];
            newRow.appendChild(td);
        }
        tbody.appendChild(newRow);
    }
    table.appendChild(tbody);
    tableWrap.appendChild(table);
    console.log(data);
}

function downloadCSV() {
    const csv = Papa.unparse(currentData, {
        quotes: false,
        delimiter: ",",
        newline: "\r\n",
        skipEmptyLines: true,
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = "export.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}
const buttonExport = document.querySelector('#export');
buttonExport.addEventListener('click', downloadCSV);