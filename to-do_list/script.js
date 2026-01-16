document.querySelector('#push').onclick = function() {
  const task = document.querySelector('#newtask input').value;
  if (task.length == 0) {
    alert("Please enter a task");
  }
  else{
    document.querySelector('#tasks').innerHTML += `
      <div class="task">
        <span id="taskname">
          ${task}
        </span>
        <button class="delete">
          <i class="far fa-trash-alt"></i>
        </button>
      </div>
    `;
    var current_tasks = document.querySelectorAll(".delete"); //selecting all delete buttons
    for (var i = 0; i < current_tasks.length; i++) {
      current_tasks[i].onclick = function() {
        this.parentNode.remove();
      }
    } 
    var com = document.querySelectorAll('#taskname')
    for (var i = 0; i < com.length; i++) {
      com[i].onclick = function() {
        this.classList.toggle('completed'); //add or remove 'completed' class (if present, remove it; if absent, add it)
      }
    }
    document.querySelector('#newtask input').value = "";
  }
}