// ======================================
// TASKFLOW TASK MANAGEMENT SYSTEM
// JAVASCRIPT
// PART 1
// ======================================



// Default data storage

let users = JSON.parse(localStorage.getItem("users")) || [];

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let team = JSON.parse(localStorage.getItem("team")) || [];

let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;




// ======================================
// PAGE CONTROL
// ======================================


function showPage(page){

    document.querySelectorAll(".page")
    .forEach(section=>{

        section.style.display="none";

    });


    document.getElementById(page)
    .style.display="block";


    if(page==="tasks"){
        displayTasks();
    }


    if(page==="team"){
        displayTeam();
    }


    updateDashboard();

}




// ======================================
// REGISTER USER
// ======================================


function register(){


    let name =
    document.getElementById("regName").value;


    let email =
    document.getElementById("regEmail").value;


    let password =
    document.getElementById("regPassword").value;


    let role =
    document.getElementById("regRole").value;



    if(!name || !email || !password){

        alert("Please fill all fields");
        return;

    }



    let exists =
    users.find(
        user=>user.email===email
    );



    if(exists){

        alert("User already exists");
        return;

    }



    let newUser={

        id:Date.now(),

        name:name,

        email:email,

        password:password,

        role:role

    };



    users.push(newUser);


    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );



    alert("Account created successfully");



    document.getElementById("regName").value="";
    document.getElementById("regEmail").value="";
    document.getElementById("regPassword").value="";


}





// ======================================
// LOGIN USER
// ======================================


function login(){



    let email =
    document.getElementById("loginEmail").value;



    let password =
    document.getElementById("loginPassword").value;



    let user =
    users.find(
        u=>
        u.email===email &&
        u.password===password
    );




    if(!user){

        alert("Invalid email or password");

        return;

    }




    currentUser=user;


    localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
    );



    alert(
        "Welcome "+user.name
    );



    document.getElementById("auth")
    .style.display="none";



    document.querySelector("header")
    .style.display="flex";



    showPage("dashboard");


}





// ======================================
// LOGOUT
// ======================================


function logout(){


    currentUser=null;


    localStorage.removeItem(
        "currentUser"
    );


    document.querySelector("header")
    .style.display="none";


    document.querySelectorAll(".page")
    .forEach(page=>{

        page.style.display="none";

    });



    document.getElementById("auth")
    .style.display="flex";



}





// ======================================
// PAGE LOAD
// ======================================


window.onload=function(){



    document.querySelector("header")
    .style.display="none";



    document.querySelectorAll(".page")
    .forEach(page=>{

        page.style.display="none";

    });



    if(currentUser){


        document.getElementById("auth")
        .style.display="none";


        document.querySelector("header")
        .style.display="flex";


        showPage("dashboard");


    }
    else{


        document.getElementById("auth")
        .style.display="flex";


    }



}
// ======================================
// TASK MANAGEMENT SYSTEM
// PART 2
// CREATE - READ - UPDATE - DELETE TASKS
// ======================================



// ======================================
// ADD NEW TASK
// ======================================


function addTask(){


    let title =
    document.getElementById("taskTitle").value;


    let description =
    document.getElementById("taskDescription").value;


    let priority =
    document.getElementById("taskPriority").value;


    let status =
    document.getElementById("taskStatus").value;


    let date =
    document.getElementById("taskDate").value;


    let assigned =
    document.getElementById("taskAssign").value;




    if(!title){

        alert("Task title is required");

        return;

    }




    let newTask={


        id:Date.now(),


        title:title,


        description:description,


        priority:priority,


        status:status,


        date:date,


        assigned:assigned,


        createdBy:
        currentUser ? currentUser.name : "Unknown"


    };





    tasks.push(newTask);



    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );




    clearTaskForm();


    displayTasks();


    updateDashboard();



    alert("Task added successfully");


}







// ======================================
// CLEAR TASK FORM
// ======================================


function clearTaskForm(){



document.getElementById("taskTitle").value="";


document.getElementById("taskDescription").value="";


document.getElementById("taskDate").value="";


document.getElementById("taskAssign").value="";


}







// ======================================
// DISPLAY ALL TASKS
// ======================================


function displayTasks(){



let container =
document.getElementById("taskContainer");



if(!container) return;



container.innerHTML="";





let search =
document.getElementById("search")
?.value
.toLowerCase()
|| "";



let filter =
document.getElementById("filterStatus")
?.value
|| "All";






let filteredTasks =
tasks.filter(task=>{


let matchSearch =
task.title
.toLowerCase()
.includes(search);



let matchStatus =
filter==="All"
||
task.status===filter;



return matchSearch && matchStatus;


});






if(filteredTasks.length===0){


container.innerHTML=
`
<h3>
No tasks found
</h3>
`;


return;


}








filteredTasks.forEach(task=>{





let priorityClass =
task.priority.toLowerCase();



let statusClass =
task.status
.replace(" ","")
.toLowerCase();





container.innerHTML +=



`

<div class="task-card">


<h3>
${task.title}
</h3>


<p>
${task.description}
</p>


<p>
📅 Due:
${task.date || "No date"}
</p>


<p>
👤 Assigned:
${task.assigned || "Not assigned"}
</p>


<p>
Created by:
${task.createdBy}
</p>



<span class="badge ${priorityClass}">
${task.priority}
</span>



<span class="badge ${statusClass}">
${task.status}
</span>




<div class="task-actions">


<button 
class="edit"
onclick="editTask(${task.id})">

Edit

</button>



<button 
class="delete"
onclick="deleteTask(${task.id})">

Delete

</button>


</div>



</div>


`;



});



}










