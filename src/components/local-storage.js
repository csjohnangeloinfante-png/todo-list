const STORAGE_KEY = 'todo-list-data';

export function loadData(){
    const data = localStorage.getItem(STORAGE_KEY);

    return data ? JSON.parse(data) : {
        projects: [],
        tasks: {
            inbox: []
        }
    };
}

export function saveData(data){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function addProject(project){
    const data = loadData();

    data.projects.push(project);

    saveData(data);
}

export function addTask(listId, task){
    const data = loadData();

    if (!data.tasks[listId]) {
        data.tasks[listId] = [];
    }

    data.tasks[listId].push(task);

    saveData(data);
}

export function getTasks(listId){
    const data = loadData();

    return data.tasks[listId] || [];
}


export function deleteProject(projectId) {
    const data = loadData();

    data.projects = data.projects.filter(
        project => project.id !== projectId
    );

    // Remove the project's saved tasks too
    delete data.tasks[projectId];

    saveData(data);
}