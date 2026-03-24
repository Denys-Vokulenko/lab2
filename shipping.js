import { polarExpressData } from "./mock_data.js";
import { createTitle } from "./helper.js";

const mainContainer = document.querySelector("main");
const branches = polarExpressData.branches;

const branchesTitle = createTitle("Our Branches");
mainContainer.appendChild(branchesTitle);

const branchesTable = document.createElement("table");
branchesTable.style.width = "100%";
branchesTable.style.borderCollapse = "collapse";
branchesTable.style.marginBottom = "50px";

const branchesThead = document.createElement("thead");
const branchesHeaderRow = document.createElement("tr");
const branchesHeaders = ["City", "Country", "Address", "Phone", "Email"];

branchesHeaders.forEach(headerText => {
    const th = document.createElement("th");
    th.textContent = headerText;
    th.style.border = "1px solid #ccc";
    th.style.padding = "10px";
    th.style.backgroundColor = "#f5f5f5";
    th.style.textAlign = "left";
    branchesHeaderRow.appendChild(th);
});

branchesThead.appendChild(branchesHeaderRow);
branchesTable.appendChild(branchesThead);

const branchesTbody = document.createElement("tbody");

branches.forEach(branch => {
    const tr = document.createElement("tr");
    const keys = ["city", "country", "address", "phone", "email"];
    
    keys.forEach(key => {
        const td = document.createElement("td");
        td.textContent = branch[key];
        td.style.border = "1px solid #ccc";
        td.style.padding = "10px";
        tr.appendChild(td);
    });
    
    branchesTbody.appendChild(tr);
});

branchesTable.appendChild(branchesTbody);
mainContainer.appendChild(branchesTable);