import { createTaskForm } from './tasks-modal.js';

export function navigation(mainAsideNav, taskSection){
  
  mainAsideNav.addEventListener('click', (event) => {

    const button = event.target.closest('.button-nav');
      if(!button)
          return;
      const page = button.dataset.page;
      const heading = document.createElement('h1');
      taskSection.innerHTML = '';

      switch(page){
        case 'Inbox':
        const btnAddTaskInbox = document.createElement('button');
        btnAddTaskInbox.type = 'button';
        
        heading.classList.add('title-section');
        heading.textContent = page;

        btnAddTaskInbox.classList.add('btn-add-task');
        btnAddTaskInbox.textContent = 'ADD TASK';

        const taskList = document.createElement('div');
        taskList.classList.add('task-list');

        taskSection.append(heading, btnAddTaskInbox);
        taskSection.append(createTaskForm(btnAddTaskInbox, taskList,));
        taskSection.append(taskList);
        break;

        case 'Today':
        heading.classList.add('title-section');
        heading.textContent = page;
        taskSection.append(heading);
        break;

        case 'This Week':
        heading.classList.add('title-section');
        heading.textContent = page;
        taskSection.append(heading);
        break;
      }
  });

  const inboxButton = mainAsideNav.querySelector('[data-page="Inbox"]');
  inboxButton.click();

}