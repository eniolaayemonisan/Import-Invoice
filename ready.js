const csvData = JSON.parse(localStorage.getItem('csvData'));
console.log("CSV data retrieved from localStorage:", csvData);

const tableHeader = document.getElementById('table-header');
const tableBody = document.getElementById('table-body');


csvData[0].forEach(header => {
    const th = document.createElement('th');
    th.textContent = header;
    tableHeader.appendChild(th);
});

csvData.slice(1).forEach(row => {
    const tr = document.createElement('tr');
    row.forEach(cell => {
        const td = document.createElement('td');
        td.textContent = cell;
        tr.appendChild(td);
    });
    tableBody.appendChild(tr);
});