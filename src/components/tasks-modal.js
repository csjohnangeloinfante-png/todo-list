export function createTaskForm(btnAddTaskInbox, taskList, taskSection){
  const form = document.createElement('form');

  btnAddTaskInbox.addEventListener('click', (event) => {
      btnAddTaskInbox.remove();
      btnAddTaskInbox.style.display = 'none';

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

      btnAdd.addEventListener('click', (event) => {
  event.preventDefault();

  const taskTitle = btnTaskName.value.trim();
  const taskDescription = description.value.trim();
  const taskDate = date.value;
  const taskPriority = taskLvl.value;

  if (!taskTitle) {
    alert('Please enter a task name!');
    return;
  }

  if (!taskPriority) {
    alert('Please choose a task priority!');
    return;
  }

  // Task container
  const taskItem = document.createElement('div');
  taskItem.classList.add('task-item');

  // Checkbox
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.classList.add('task-complete');

  // Task title
  const title = document.createElement('h3');
  title.textContent = taskTitle;

  // Description
  const desc = document.createElement('p');
  desc.textContent = taskDescription;

  // Date
  const dueDate = document.createElement('small');
  dueDate.textContent = taskDate ? `Due: ${taskDate}` : '';

  // Priority
  const priority = document.createElement('span');
  priority.textContent = taskPriority.toUpperCase();
  priority.style.backgroundColor = colors[taskPriority];
  priority.classList.add('task-priority');

  // Completed functionality
  checkbox.addEventListener('change', () => {
    taskItem.classList.toggle('completed', checkbox.checked);
  });

  // Append everything
  taskItem.append(checkbox, title, desc, dueDate, priority);

  taskList.append(taskItem);

  // Clear inputs
  // Hide form after adding
form.style.display = 'none';

// Show ADD TASK button again
btnAddTaskInbox.style.display = 'block';

});

  });

      




  return form;
}