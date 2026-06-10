const taskForm = document.querySelector('.task_form')
const taskInput = document.querySelector('.task_input')
const taskList = document.querySelector('.task_list')

const API_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=5';

function resultTask() {
    fetch(API_URL)
        .then(function(response) {
            return response.json(); 
        })
        .then(function(data) {
            console.log('Данные с сервера успешно получены:')
            })

        .catch(function(error) {
            console.log('Произошла ошибка:');
        });
}

taskForm.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const taskText = taskInput.value;

    if (taskText === '') {
        alert('Пожалуйста, введите текст задачи!');
        return; 
    }

    const li = document.createElement('li');
    li.classList.add('task-item');

    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <button class="delete-btn">Удалить</button>
    `;

    const deleteBtn = li.querySelector('.delete-btn');

    deleteBtn.addEventListener('click', function() {
        li.remove(); 
    });

    taskList.append(li);

    taskInput.value = '';
});



