let classes = {

    "9th Boys":[
    "Ali Ahmad Farid",
    "Naveed Latif",
    "Adil Badshah",
    "Muhammad Aliyan",
    "Hasnain Ahmad",
    "Rayan",
    "Muhammad Junaid",
    "Muhammad Faiz",
    "Mahad",
    "Muhammad Aryan Adnan",
    "Muhammad Hashir",
    "Ahmad Bari",
    "Rao Ahsan",
    "Muhammad Moeed",
    "Muhammad Umar Rabbani",
    "Muhammad Hamdan",
    "Aryan Usman",
    "Hamad",
    "Noor Murtaza",
    "Muhammad Abdullah Falak",
    "Muhammad Talah",
    "Ikrash",
    "Muhammad Suleman Zia",
    "Muhammad Sohaib",
    "Muhammad Awwab",
    "Muhammad Muslim Khan",
    "Muhammad Ibrahim",
    "Muhammad Shahriyar",
    "Muhammad Mustajab Hasan",
    "Muhammad Umar Farooq"
    ],

    "9th Girls":[
    "Maha Maryam",
    "Abeera Saqib",
    "Meerab Adnan",
    "Aiza Usman",
    "Amna",
    "Mishal Muzammil",
    "Arooj Fatima",
    "Hafsa Malik",
    "Zainab Ali",
    "Abeera Adnan",
    "Sadia Noor",
    "Hadia Anam",
    "Ayesha Yusuf",
    "Zahra Batul",
    "Aimal Midha",
    "Tahreem Fatima",
    "Zahra Bilal",
    "Mahaddam Zainab",
    "Amna Usman",
    "Yashfa Latif",
    "Zainab Iman"
    ],

    "10th Boys":[
    "Abdullah Maaz",
    "Abdul Sattar",
    "M Ayyan Nasir",
    "Mahad",
    "M Hassan",
    "Haider Ali",
    "Shahzain",
    "Muhammad",
    "Hassnain Abbas",
    "Zain Ali",
    "M Ahmad Shahzad",
    "M Hermain Shahid",
    "Noor Ul Hassan",
    "Faizan Murtaza",
    "M Umair",
    "M Saad",
    "Momin Ali Zahid",
    "Saif Ur Rehman",
    "M Talha",
    "M Hassan Abbas",
    "M Ali",
    "M Junaid Latif",
    "M Sudais Niazi",
    "Ahmad Rana",
    "Papu Khan",
    "Faizan Asmat",
    "Husni Farooq",
    "Haseeb Yousuf",
    "M Farhan Ashraf",
    "Usman",
    "M Ahmad Hameed",
    "M Bilal",
    "Abdullah",
    "Ayan Ahmad"
    ],

    "10th Girls":[
    "Afshan Bibi",
    "Alishba Shahzad",
    "Amna Abbas",
    "Amna Ismail",
    "Aqsa Gulzar",
    "Areesha Hidayat",
    "Arfa Khalil",
    "Ariba Nawaz",
    "Asia Bibi",
    "Ayesha Husnain",
    "Ayesha Naeem",
    "Ayesha Zia",
    "Eman Fatima",
    "Farheen Fatima",
    "Fatima Abbas",
    "Fiza Ijaz",
    "Fiza Noor",
    "Mahnoor",
    "Mahanil Fatima",
    "Maryam Saleemullah",
    "Mubashira Ijaz",
    "Noor Jameel",
    "Noor Ul Ain Naeem",
    "Rehma Riaz",
    "Rida Almas",
    "Romaisa Asghar",
    "Sabiha Fatima",
    "Samia Bibi",
    "Salma Riaz",
    "Wareesha Rauf",
    "Waniza Siddique",
    "Zainab Noor",
    "Zainab Saeed",
    "Zainab Zahra",
    "Zarmina",
    "Zunaira Yusuf"
    ]

};

let students = [];
let tests = [];
let currentClass = "";


function loadClass(){
    currentClass = classSelect.value;
    if(!currentClass) return;

    let saved = localStorage.getItem(currentClass);

    if(saved){
        let data = JSON.parse(saved);
        students = data.students;
        tests = data.tests;
    } else {
        students = classes[currentClass].map(n => ({ name: n, marks: [] }));
        tests = [];
    }

    area.style.display = "block";
    render();
}


function addTest(){
    let name = prompt("Test Name");
    let date = prompt("Date");
    let tm = prompt("T.M");
    if(!name) return;

    tests.push({ name, date, tm });
    students.forEach(s => s.marks.push("A"));

    saveData();
    render();
}


function addStudent(){
    let name = prompt("Student Name");
    if(name){
        students.push({ name, marks: tests.map(() => "A") });
        saveData();
        render();
    }
}


function deleteStudent(i){
    students.splice(i, 1);
    saveData();
    render();
}


function deleteTest(i){
    tests.splice(i, 1);
    students.forEach(s => s.marks.splice(i, 1));
    saveData();
    render();
}


function render(){
    head.innerHTML = "<th>Student Name</th>";

    tests.forEach((t, i) => {
        head.innerHTML += `
        <th>
        ${t.name}<br>
        Date : ${t.date}<br>
        T.M = ${t.tm}<br>
        <button class="delete" onclick="deleteTest(${i})">Delete</button>
        </th>`;
    });

    head.innerHTML += "<th>Action</th>";
    body.innerHTML = "";

    students.forEach((s, i) => {
        let row = `<tr><td>${s.name}</td>`;

        s.marks.forEach((m, j) => {
            row += `<td>
            <input value="${m}"
            class="${m=="A" ? 'absent' : ''}"
            onclick="if(this.value=='A'){this.value='';}"
            oninput="students[${i}].marks[${j}]=this.value;this.className=this.value=='A'?'absent':'';saveData();">
            </td>`;
        });

        row += `<td><button class="delete" onclick="deleteStudent(${i})">Delete</button></td></tr>`;
        body.innerHTML += row;
    });
}


