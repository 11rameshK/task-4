let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks(){
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task,index)=>{
    list.innerHTML += `
      <li>
        ${task}
        <button onclick="deleteTask(${index})">X</button>
      </li>`;
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(){
  let input = document.getElementById("taskInput");
  if(input.value !== ""){
    tasks.push(input.value);
    input.value = "";
    displayTasks();
  }
}

function deleteTask(index){
  tasks.splice(index,1);
  displayTasks();
}

displayTasks();