let Tasker = {
    construct:function(){
        this.selectElements();
        this.bindEvents();
        this.scanList();
            this.updateTaskCount();
    },
    selectElements: function(){
        this.taskInput = document.getElementById("task-input");
        this.taskList =document.getElementById("lists");
        this.task = this.taskList.children;
        this.btn = document.getElementById("add-task");
this.errorM = document.getElementById("error");
this.taskCount = document.getElementById("task-count");
this.clearBtn = document.getElementById("clear-all");    },
    bulidTask: function(){
        let taskItem, taskcheck, taskBtn, taskValue, taskTrash;
        taskItem = document.createElement("li");
        taskItem.setAttribute("class","task");

        taskcheck = document.createElement("input");
        taskcheck.setAttribute("type","checkbox");

        taskValue = document.createTextNode(this.taskInput.value);

        taskBtn = document.createElement("button");

        taskTrash = document.createElement("i");
        taskTrash.setAttribute("class","fa fa-trash");
        
        taskBtn.appendChild(taskTrash);

        taskItem.appendChild(taskcheck);
        taskItem.appendChild(taskValue);
        taskItem.appendChild(taskBtn);
        this.taskList.appendChild(taskItem);
        setTimeout(() => {
    taskItem.classList.add("show");
}, 10);
    },
    
    error: function(){
        this.errorM.style.display="block";
    },
    addTask:function(){

    let taskValue = this.taskInput.value.trim();

    this.errorM.style.display = "none";

    this.taskInput.style.border = "1px solid #ccc";

    if(taskValue === ""){

        this.error();

        this.taskInput.focus();

        this.taskInput.style.border = "2px solid red";

        return;
    }

    this.taskInput.value = taskValue;

    this.bulidTask();

    this.taskInput.value = "";

    this.scanList();

    this.updateTaskCount();

},
    enterKey: function(event){

    if(event.key === "Enter"){

        this.addTask();

    }

},
   bindEvents: function(){

    this.btn.addEventListener("click", this.addTask.bind(this));

    this.taskInput.addEventListener("keypress", this.enterKey.bind(this));

    this.clearBtn.addEventListener("click", this.clearAll.bind(this));

    this.taskInput.addEventListener("input", () => {
        this.errorM.style.display = "none";
        this.taskInput.style.border = "1px solid #ccc";
    });

},
    
    scanList:function(){
        let taskItem,checkBox,deleteBtn;
        for(i =0;i<this.task.length ; i++){
            taskItem = this.task[i];

            checkBox = taskItem.getElementsByTagName("input")[0];
            deleteBtn = taskItem.getElementsByTagName("button")[0];

            checkBox.onclick = this.completeTask.bind(this,taskItem,checkBox);
            deleteBtn.onclick = this.deleteTask.bind(this,i);

        }
    },
    
  deleteTask:function(i){

    let item = this.task[i];

    item.style.opacity = "0";

    item.style.transform = "translateX(100px)";

    setTimeout(() => {

        item.remove();

        this.scanList();

        this.updateTaskCount();

    },300);

},
    completeTask: function(taskItem,checkBox){
        if(checkBox.checked){
            taskItem.className = "task completed"
        }
        else{
            this.incompleteTask(taskItem);
        }
    },
    updateTaskCount: function(){
    this.taskCount.innerHTML = "Tasks: " + this.task.length;
},
clearAll: function(){

    this.taskList.innerHTML = "";
    this.scanList();
    this.updateTaskCount();

},
    incompleteTask: function(taskItem){
        taskItem.className = "task";
    }
};
Tasker.construct(); 