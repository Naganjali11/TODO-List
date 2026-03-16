let arr = JSON.parse(localStorage.getItem("tasks")) || [];

function display(){

    let todo="";

    for(let ind in arr){

        todo += `
        <div class="taskRow">

            <span>${arr[ind]}</span>

            <div class="buttons">
                <button class="edit" onclick="editTask(${ind})">Edit</button>
                <button class="delete" onclick="deleteTask(${ind})">Delete</button>
            </div>

        </div>
        `;
    }

    document.getElementById("ref").innerHTML = todo;

    localStorage.setItem("tasks", JSON.stringify(arr));
}

display();


function addTask(){

    let task = document.getElementById("taskInput").value;

    if(task == ""){
        alert("Please enter a task");
        return;
    }

    arr.push(task);

    document.getElementById("taskInput").value = "";

    display();
}


function deleteTask(index){

    let result = confirm("Want to delete this task?");

    if(result == false){
        return;
    }

    arr.splice(index,1);

    display();
}


function editTask(index){

    let task = prompt("Edit your Task", arr[index]);

    if(task == null || task == ""){
        return;
    }

    arr[index] = task;

    display();
}