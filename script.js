//Select DOM Element
const input = document.getElementById("todo-input")
const addBtn = document.getElementById("add-btn")
const list = document.getElementById("todo-list")

//try to load saved todo from local storage(if any)
const saved = localStorage.getItem("todo");
const todos = saved? JSON.parse(saved) : [];

function saveTodos(){
    //saved current todos arary to local storage
    localStorage.setItem('todo', JSON.stringify(todos))
}

// Create a dom node for todo object and append it to the list
function createTodoNode(todo,index){
    const li = document.createElement('li');

    //checkbox to toggle completion
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change" ,() => {
        todo.completed = checkbox.checked;

        //Todo Visual Feedback:strike-through when completed
        textSpan.style.textDecoration = todo.completed? 'line-through': '';

    saveTodos();    
    })

//text of the To do 
    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.margin =" 0 8px ";
    if (todo.completed){
        textSpan.style.textDecoration = 'line-through';
    }
        //add double-click event listner to edit todo
        textSpan.addEventListener("dblclick", () => {
            const newText = prompt("Edit Todo", todo.text);
            if (newText !== null){
                todo.text = newText.trim()
                textSpan.textContent = todo.text;
                saveTodos();
            }
        }) 

        // Delete  Todo Button
        const delBTn  = document.createElement("button");
        delBTn.textContent = "Delete";
        delBTn.addEventListener('click', () => {
            todos.splice(index, 1);
            render();
            saveTodos();
        })
        
        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(delBTn);
        return li
        
    }


// Render the whole todo list from todos array
function render(){
    list.innerHTML = '';


    //Recreate each item
    todos.forEach((todo,index) => {
         const node = createTodoNode(todo,index);
         list.appendChild(node)
    });
}

function addTodo(){
    const text = input.value.trim();
    if (!text){
        return
    }

    //push a new Todo Object
    todos.push({text: text, completed:false});
    input.value = '';
    render();
    saveTodos();
}
addBtn.addEventListener('click',addTodo);
input.addEventListener('keydown',(e) => {
    if(e.key == 'Enter'){
        addTodo();
    }
})
render();
