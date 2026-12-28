//      CSS
import './style/main.css';


//      HTML
//import namefileHTML from './pages/navbar.html';

//      JS
//import { createNavBar } from './components/navbar.js';
import { dom } from './components/dom.js';
import { navigation } from './components/navigation.js';

const { mainAsideNav, taskSection } = dom();

navigation(mainAsideNav, taskSection);