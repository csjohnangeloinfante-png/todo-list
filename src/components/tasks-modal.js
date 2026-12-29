import { addTask, getTasks, loadData, saveData } from './local-storage.js';


function displayTask(task, taskList) {

  

    const taskItem = document.createElement('div');
    taskItem.classList.add('task-item');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('task-complete');
    checkbox.checked = task.completed || false;

    const title = document.createElement('h3');
    title.textContent = task.title;

    const desc = document.createElement('p');
    desc.textContent = task.description;

    const dueDate = document.createElement('small');
    dueDate.textContent = task.date ? `Due: ${task.date}` : '';

    const priority = document.createElement('span');
    priority.textContent = task.priority.toUpperCase();

    const colors = {
        low: '#00b82bda',
        medium: '#ffa908c6',
        high: '#d30012cb'
    };

    priority.style.backgroundColor = colors[task.priority];
    priority.classList.add('task-priority');

      const deleteButton = document.createElement('button');
      deleteButton.textContent = '×';
      deleteButton.type = 'button';
      deleteButton.classList.add('delete-task');

      deleteButton.addEventListener('click', () => {
      const data = loadData();
      const listId = taskList.dataset.listId;

      const savedTasks = data.tasks[listId];
      const index = Array.from(taskList.children).indexOf(taskItem);

      savedTasks.splice(index, 1);

      saveData(data);
      taskItem.remove();
  });


    if (checkbox.checked) {
        taskItem.classList.add('completed');
    }

    checkbox.addEventListener('change', () => {
        taskItem.classList.toggle('completed', checkbox.checked);

        const savedTasks = getTasks(taskList.dataset.listId);
        const index = Array.from(taskList.children).indexOf(taskItem);

        if (savedTasks[index]) {
            savedTasks[index].completed = checkbox.checked;

            // Update saved task data
            const data = loadData();
            data.tasks[taskList.dataset.listId] = savedTasks;
            saveData(data);
        }
    });

    taskItem.append(checkbox, title, desc, dueDate, priority, deleteButton);

    taskList.append(taskItem);
}


export function createTaskForm(btnAddTaskInbox, taskList, taskSection, listId = 'inbox'){

    taskList.dataset.listId = listId;

    getTasks(listId).forEach(task => {
      displayTask(task, taskList);
    });

    btnAddTaskInbox.addEventListener('click', (event) => {

    btnAddTaskInbox.style.display = 'none';


      const form = document.createElement('form');
      const btnTaskName = document.createElement('input');
      const description = document.createElement('textarea');

      const divDateTask = document.createElement('div');
      const date = document.createElement('input');

      const btnAddCancel = document.createElement('div');
      const btnAdd = document.createElement('button');
      const btnCancel = document.createElement('button');
      
      const taskLvl = document.createElement('select');
      const options = [
        'Choose level task',
        'Low', 'Medium', 'High'
      ];

      form.classList.add('form-task');

      btnTaskName.classList.add('btn-task-name');
      description.classList.add('description');
      divDateTask.classList.add('date-task');

      btnTaskName.placeholder = 'Task Name';
      description.placeholder = 'Description (optional)';
      date.type = 'date';

      const colors ={
        low: '#00b82bda',
        medium: '#ffa908c6',
        high: '#d30012cb'
      };

      options.forEach((option, index) => {
        const optionElement = document.createElement('option');

        optionElement.textContent = option;
        optionElement.value = index === 0 ? '' : option.toLowerCase();

        if(index === 0){
          optionElement.disabled = true;
          optionElement.selected = true;
        }

        if(optionElement.value){
          optionElement.style.backgroundColor = colors[optionElement.value];
        }

      taskLvl.appendChild(optionElement);
    });

    taskLvl.addEventListener('change', () => {
      taskLvl.style.backgroundColor = colors[taskLvl.value] || '';
    });

      btnAddCancel.classList.add('btn-add-cancel');

      btnAdd.textContent = 'Add';
      btnAdd.classList.add('btn-add');
      
      btnCancel.textContent = 'Cancel';
      btnCancel.classList.add('btn-cancel');

      form.append(btnTaskName, description, divDateTask, btnAddCancel);
      divDateTask.append(date, taskLvl);
      btnAddCancel.append(btnAdd, btnCancel);

      btnCancel.addEventListener('click', (event) => {
        event.preventDefault();

        form.remove();
        btnAddTaskInbox.style.display = 'block';
      });
      
      taskSection.appendChild(form);

      btnAdd.addEventListener('click', (event) => {
      event.preventDefault();

        const taskTitle = btnTaskName.value.trim();
        const taskDescription = description.value.trim();
        const taskDate = date.value;
        const taskPriority = taskLvl.value;

        if(!taskTitle){
          alert('Please enter a task name!');
          return;
        }

        if(!taskPriority){
          alert('Please choose a task priority!');
          return;
        }

          const taskItem = document.createElement('div');
          taskItem.classList.add('task-item');
          
          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          checkbox.classList.add('task-complete');

          const title = document.createElement('h3');
          title.textContent = taskTitle;

          const desc = document.createElement('p');
          desc.textContent = taskDescription;

          const dueDate = document.createElement('small');
          dueDate.textContent = taskDate ? `Due: ${taskDate}` : '';

          const priority = document.createElement('span');
          priority.textContent = taskPriority.toUpperCase();
          priority.style.backgroundColor = colors[taskPriority];
          priority.classList.add('task-priority');

          const deleteButton = document.createElement('button');
          deleteButton.textContent = '×';
          deleteButton.type = 'button';
          deleteButton.classList.add('delete-task');

      deleteButton.addEventListener('click', () => {
      const data = loadData();
      const savedTasks = data.tasks[listId];

      const index = Array.from(taskList.children).indexOf(taskItem);

      savedTasks.splice(index, 1);
      alert('Sure to delete it?');
      saveData(data);
      taskItem.remove();
  });


        checkbox.addEventListener('change', () => {
    taskItem.classList.toggle('completed', checkbox.checked);

    const savedTasks = getTasks(listId);
    const index = Array.from(taskList.children).indexOf(taskItem);

    if (savedTasks[index]) {
        savedTasks[index].completed = checkbox.checked;

        const data = loadData();
        data.tasks[listId] = savedTasks;
        saveData(data);
    }
  });

      
          taskItem.append(checkbox, title, desc, dueDate, priority, deleteButton);

        addTask(listId, {
          title: taskTitle,
          description: taskDescription,
          date: taskDate,
          priority: taskPriority,
          completed: false
        });

          taskList.append(taskItem);

          form.remove();
          btnAddTaskInbox.style.display = 'block';

        });
    });
}