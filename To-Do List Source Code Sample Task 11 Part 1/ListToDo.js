let Tasker = {
   construct:function(){
    this.selectElements();
    this.bindEvents();
    this.scanList();
    this.updateTaskCount();
    this.scrollAnimation();
},
    selectElements: function(){
        this.taskInput = document.getElementById("task-input");
        this.taskList =document.getElementById("lists");
        this.task = this.taskList.children;
        this.btn = document.getElementById("add-task");
this.errorM = document.getElementById("error");
this.successM = document.getElementById("success");
this.taskCount = document.getElementById("task-count");
this.clearBtn = document.getElementById("clear-all");
this.num1 = document.getElementById("num1");
this.num2 = document.getElementById("num2");
this.operator = document.getElementById("operator");
this.calculateBtn = document.getElementById("calculate-btn");
this.result = document.getElementById("result"); 
this.nameInput = document.getElementById("name");
this.emailInput = document.getElementById("email");
this.passwordInput = document.getElementById("password");
this.submitFormBtn = document.getElementById("submit-form");
this.formMessage = document.getElementById("form-message");   },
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
    for(let i = 0; i < this.task.length; i++){

    let oldTask = this.task[i].childNodes[1].nodeValue.trim();

    if(oldTask.toLowerCase() === taskValue.toLowerCase()){

        this.errorM.innerHTML = "Task already exists!";

        this.error();

        this.taskInput.focus();

        return;

    }

}

this.errorM.innerHTML = "Please write something!";

    if(taskValue === ""){

        this.error();

        this.taskInput.focus();

        this.taskInput.style.border = "2px solid red";

        return;
    }

    this.taskInput.value = taskValue;

    this.bulidTask();
    this.successM.style.display = "block";

setTimeout(() => {
    this.successM.style.display = "none";
}, 2000);
    this.errorM.style.display = "none";
this.taskInput.style.border = "1px solid #ccc";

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
    this.calculateBtn.addEventListener("click", this.calculate.bind(this));this.submitFormBtn.addEventListener("click", this.validateForm.bind(this));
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
calculate: function(){

    let num1 = Number(this.num1.value);
    let num2 = Number(this.num2.value);
    let operator = this.operator.value;
    let answer;

    if(operator === "+"){
        answer = num1 + num2;
    }
    else if(operator === "-"){
        answer = num1 - num2;
    }
    else if(operator === "*"){
        answer = num1 * num2;
    }
    else if(operator === "/"){

        if(num2 === 0){
            this.result.innerHTML = "Result: Cannot divide by zero";
            return;
        }

        answer = num1 / num2;
    }

    this.result.innerHTML = "Result: " + answer;

},
validateForm: function(){

    let name = this.nameInput.value.trim();
    let email = this.emailInput.value.trim();
    let password = this.passwordInput.value.trim();

    if(name === ""){

        this.formMessage.innerHTML = "Please enter your name";
        this.formMessage.style.color = "red";
        return;

    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){

        this.formMessage.innerHTML = "Please enter a valid email";
        this.formMessage.style.color = "red";
        return;

    }

    if(password.length < 8){

        this.formMessage.innerHTML = "Password must be at least 8 characters";
        this.formMessage.style.color = "red";
        return;

    }

    this.formMessage.innerHTML = "Form submitted successfully!";
    this.formMessage.style.color = "green";

    this.nameInput.value = "";
    this.emailInput.value = "";
    this.passwordInput.value = "";

},
scrollAnimation: function(){

    const sections = document.querySelectorAll(".scroll-section");

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("show");

            }

        });

    },{
        threshold:0.2
    });

    sections.forEach(section=>{
        observer.observe(section);
    });

},
    incompleteTask: function(taskItem){
        taskItem.className = "task";
    }
};
 