// ======================================
// DELETE TASK
// ======================================


function deleteTask(id){



let confirmDelete =
confirm(
"Are you sure you want to delete this task?"
);



if(!confirmDelete)
return;





tasks =
tasks.filter(
task=>task.id!==id
);




localStorage.setItem(

"tasks",

JSON.stringify(tasks)

);




displayTasks();


updateDashboard();



}









// ======================================
// EDIT TASK
// ======================================


function editTask(id){



let task =
tasks.find(
task=>task.id===id
);




if(!task)
return;





let newTitle =
prompt(
"Edit task title:",
task.title
);



if(newTitle){


task.title=newTitle;



localStorage.setItem(

"tasks",

JSON.stringify(tasks)

);



displayTasks();



}



}









// ======================================
// CHANGE TASK STATUS
// ======================================


function changeStatus(id,status){



let task =
tasks.find(
t=>t.id===id
);



if(task){


task.status=status;



localStorage.setItem(

"tasks",

JSON.stringify(tasks)

);



displayTasks();


updateDashboard();


}



}
// ======================================
// DASHBOARD STATISTICS
// PART 3
// ======================================



function updateDashboard(){


    let total =
    document.getElementById("totalTasks");


    let completed =
    document.getElementById("completedTasks");


    let pending =
    document.getElementById("pendingTasks");


    let high =
    document.getElementById("highTasks");



    if(!total)
    return;




    total.innerText =
    tasks.length;




    completed.innerText =

    tasks.filter(
        task =>
        task.status==="Completed"
    ).length;





    pending.innerText =

    tasks.filter(
        task =>
        task.status==="Pending"
    ).length;





    high.innerText =

    tasks.filter(
        task =>
        task.priority==="High"
    ).length;



}








// ======================================
// TEAM COLLABORATION SYSTEM
// ======================================





function addMember(){



let name =
document.getElementById("memberName")
.value;



let email =
document.getElementById("memberEmail")
.value;



let role =
document.getElementById("memberRole")
.value;





if(!name || !email){


alert(
"Please enter member information"
);


return;


}





let member={


id:Date.now(),


name:name,


email:email,


role:role,


addedBy:
currentUser ?
currentUser.name :
"Admin"



};






team.push(member);




localStorage.setItem(

"team",

JSON.stringify(team)

);




document.getElementById("memberName")
.value="";


document.getElementById("memberEmail")
.value="";



displayTeam();



alert(
"Team member added"
);



}











// ======================================
// DISPLAY TEAM MEMBERS
// ======================================



function displayTeam(){



let container =
document.getElementById("teamContainer");



if(!container)
return;




container.innerHTML="";






if(team.length===0){



container.innerHTML=
`
<h3>
No team members yet
</h3>
`;

return;


}







team.forEach(member=>{



container.innerHTML +=


`

<div class="member-card">


<h3>
${member.name}
</h3>


<p>
📧 ${member.email}
</p>



<p>
Role:
<strong>
${member.role}
</strong>
</p>


<p>
Added by:
${member.addedBy}
</p>



<button 
class="delete"
onclick="deleteMember(${member.id})">

Remove

</button>



</div>


`;



});





}










// ======================================
// DELETE TEAM MEMBER
// ======================================



function deleteMember(id){



let confirmDelete =
confirm(
"Remove this team member?"
);



if(!confirmDelete)
return;





team =
team.filter(
member =>
member.id!==id
);





localStorage.setItem(

"team",

JSON.stringify(team)

);




displayTeam();



}










// ======================================
// ROLE PERMISSION SYSTEM
// ======================================



function checkRole(){



if(!currentUser)
return;




let role =
currentUser.role;




// Admin can do everything

if(role==="Admin"){


return "all";


}





// Manager can manage tasks

if(role==="Manager"){


return "manage";


}





// Member can only view/create

if(role==="Member"){


return "member";


}




}









// ======================================
// USER INFORMATION DISPLAY
// ======================================



function showUserInfo(){



if(!currentUser)
return;



console.log(

"Logged User:",
currentUser.name

);



console.log(

"Role:",
currentUser.role

);



}









// ======================================
// AUTOMATIC REFRESH
// ======================================



setInterval(()=>{


updateDashboard();


},1000);
// ======================================
// ADVANCED FEATURES
// PART 4
// ======================================



