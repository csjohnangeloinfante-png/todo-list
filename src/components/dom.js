
export function dom() {
  const mainContent = document.getElementById('main-content');
  
  const mainHeader = document.createElement('header');
  const headerTitle = document.createElement('h1');
  
  const mainAsideNav = document.createElement('aside');
  const titleProject = document.createElement('h1');
  const btnAddProject = document.createElement('button');
  const buttonsNav = [
    {name: 'Inbox'},
    {name: 'Today'},
    {name: 'This Week'}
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
    buttonNav.textContent = `${item.name}`;

    buttonNav.dataset.page = item.name;

    mainAsideNav.append(buttonNav);
  });

  titleProject.textContent = 'Project List';

  btnAddProject.type = 'button';
  btnAddProject.textContent = '+ Add a project'
  btnAddProject.classList.add('button-project');

  mainAsideNav.append(titleProject, btnAddProject);
  
  main.append(taskSection);

  main.classList.add('main');
  taskSection.classList.add('task-section');

  mainContent.append(mainHeader, mainAsideNav, main);

  return {
    mainAsideNav,
    taskSection
  };
}