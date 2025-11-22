

    let ArrayTaskItem = [];
    let EIndex = -1;

  
    function addTask() {
        let val = document.getElementById("task").value.trim();
        if (val === "") {
            return alert("fill the input box")
        };

        if (EIndex === -1) {
            ArrayTaskItem.push(val);           
        } else {
            ArrayTaskItem[EIndex] = val;

            EIndex = -1;
            document.getElementById("btn").innerText = "ADD +";
        }

        document.getElementById("task").value = "";

        save();
        show();
    }


    if (localStorage.getItem("todo")) {
        ArrayTaskItem = JSON.parse(localStorage.getItem("todo"));
        show();
    }

    function save() {
        localStorage.setItem("todo", JSON.stringify(ArrayTaskItem));
    }

 
    

    function show() {
        let ul = document.getElementById("list");
        ul.innerHTML = "";

        for (let i = 0; i < ArrayTaskItem.length; i++) {
            ul.innerHTML += `
                <li>
                    <input type="checkbox" id="ch" onclick="mark(${i})">

                    <span id="txt${i}">${ArrayTaskItem[i]}</span>

                    <button class="e-btn" onclick="edit(${i})">Edit</button>

                    <button class="d-btn" onclick="del(${i})">Delete</button>
                </li>
            `;
        }
    }


    

    function mark(i) {
        let txt = document.getElementById("txt" + i);
        txt.style.textDecoration =
            txt.style.textDecoration === "line-through"
            ? "none"
            : "line-through";
    }

 
    function edit(i) {
        document.getElementById("task").value = ArrayTaskItem[i];

        document.getElementById("btn").innerText = "UPDATE";
        
        EIndex = i;
    }

  
    function del(i) {
        ArrayTaskItem.splice(i, 1);
        save();
        show();
    }