// ======================================
// ACTIVITY LOG SYSTEM
// ======================================


let activities =
JSON.parse(localStorage.getItem("activities")) || [];




function addActivity(message){



let activity={


id:Date.now(),


message:message,


user:
currentUser ?
currentUser.name :
"Guest",


time:
new Date().toLocaleString()



};



activities.unshift(activity);



localStorage.setItem(

"activities",

JSON.stringify(activities)

);



}








// ======================================
// OVERRIDE TASK CREATION ACTIVITY
// ======================================



let oldAddTask = addTask;



addTask = function(){



oldAddTask();



addActivity(
"Created a new task"
);



};









// ======================================
// TASK COMPLETION NOTIFICATION
// ======================================



function taskNotification(){



let completed =

tasks.filter(

task=>

task.status==="Completed"

).length;




if(completed>0){


console.log(

"🎉 Completed tasks:",
completed

);


}



}






setInterval(

taskNotification,

3000

);









// ======================================
// TEAM ACTIVITY VIEW
// ======================================



function showActivities(){



let container =
document.getElementById(
"activityContainer"
);



if(!container)
return;



container.innerHTML="";



activities.forEach(item=>{



container.innerHTML +=


`

<div class="activity-card">


<p>
${item.message}
</p>


<small>
${item.user}
-
${item.time}
</small>


</div>


`;



});



}









// ======================================
// DARK MODE
// ======================================



function toggleDarkMode(){



document.body
.classList.toggle(
"dark"
);



localStorage.setItem(

"darkMode",

document.body.classList.contains(
"dark"
)

);



}







window.addEventListener(

"load",

()=>{


let dark =
localStorage.getItem(
"darkMode"
);



if(dark==="true"){


document.body
.classList.add(
"dark"
);


}



}

);










// ======================================
// EXPORT TASK DATA
// ======================================



function exportTasks(){



let data =
JSON.stringify(
tasks,
null,
2
);



let file =
new Blob(

[data],

{
type:"application/json"
}

);



let link =
document.createElement(
"a"
);



link.href =
URL.createObjectURL(
file
);



link.download =
"tasks-backup.json";



link.click();



}









// ======================================
// IMPORT TASK DATA
// ======================================



function importTasks(event){



let file =
event.target.files[0];



let reader =
new FileReader();




reader.onload=function(){



let imported =

JSON.parse(
reader.result
);



tasks =
imported;



localStorage.setItem(

"tasks",

JSON.stringify(tasks)

);



displayTasks();



updateDashboard();



alert(
"Tasks imported successfully"
);



};




reader.readAsText(file);



}









// ======================================
// AUTO SAVE SYSTEM
// ======================================



window.addEventListener(

"beforeunload",

()=>{



localStorage.setItem(

"tasks",

JSON.stringify(tasks)

);



localStorage.setItem(

"team",

JSON.stringify(team)

);



localStorage.setItem(

"activities",

JSON.stringify(activities)

);



}

);
// ======================================
// FINAL SYSTEM INITIALIZATION
// PART 5
// ======================================



// ======================================
// CREATE DEMO USERS
// ======================================


function createDemoUsers(){



if(users.length===0){



users=[
{


id:1,

name:"Admin User",

email:"admin@taskflow.com",

password:"admin123",

role:"Admin"


},


{


id:2,

name:"Manager User",

email:"manager@taskflow.com",

password:"manager123",

role:"Manager"


},



{


id:3,

name:"Member User",

email:"member@taskflow.com",

password:"member123",

role:"Member"


}



];



localStorage.setItem(

"users",

JSON.stringify(users)

);



}



}









// ======================================
// CREATE SAMPLE TASKS
// ======================================


function createSampleTasks(){



if(tasks.length===0){



tasks=[


{


id:101,

title:"Design Website UI",

description:
"Create modern dashboard interface",

priority:"High",

status:"In Progress",

date:"2026-07-15",

assigned:"Member User",

createdBy:"Admin User"


},



{


id:102,

title:"Database Planning",

description:
"Prepare project data structure",

priority:"Medium",

status:"Pending",

date:"2026-07-20",

assigned:"Manager User",

createdBy:"Admin User"


},




{


id:103,

title:"Testing Application",

description:
"Test all website features",

priority:"Low",

status:"Completed",

date:"2026-07-25",

assigned:"Member User",

createdBy:"Manager User"


}



];




localStorage.setItem(

"tasks",

JSON.stringify(tasks)

);



}



}









// ======================================
// SECURITY CHECK
// ======================================



function protectPages(){



if(!currentUser){



document.querySelectorAll(".page")

.forEach(page=>{


page.style.display="none";


});



}



}









// ======================================
// WELCOME MESSAGE
// ======================================



function welcomeUser(){



if(currentUser){



console.log(

`
Welcome ${currentUser.name}
Role: ${currentUser.role}
`

);



}



}









// ======================================
// RUN APPLICATION
// ======================================



createDemoUsers();


createSampleTasks();


protectPages();


welcomeUser();



