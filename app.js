let tasks = ["Making a to-do list." , "Making a shadow generator." , "Making a rock, paper, scissor game." , "Making a calculator." , "Making a password generator." ]
let ul = document.getElementById('ul');
let inputValue = document.getElementById('new');


function add(){
    tasks.push(inputValue.value)
    inputValue.value = ''
    list()
}

list()

function list(){
    ul.innerHTML = ''
for (let i = 0; i<tasks.length; i++){

    ul.innerHTML += `<li>
            <p class="text">${tasks[i]}</p>
            <div class="btn-box">
                <div class="edit-btn btns"><button onclick="edit(${i})"><i class="fa-regular fa-pen-to-square"></i></button></div>
                <div class="del-btn btns"><button onclick="del(${i})" id= "del"><i class="fa-regular fa-circle-xmark"></i></button></div>
            </div>
            </li>`
}
}


function edit(num){
    let userEdit = prompt("Enter the text u want to change:");
    if(userEdit){
    tasks.splice(num, 1 , userEdit)
    }
    list()
}


function del(num){
    tasks.splice(num, 1)
    list()
} 

