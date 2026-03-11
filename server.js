const todoInput = document.getElementById("todo-input");
const addTaskButton = document.getElementById("add-task-btn");
const todoList = document.getElementById("todo-list");


addTaskButton.addEventListener("click",()=>{
    let  innerText  = todoInput.value;
    console.log(innerText);

   if(innerText === "") return;

   let li = document.createElement("li");

   li.innerHTML = `
     <span>  ${innerText}</span>
     <button class="delete-btn"> delete </button>
     `;
     todoList.appendChild(li);

     innerText = "";
     
const deleteBtn =li.querySelector(".delete-btn");

deleteBtn.addEventListener("click", () => {
  li.remove();
});

     
});




    



