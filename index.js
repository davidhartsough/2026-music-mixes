const list = document.getElementById("list");

// https://docs.google.com/spreadsheets/d/1l73yHILlDH3go8bFitappaFmZc2H6Hk2Rgzenliu8N8/edit?resourcekey=&gid=551330639#gid=551330639
const sheetId = "1l73yHILlDH3go8bFitappaFmZc2H6Hk2Rgzenliu8N8";
const ssURL = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&headers=1`;

function getMixes(rows) {
  const mixes = [];
  for (const row of rows) {
    const [_date, _email, name, link] = row.c.map(({ v }) => v);
    mixes.push({ name, link });
  }
  return mixes;
}

async function getSpreadSheet() {
  const resp = await fetch(ssURL);
  const jsonTxt = await resp.text();
  const json = JSON.parse(jsonTxt.slice(47, -2));
  return getMixes(json.table.rows);
}

async function render() {
  list.innerHTML = "";
  const items = await getSpreadSheet();
  items.forEach(({ name, link }) => {
    const listItem = document.createElement("li");
    listItem.innerHTML = `<a href="${link}" target="_blank">${name}</a>`;
    list.appendChild(listItem);
  });
}

render()
  .then(console.log)
  .catch((err) => {
    list.innerHTML = `
  <p>
  WOMP. Error. Something went wrong. 
  <br /> 
  Whine to Dave until he fixes it. And show him this:
  </p>
  <p>${err}</p>`;
  });
