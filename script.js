const sheetURL = "https://docs.google.com/spreadsheets/d/1a8tCj0VQNu--1JBvkA9z9ijij3W9eIE3/export?format=csv";

async function loadData() {
  const res = await fetch(sheetURL);
  const text = await res.text();
  const rows = text.split("\n").slice(1);

  let trades = 0, wins = 0, pnl = 0;

  rows.forEach(r => {
    const cols = r.split(",");
    if(cols.length > 7){
      trades++;
      let p = parseFloat(cols[7]);
      pnl += p;
      if(p > 0) wins++;
    }
  });

  document.getElementById("trades").innerText = trades;
  document.getElementById("winrate").innerText = ((wins/trades)*100).toFixed(1) + "%";
  document.getElementById("pnl").innerText = pnl.toFixed(0);

  drawChart(wins, trades-wins);
}

function drawChart(win, loss){
  new Chart(document.getElementById("chart"), {
    type: "doughnut",
    data: {
      labels: ["Win","Loss"],
      datasets: [{
        data: [win, loss]
      }]
    }
  });
}

function toggleTheme(){
  document.body.classList.toggle("dark");
}

loadData();