function saveData(){
    if(!currentClass) return;
    localStorage.setItem(currentClass, JSON.stringify({ students, tests }));
}


// ===================== PDF =====================
function downloadPDF(){
    let doc = new jspdf.jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

    let pageWidth = doc.internal.pageSize.getWidth();

    // Title
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Physics Test Result - " + currentClass, pageWidth / 2, 15, { align: "center" });
    doc.setFont("helvetica", "normal");

    // Table header - har test ka naam, date, TM alag cell content
    // jsPDF autoTable multi-line ke liye array of arrays use karta hai
    let headRow = ["Student Name"];
    tests.forEach(t => {
        headRow.push(t.name + "\nDate= " + t.date + "\nT.M= " + t.tm);
    });

    let rows = students.map(s => [s.name, ...s.marks]);

    doc.autoTable({
        head: [headRow],
        body: rows,
        startY: 22,
        theme: "grid",           // <-- yeh line har column ke beech vertical line lagaegi
        styles: {
            fontSize: 10,
            cellPadding: 3,
            lineColor: [0, 0, 0],
            lineWidth: 0.3,
        },
        headStyles: {
            fillColor: [41, 128, 185],
            textColor: 255,
            fontStyle: "bold",
            halign: "center",
            valign: "middle",
            minCellHeight: 22,
            fontSize: 10,
        },
        bodyStyles: {
            halign: "center",
            valign: "middle",
        },
        columnStyles: {
            0: { halign: "left" }
        },
        didDrawPage: function(data) {
            if(data.pageNumber > 1){
                doc.setFontSize(16);
                doc.setFont("helvetica", "bold");
                doc.text("Physics Test Result - " + currentClass, pageWidth / 2, 15, { align: "center" });
                doc.setFont("helvetica", "normal");
            }
        },
        didParseCell: function(data){
            if(data.section === "body" && data.cell.raw == "A"){
                data.cell.styles.textColor = [255, 0, 0];
                data.cell.styles.fontStyle = "bold";
            }
        }
    });

    doc.save("Physics_Result.pdf");
}


// ===================== PNG =====================
function downloadPNG(){

    let wrapper = document.createElement("div");
    wrapper.style.background = "white";
    wrapper.style.padding = "20px";
    wrapper.style.width = "800px";
    wrapper.style.fontFamily = "Arial, sans-serif";
    wrapper.style.position = "fixed";
    wrapper.style.top = "-99999px";
    wrapper.style.left = "-99999px";
    document.body.appendChild(wrapper);

    // Title
    let titleEl = document.createElement("h2");
    titleEl.innerText = "Physics Test Result - " + currentClass;
    titleEl.style.textAlign = "center";
    titleEl.style.color = "#2878f0";
    titleEl.style.marginBottom = "15px";
    titleEl.style.fontSize = "22px";
    wrapper.appendChild(titleEl);

    // Table clone
    let tableClone = document.getElementById("resultTable").cloneNode(true);

    // Action th hata do
    let ths = tableClone.querySelectorAll("thead tr th");
    ths[ths.length - 1].remove();

    // Delete buttons header se hata do
    tableClone.querySelectorAll("thead button.delete").forEach(btn => btn.remove());

    // Har row se Action td hata do
    tableClone.querySelectorAll("tbody tr").forEach(row => {
        let tds = row.querySelectorAll("td");
        tds[tds.length - 1].remove();
    });

    // Input ko span mein convert karo
    tableClone.querySelectorAll("input").forEach(input => {
        let span = document.createElement("span");
        span.innerText = input.value;
        if(input.value == "A"){
            span.style.color = "red";
            span.style.fontWeight = "bold";
        }
        input.parentNode.replaceChild(span, input);
    });

    tableClone.style.width = "100%";
    tableClone.style.borderCollapse = "collapse";
    tableClone.style.fontSize = "14px";
    wrapper.appendChild(tableClone);

    let pageHeightPx = 1122 * 2;

    html2canvas(wrapper, { scale: 2, useCORS: true, scrollY: 0 }).then(canvas => {

        document.body.removeChild(wrapper);

        let totalH = canvas.height;
        let totalW = canvas.width;
        let pages = Math.ceil(totalH / pageHeightPx);

        function downloadPage(i){
            if(i >= pages) return;

            let sliceH = Math.min(pageHeightPx, totalH - i * pageHeightPx);

            let pageCanvas = document.createElement("canvas");
            pageCanvas.width = totalW;
            pageCanvas.height = sliceH;

            let ctx = pageCanvas.getContext("2d");
            ctx.fillStyle = "white";
            ctx.fillRect(0, 0, totalW, sliceH);
            ctx.drawImage(canvas, 0, i * pageHeightPx, totalW, sliceH, 0, 0, totalW, sliceH);

            let link = document.createElement("a");
            link.download = pages > 1
                ? "Physics_Result_Page" + (i + 1) + ".png"
                : "Physics_Result.png";
            link.href = pageCanvas.toDataURL("image/png");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setTimeout(() => downloadPage(i + 1), 500);
        }

        downloadPage(0);

    });
}
