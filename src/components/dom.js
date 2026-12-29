import { loadData, addProject } from './local-storage.js';

export function dom() {
  const mainContent = document.getElementById('main-content');

  const mainHeader = document.createElement('header');
  const headerTitle = document.createElement('h1');

  const mainAsideNav = document.createElement('aside');
  const titleProject = document.createElement('h1');
  const btnAddProject = document.createElement('button');

  const projectList = document.createElement('div');

  const buttonsNav = [
    { name: 'Inbox' },
    { name: 'Today' },
    { name: 'This Week' }
  ];

  const main = document.createElement('main');
  const taskSection = document.createElement('section');

  mainHeader.classList.add('main-header');
  mainHeader.append(headerTitle);

  headerTitle.classList.add('header-title');
  headerTitle.textContent = 'Todo List for every task';

  mainAsideNav.classList.add('main-aside-nav');

  buttonsNav.forEach(item => {
    const buttonNav = document.createElement('button');

    buttonNav.type = 'button';
    buttonNav.classList.add('button-nav');
    buttonNav.textContent = item.name;
    buttonNav.dataset.page = item.name;

    mainAsideNav.append(buttonNav);
  });

  titleProject.textContent = 'Project List';

  projectList.classList.add('project-list');

  const savedData = loadData();

  savedData.projects.forEach(project => {

    const projectButton = document.createElement('button');

    projectButton.type = 'button';
    projectButton.classList.add('button-nav', 'project-button');

    projectButton.textContent = project.title;
    projectButton.dataset.page = 'Project';
    projectButton.dataset.projectId = project.id;

    projectList.append(projectButton);
  });


  btnAddProject.type = 'button';
  btnAddProject.textContent = '+ Add a project';
  btnAddProject.classList.add('button-project');

  btnAddProject.addEventListener('click', () => {

    btnAddProject.style.display = 'none';

    const divProjectName = document.createElement('div');
    const inputProjectName = document.createElement('input');
    const projectAdd = document.createElement('button');
    const projectCancel = document.createElement('button');

    divProjectName.classList.add('project-name');
    inputProjectName.classList.add('input-project-name');

    projectAdd.classList.add('project-add');
    projectCancel.classList.add('project-cancel');

    inputProjectName.placeholder = 'Input project title';

    projectAdd.textContent = 'Add';
    projectCancel.textContent = 'Cancel';

    projectAdd.type = 'button';
    projectCancel.type = 'button';

    divProjectName.append(
      inputProjectName,
      projectAdd,
      projectCancel
    );

    mainAsideNav.append(divProjectName);

    
    projectAdd.addEventListener('click', () => {

      const projectTitle = inputProjectName.value.trim();

      if(!projectTitle){
        alert('Please enter a project title!');
        return;
      }

      const newProject = {
        id: crypto.randomUUID(),
        title: projectTitle
      };

      addProject(newProject);

      const projectButton = document.createElement('button');

      projectButton.type = 'button';
      projectButton.classList.add('button-nav', 'project-button');
      projectButton.textContent = projectTitle;
      projectButton.dataset.page = 'Project';
      projectButton.dataset.projectId = newProject.id;



      projectList.append(projectButton);

      divProjectName.remove();
      btnAddProject.style.display = 'block';
    });

    // Cancel project creation
    projectCancel.addEventListener('click', () => {
      divProjectName.remove();
      btnAddProject.style.display = 'block';
    });

  });

  mainAsideNav.append(titleProject, projectList, btnAddProject);

  main.append(taskSection);

  main.classList.add('main');
  taskSection.classList.add('task-section');

  mainContent.append(mainHeader, mainAsideNav, main);

  return {
    mainAsideNav,
    taskSection
  };
}
