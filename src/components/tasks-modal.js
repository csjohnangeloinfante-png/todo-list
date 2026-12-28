export function createTaskForm(btnAddTaskInbox){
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

      options.forEach((option, index) => {
        const optionElement = document.createElement('option');

        optionElement.textContent = option;
        optionElement.value = index === 0 ? '' : option.toLowerCase();

          if(index === 0){
            optionElement.disabled = true;
            optionElement.selected = true;
          }

          taskLvl.appendChild(optionElement);
      })

      btnAdd.textContent = 'Add';
      btnCancel.textContent = 'Cancel';
      
      form.append(btnTaskName, description, divDateTask, btnAddCancel);
      divDateTask.append(date, taskLvl);
      btnAddCancel.append(btnAdd, btnCancel);
  });

  return form;
}