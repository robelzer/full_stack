let students = [];
let nextId = 1;
 
const form = document.getElementById("student-form");
const body = document.getElementById("student-body");
const summary = document.getElementById("summary");
 
// A rule written by a human (we will replace it with ML on Day 4)
function ruleStatus(s) {
  return (s.attendance < 75 || s.previous < 50) ? "At risk" : "On track";
}
 
function cell(text) {
  const td = document.createElement("td");
  td.textContent = text;            // textContent is safe (no XSS)
  return td;
}
 
function render() {
  body.innerHTML = "";
  students.forEach(function (s) {
    const tr = document.createElement("tr");
    const status = cell(ruleStatus(s));
    status.className = status.textContent === "At risk" ? "risk" : "ok";
 
    const actions = document.createElement("td");
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "danger";
    del.onclick = function () {
      students = students.filter(function (x) { return x.id !== s.id; });
      render();
    };
    actions.append(del);
 
    tr.append(cell(s.name), cell(s.hours), cell(s.attendance + "%"),
              cell(s.previous), status, actions);
    body.append(tr);
  });
 
  const total = students.length;
  let sum = 0;
  students.forEach(function (s) { sum += s.previous; });
  const avg = total ? sum / total : 0;
  summary.textContent = total + " students, average previous score: " +
                        avg.toFixed(1);
}
 
form.addEventListener("submit", function (e) {
  e.preventDefault();               // stop the page reload
  students.push({
    id: nextId++,
    name: document.getElementById("f-name").value.trim(),
    hours: Number(document.getElementById("f-hours").value),
    attendance: Number(document.getElementById("f-att").value),
    previous: Number(document.getElementById("f-prev").value),
  });
  form.reset();
  render();
});
 
render();
