(()=>{"use strict";var __webpack_modules__={773(module,__webpack_exports__,__webpack_require__){eval(`{/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, \`.main-content {
  display: grid;
  grid-template-columns: .5fr 3fr;
  grid-template-rows: auto 1fr;
  min-height: 100vh;
}

.main-header {
  background-color: #232533;
  padding: 3rem;
  grid-column: 1 / 3;
  color: #ffffff;
}

.main-aside-nav {
  grid-column: 1;
  background-color: #555869;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
  align-items: center;
}

.button-nav{
  width: 120px;
  background-color: transparent;
  border: none;
  font-size: 1rem;
  border-bottom: 1px solid #e57373;
  padding: 0.5rem 0;
}

.button-nav:focus{
  color: rgb(37, 170, 163);
  background-color: #ffffffc6;
  border-radius: 10px;
  border-bottom-color: transparent;
  outline: none;
}

.main-aside-nav h1{
  margin-top: 1.5rem;
}

.button-project{
  background-color: transparent;
  border: none;
  font-size: 1rem;
  border-bottom: 1px solid #e57373;
  width: 140px;
}

.button-project:focus{
  width: 140px;
  color: rgb(255, 255, 255);
  background-color: rgba(35, 35, 35, 0.844);
  border-radius: 10px;
  border-bottom-color: transparent;
  outline: none;
}

.main{
  background-color: #5890CB;
}

.task-section{
  width: 50vw;
  margin: 0 auto;
  margin: 2rem auto;
  text-align: center;
}

.title-section{
  text-align: center;
  width: 200px;
  border-bottom: 1px solid rgb(0, 0, 0);
}

.btn-add-task{
  text-align: center;
  width: 100px;
  border-bottom: 1px solid rgb(0, 0, 0);
  background-color: transparent;
  border: none;
  font-size: 1rem;
  border-bottom: 1px solid #e57373;
  padding: 0.5rem 0;
  margin-top: 1.5rem;
  font-weight: 700;
}

.btn-add-task:focus{
  width: 200px;
  color: rgb(255, 255, 255);
  background-color: rgba(35, 35, 35, 0.844);
  border-radius: 10px;
  border-bottom-color: transparent;
  outline: none;
}

.input-project-name{
  outline: none;
  padding: .3rem;
  border: none;
  background-color: transparent;
  border-bottom: 1px solid #e57373;
  color: #ffffff;
}

.project-name{
  display: flex;
  gap: 1rem;
}

.project-add,
.project-cancel{
  width: 100px;
  background-color: transparent;
  border: none;
}

.project-add:active,
.project-cancel:active{
  background-color: rgba(0, 0, 0, 0.056);
  border-radius: 10px;
}

.form-task{
  display: flex;
  flex-direction: column;
  padding-top: 2rem;
  gap: 1rem;
}

.btn-task-name,
.description{
  padding: .5rem;
  border-radius: 10px;
  outline: none;
  border: none;
  border: 1px solid #000000;
}
.date-task{
  display: flex;
  gap: .5rem;
}
.date-task input,
.date-task select{
  padding: .5rem;
  border-radius: 10px;
  outline: none;
  border: none;
  border: 1px solid #000000;
}

.date-task input{
  flex: 1;
}

.btn-add-cancel{
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 1rem;
}

.btn-add,
.btn-cancel{
  width: 80px;
  outline: none;
  border: none;
  background-color: transparent;
}

.btn-add:active,
.btn-cancel:active{
  background-color: rgba(0, 0, 0, 0.056);
  border-radius: 10px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  margin-bottom: 10px;
  border-bottom: 1px solid #ddd;
}

.task-priority {
  padding: 5px 12px;
  border-radius: 5px;
  color: white;
  font-size: 12px;
  font-weight: bold;
}

.task-item.completed h3,
.task-item.completed p {
  text-decoration: line-through;
  color: gray;
}

.project-list{
  display: flex;
  flex-direction: column;
}

.project-name{
  display: flex;
  flex-direction: column;
  align-items: center;
}

.input-project-name::placeholder{
  text-align: center;
}

.delete-task {
    background: transparent;
    border: none;
    color: #000000;
    font-size: 24px;
    cursor: pointer;
    margin-left: auto;
}

.delete-task:hover {
    color: #a00000;
}
\`, "",{"version":3,"sources":["webpack://./src/style/dom.css"],"names":[],"mappings":"AAAA;EACE,aAAa;EACb,+BAA+B;EAC/B,4BAA4B;EAC5B,iBAAiB;AACnB;;AAEA;EACE,yBAAyB;EACzB,aAAa;EACb,kBAAkB;EAClB,cAAc;AAChB;;AAEA;EACE,cAAc;EACd,yBAAyB;EACzB,aAAa;EACb,sBAAsB;EACtB,SAAS;EACT,aAAa;EACb,mBAAmB;AACrB;;AAEA;EACE,YAAY;EACZ,6BAA6B;EAC7B,YAAY;EACZ,eAAe;EACf,gCAAgC;EAChC,iBAAiB;AACnB;;AAEA;EACE,wBAAwB;EACxB,2BAA2B;EAC3B,mBAAmB;EACnB,gCAAgC;EAChC,aAAa;AACf;;AAEA;EACE,kBAAkB;AACpB;;AAEA;EACE,6BAA6B;EAC7B,YAAY;EACZ,eAAe;EACf,gCAAgC;EAChC,YAAY;AACd;;AAEA;EACE,YAAY;EACZ,yBAAyB;EACzB,yCAAyC;EACzC,mBAAmB;EACnB,gCAAgC;EAChC,aAAa;AACf;;AAEA;EACE,yBAAyB;AAC3B;;AAEA;EACE,WAAW;EACX,cAAc;EACd,iBAAiB;EACjB,kBAAkB;AACpB;;AAEA;EACE,kBAAkB;EAClB,YAAY;EACZ,qCAAqC;AACvC;;AAEA;EACE,kBAAkB;EAClB,YAAY;EACZ,qCAAqC;EACrC,6BAA6B;EAC7B,YAAY;EACZ,eAAe;EACf,gCAAgC;EAChC,iBAAiB;EACjB,kBAAkB;EAClB,gBAAgB;AAClB;;AAEA;EACE,YAAY;EACZ,yBAAyB;EACzB,yCAAyC;EACzC,mBAAmB;EACnB,gCAAgC;EAChC,aAAa;AACf;;AAEA;EACE,aAAa;EACb,cAAc;EACd,YAAY;EACZ,6BAA6B;EAC7B,gCAAgC;EAChC,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,SAAS;AACX;;AAEA;;EAEE,YAAY;EACZ,6BAA6B;EAC7B,YAAY;AACd;;AAEA;;EAEE,sCAAsC;EACtC,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,iBAAiB;EACjB,SAAS;AACX;;AAEA;;EAEE,cAAc;EACd,mBAAmB;EACnB,aAAa;EACb,YAAY;EACZ,yBAAyB;AAC3B;AACA;EACE,aAAa;EACb,UAAU;AACZ;AACA;;EAEE,cAAc;EACd,mBAAmB;EACnB,aAAa;EACb,YAAY;EACZ,yBAAyB;AAC3B;;AAEA;EACE,OAAO;AACT;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,uBAAuB;EACvB,SAAS;AACX;;AAEA;;EAEE,WAAW;EACX,aAAa;EACb,YAAY;EACZ,6BAA6B;AAC/B;;AAEA;;EAEE,sCAAsC;EACtC,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,SAAS;EACT,aAAa;EACb,mBAAmB;EACnB,6BAA6B;AAC/B;;AAEA;EACE,iBAAiB;EACjB,kBAAkB;EAClB,YAAY;EACZ,eAAe;EACf,iBAAiB;AACnB;;AAEA;;EAEE,6BAA6B;EAC7B,WAAW;AACb;;AAEA;EACE,aAAa;EACb,sBAAsB;AACxB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,mBAAmB;AACrB;;AAEA;EACE,kBAAkB;AACpB;;AAEA;IACI,uBAAuB;IACvB,YAAY;IACZ,cAAc;IACd,eAAe;IACf,eAAe;IACf,iBAAiB;AACrB;;AAEA;IACI,cAAc;AAClB","sourcesContent":[".main-content {\\n  display: grid;\\n  grid-template-columns: .5fr 3fr;\\n  grid-template-rows: auto 1fr;\\n  min-height: 100vh;\\n}\\n\\n.main-header {\\n  background-color: #232533;\\n  padding: 3rem;\\n  grid-column: 1 / 3;\\n  color: #ffffff;\\n}\\n\\n.main-aside-nav {\\n  grid-column: 1;\\n  background-color: #555869;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 1rem;\\n  padding: 1rem;\\n  align-items: center;\\n}\\n\\n.button-nav{\\n  width: 120px;\\n  background-color: transparent;\\n  border: none;\\n  font-size: 1rem;\\n  border-bottom: 1px solid #e57373;\\n  padding: 0.5rem 0;\\n}\\n\\n.button-nav:focus{\\n  color: rgb(37, 170, 163);\\n  background-color: #ffffffc6;\\n  border-radius: 10px;\\n  border-bottom-color: transparent;\\n  outline: none;\\n}\\n\\n.main-aside-nav h1{\\n  margin-top: 1.5rem;\\n}\\n\\n.button-project{\\n  background-color: transparent;\\n  border: none;\\n  font-size: 1rem;\\n  border-bottom: 1px solid #e57373;\\n  width: 140px;\\n}\\n\\n.button-project:focus{\\n  width: 140px;\\n  color: rgb(255, 255, 255);\\n  background-color: rgba(35, 35, 35, 0.844);\\n  border-radius: 10px;\\n  border-bottom-color: transparent;\\n  outline: none;\\n}\\n\\n.main{\\n  background-color: #5890CB;\\n}\\n\\n.task-section{\\n  width: 50vw;\\n  margin: 0 auto;\\n  margin: 2rem auto;\\n  text-align: center;\\n}\\n\\n.title-section{\\n  text-align: center;\\n  width: 200px;\\n  border-bottom: 1px solid rgb(0, 0, 0);\\n}\\n\\n.btn-add-task{\\n  text-align: center;\\n  width: 100px;\\n  border-bottom: 1px solid rgb(0, 0, 0);\\n  background-color: transparent;\\n  border: none;\\n  font-size: 1rem;\\n  border-bottom: 1px solid #e57373;\\n  padding: 0.5rem 0;\\n  margin-top: 1.5rem;\\n  font-weight: 700;\\n}\\n\\n.btn-add-task:focus{\\n  width: 200px;\\n  color: rgb(255, 255, 255);\\n  background-color: rgba(35, 35, 35, 0.844);\\n  border-radius: 10px;\\n  border-bottom-color: transparent;\\n  outline: none;\\n}\\n\\n.input-project-name{\\n  outline: none;\\n  padding: .3rem;\\n  border: none;\\n  background-color: transparent;\\n  border-bottom: 1px solid #e57373;\\n  color: #ffffff;\\n}\\n\\n.project-name{\\n  display: flex;\\n  gap: 1rem;\\n}\\n\\n.project-add,\\n.project-cancel{\\n  width: 100px;\\n  background-color: transparent;\\n  border: none;\\n}\\n\\n.project-add:active,\\n.project-cancel:active{\\n  background-color: rgba(0, 0, 0, 0.056);\\n  border-radius: 10px;\\n}\\n\\n.form-task{\\n  display: flex;\\n  flex-direction: column;\\n  padding-top: 2rem;\\n  gap: 1rem;\\n}\\n\\n.btn-task-name,\\n.description{\\n  padding: .5rem;\\n  border-radius: 10px;\\n  outline: none;\\n  border: none;\\n  border: 1px solid #000000;\\n}\\n.date-task{\\n  display: flex;\\n  gap: .5rem;\\n}\\n.date-task input,\\n.date-task select{\\n  padding: .5rem;\\n  border-radius: 10px;\\n  outline: none;\\n  border: none;\\n  border: 1px solid #000000;\\n}\\n\\n.date-task input{\\n  flex: 1;\\n}\\n\\n.btn-add-cancel{\\n  display: flex;\\n  flex-direction: row;\\n  justify-content: center;\\n  gap: 1rem;\\n}\\n\\n.btn-add,\\n.btn-cancel{\\n  width: 80px;\\n  outline: none;\\n  border: none;\\n  background-color: transparent;\\n}\\n\\n.btn-add:active,\\n.btn-cancel:active{\\n  background-color: rgba(0, 0, 0, 0.056);\\n  border-radius: 10px;\\n}\\n\\n.task-item {\\n  display: flex;\\n  align-items: center;\\n  gap: 15px;\\n  padding: 15px;\\n  margin-bottom: 10px;\\n  border-bottom: 1px solid #ddd;\\n}\\n\\n.task-priority {\\n  padding: 5px 12px;\\n  border-radius: 5px;\\n  color: white;\\n  font-size: 12px;\\n  font-weight: bold;\\n}\\n\\n.task-item.completed h3,\\n.task-item.completed p {\\n  text-decoration: line-through;\\n  color: gray;\\n}\\n\\n.project-list{\\n  display: flex;\\n  flex-direction: column;\\n}\\n\\n.project-name{\\n  display: flex;\\n  flex-direction: column;\\n  align-items: center;\\n}\\n\\n.input-project-name::placeholder{\\n  text-align: center;\\n}\\n\\n.delete-task {\\n    background: transparent;\\n    border: none;\\n    color: #000000;\\n    font-size: 24px;\\n    cursor: pointer;\\n    margin-left: auto;\\n}\\n\\n.delete-task:hover {\\n    color: #a00000;\\n}\\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);
//# sourceURL=[module]
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiNzczLmpzIiwibWFwcGluZ3MiOiI7Ozs7QUFBQTtBQUM2RztBQUNqQjtBQUM1Riw4QkFBOEIsbUZBQTJCLENBQUMsNEZBQXFDO0FBQy9GO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsT0FBTyxvRkFBb0YsVUFBVSxZQUFZLGFBQWEsYUFBYSxPQUFPLEtBQUssWUFBWSxXQUFXLFlBQVksV0FBVyxPQUFPLEtBQUssVUFBVSxZQUFZLFdBQVcsWUFBWSxXQUFXLFVBQVUsWUFBWSxPQUFPLEtBQUssVUFBVSxZQUFZLFdBQVcsVUFBVSxZQUFZLGFBQWEsT0FBTyxLQUFLLFlBQVksYUFBYSxhQUFhLGFBQWEsV0FBVyxNQUFNLEtBQUssWUFBWSxPQUFPLEtBQUssWUFBWSxXQUFXLFVBQVUsWUFBWSxXQUFXLE1BQU0sS0FBSyxVQUFVLFlBQVksYUFBYSxhQUFhLGFBQWEsV0FBVyxNQUFNLEtBQUssWUFBWSxPQUFPLEtBQUssVUFBVSxVQUFVLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxXQUFXLFlBQVksT0FBTyxLQUFLLFlBQVksV0FBVyxZQUFZLGFBQWEsV0FBVyxVQUFVLFlBQVksYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLFVBQVUsWUFBWSxhQUFhLGFBQWEsYUFBYSxXQUFXLE1BQU0sS0FBSyxVQUFVLFVBQVUsVUFBVSxZQUFZLGFBQWEsV0FBVyxPQUFPLEtBQUssVUFBVSxVQUFVLE1BQU0sTUFBTSxVQUFVLFlBQVksV0FBVyxNQUFNLE1BQU0sWUFBWSxhQUFhLE9BQU8sS0FBSyxVQUFVLFlBQVksYUFBYSxXQUFXLE1BQU0sTUFBTSxVQUFVLFlBQVksV0FBVyxVQUFVLFlBQVksTUFBTSxLQUFLLFVBQVUsVUFBVSxLQUFLLE1BQU0sVUFBVSxZQUFZLFdBQVcsVUFBVSxZQUFZLE9BQU8sS0FBSyxVQUFVLE1BQU0sS0FBSyxVQUFVLFlBQVksYUFBYSxXQUFXLE1BQU0sTUFBTSxVQUFVLFVBQVUsVUFBVSxZQUFZLE9BQU8sTUFBTSxZQUFZLGFBQWEsT0FBTyxLQUFLLFVBQVUsWUFBWSxXQUFXLFVBQVUsWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsV0FBVyxVQUFVLFlBQVksT0FBTyxNQUFNLFlBQVksV0FBVyxNQUFNLEtBQUssVUFBVSxZQUFZLE9BQU8sS0FBSyxVQUFVLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssWUFBWSxXQUFXLFVBQVUsVUFBVSxVQUFVLFlBQVksT0FBTyxLQUFLLFVBQVUseUNBQXlDLGtCQUFrQixvQ0FBb0MsaUNBQWlDLHNCQUFzQixHQUFHLGtCQUFrQiw4QkFBOEIsa0JBQWtCLHVCQUF1QixtQkFBbUIsR0FBRyxxQkFBcUIsbUJBQW1CLDhCQUE4QixrQkFBa0IsMkJBQTJCLGNBQWMsa0JBQWtCLHdCQUF3QixHQUFHLGdCQUFnQixpQkFBaUIsa0NBQWtDLGlCQUFpQixvQkFBb0IscUNBQXFDLHNCQUFzQixHQUFHLHNCQUFzQiw2QkFBNkIsZ0NBQWdDLHdCQUF3QixxQ0FBcUMsa0JBQWtCLEdBQUcsdUJBQXVCLHVCQUF1QixHQUFHLG9CQUFvQixrQ0FBa0MsaUJBQWlCLG9CQUFvQixxQ0FBcUMsaUJBQWlCLEdBQUcsMEJBQTBCLGlCQUFpQiw4QkFBOEIsOENBQThDLHdCQUF3QixxQ0FBcUMsa0JBQWtCLEdBQUcsVUFBVSw4QkFBOEIsR0FBRyxrQkFBa0IsZ0JBQWdCLG1CQUFtQixzQkFBc0IsdUJBQXVCLEdBQUcsbUJBQW1CLHVCQUF1QixpQkFBaUIsMENBQTBDLEdBQUcsa0JBQWtCLHVCQUF1QixpQkFBaUIsMENBQTBDLGtDQUFrQyxpQkFBaUIsb0JBQW9CLHFDQUFxQyxzQkFBc0IsdUJBQXVCLHFCQUFxQixHQUFHLHdCQUF3QixpQkFBaUIsOEJBQThCLDhDQUE4Qyx3QkFBd0IscUNBQXFDLGtCQUFrQixHQUFHLHdCQUF3QixrQkFBa0IsbUJBQW1CLGlCQUFpQixrQ0FBa0MscUNBQXFDLG1CQUFtQixHQUFHLGtCQUFrQixrQkFBa0IsY0FBYyxHQUFHLG1DQUFtQyxpQkFBaUIsa0NBQWtDLGlCQUFpQixHQUFHLGlEQUFpRCwyQ0FBMkMsd0JBQXdCLEdBQUcsZUFBZSxrQkFBa0IsMkJBQTJCLHNCQUFzQixjQUFjLEdBQUcsa0NBQWtDLG1CQUFtQix3QkFBd0Isa0JBQWtCLGlCQUFpQiw4QkFBOEIsR0FBRyxhQUFhLGtCQUFrQixlQUFlLEdBQUcsdUNBQXVDLG1CQUFtQix3QkFBd0Isa0JBQWtCLGlCQUFpQiw4QkFBOEIsR0FBRyxxQkFBcUIsWUFBWSxHQUFHLG9CQUFvQixrQkFBa0Isd0JBQXdCLDRCQUE0QixjQUFjLEdBQUcsMkJBQTJCLGdCQUFnQixrQkFBa0IsaUJBQWlCLGtDQUFrQyxHQUFHLHlDQUF5QywyQ0FBMkMsd0JBQXdCLEdBQUcsZ0JBQWdCLGtCQUFrQix3QkFBd0IsY0FBYyxrQkFBa0Isd0JBQXdCLGtDQUFrQyxHQUFHLG9CQUFvQixzQkFBc0IsdUJBQXVCLGlCQUFpQixvQkFBb0Isc0JBQXNCLEdBQUcsc0RBQXNELGtDQUFrQyxnQkFBZ0IsR0FBRyxrQkFBa0Isa0JBQWtCLDJCQUEyQixHQUFHLGtCQUFrQixrQkFBa0IsMkJBQTJCLHdCQUF3QixHQUFHLHFDQUFxQyx1QkFBdUIsR0FBRyxrQkFBa0IsOEJBQThCLG1CQUFtQixxQkFBcUIsc0JBQXNCLHNCQUFzQix3QkFBd0IsR0FBRyx3QkFBd0IscUJBQXFCLEdBQUcscUJBQXFCO0FBQzN4TDtBQUNBLGlFQUFlLHVCQUF1QixFQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL3N0eWxlL2RvbS5jc3M/MGRlYSJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBJbXBvcnRzXG5pbXBvcnQgX19fQ1NTX0xPQURFUl9BUElfU09VUkNFTUFQX0lNUE9SVF9fXyBmcm9tIFwiLi4vLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL3NvdXJjZU1hcHMuanNcIjtcbmltcG9ydCBfX19DU1NfTE9BREVSX0FQSV9JTVBPUlRfX18gZnJvbSBcIi4uLy4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9hcGkuanNcIjtcbnZhciBfX19DU1NfTE9BREVSX0VYUE9SVF9fXyA9IF9fX0NTU19MT0FERVJfQVBJX0lNUE9SVF9fXyhfX19DU1NfTE9BREVSX0FQSV9TT1VSQ0VNQVBfSU1QT1JUX19fKTtcbi8vIE1vZHVsZVxuX19fQ1NTX0xPQURFUl9FWFBPUlRfX18ucHVzaChbbW9kdWxlLmlkLCBgLm1haW4tY29udGVudCB7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogLjVmciAzZnI7XG4gIGdyaWQtdGVtcGxhdGUtcm93czogYXV0byAxZnI7XG4gIG1pbi1oZWlnaHQ6IDEwMHZoO1xufVxuXG4ubWFpbi1oZWFkZXIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMjMyNTMzO1xuICBwYWRkaW5nOiAzcmVtO1xuICBncmlkLWNvbHVtbjogMSAvIDM7XG4gIGNvbG9yOiAjZmZmZmZmO1xufVxuXG4ubWFpbi1hc2lkZS1uYXYge1xuICBncmlkLWNvbHVtbjogMTtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzU1NTg2OTtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgZ2FwOiAxcmVtO1xuICBwYWRkaW5nOiAxcmVtO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4uYnV0dG9uLW5hdntcbiAgd2lkdGg6IDEyMHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiB0cmFuc3BhcmVudDtcbiAgYm9yZGVyOiBub25lO1xuICBmb250LXNpemU6IDFyZW07XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZTU3MzczO1xuICBwYWRkaW5nOiAwLjVyZW0gMDtcbn1cblxuLmJ1dHRvbi1uYXY6Zm9jdXN7XG4gIGNvbG9yOiByZ2IoMzcsIDE3MCwgMTYzKTtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZmM2O1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICBib3JkZXItYm90dG9tLWNvbG9yOiB0cmFuc3BhcmVudDtcbiAgb3V0bGluZTogbm9uZTtcbn1cblxuLm1haW4tYXNpZGUtbmF2IGgxe1xuICBtYXJnaW4tdG9wOiAxLjVyZW07XG59XG5cbi5idXR0b24tcHJvamVjdHtcbiAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG4gIGJvcmRlcjogbm9uZTtcbiAgZm9udC1zaXplOiAxcmVtO1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2U1NzM3MztcbiAgd2lkdGg6IDE0MHB4O1xufVxuXG4uYnV0dG9uLXByb2plY3Q6Zm9jdXN7XG4gIHdpZHRoOiAxNDBweDtcbiAgY29sb3I6IHJnYigyNTUsIDI1NSwgMjU1KTtcbiAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgzNSwgMzUsIDM1LCAwLjg0NCk7XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gIGJvcmRlci1ib3R0b20tY29sb3I6IHRyYW5zcGFyZW50O1xuICBvdXRsaW5lOiBub25lO1xufVxuXG4ubWFpbntcbiAgYmFja2dyb3VuZC1jb2xvcjogIzU4OTBDQjtcbn1cblxuLnRhc2stc2VjdGlvbntcbiAgd2lkdGg6IDUwdnc7XG4gIG1hcmdpbjogMCBhdXRvO1xuICBtYXJnaW46IDJyZW0gYXV0bztcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuXG4udGl0bGUtc2VjdGlvbntcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICB3aWR0aDogMjAwcHg7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCByZ2IoMCwgMCwgMCk7XG59XG5cbi5idG4tYWRkLXRhc2t7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgd2lkdGg6IDEwMHB4O1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgcmdiKDAsIDAsIDApO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiB0cmFuc3BhcmVudDtcbiAgYm9yZGVyOiBub25lO1xuICBmb250LXNpemU6IDFyZW07XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZTU3MzczO1xuICBwYWRkaW5nOiAwLjVyZW0gMDtcbiAgbWFyZ2luLXRvcDogMS41cmVtO1xuICBmb250LXdlaWdodDogNzAwO1xufVxuXG4uYnRuLWFkZC10YXNrOmZvY3Vze1xuICB3aWR0aDogMjAwcHg7XG4gIGNvbG9yOiByZ2IoMjU1LCAyNTUsIDI1NSk7XG4gIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMzUsIDM1LCAzNSwgMC44NDQpO1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICBib3JkZXItYm90dG9tLWNvbG9yOiB0cmFuc3BhcmVudDtcbiAgb3V0bGluZTogbm9uZTtcbn1cblxuLmlucHV0LXByb2plY3QtbmFtZXtcbiAgb3V0bGluZTogbm9uZTtcbiAgcGFkZGluZzogLjNyZW07XG4gIGJvcmRlcjogbm9uZTtcbiAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZTU3MzczO1xuICBjb2xvcjogI2ZmZmZmZjtcbn1cblxuLnByb2plY3QtbmFtZXtcbiAgZGlzcGxheTogZmxleDtcbiAgZ2FwOiAxcmVtO1xufVxuXG4ucHJvamVjdC1hZGQsXG4ucHJvamVjdC1jYW5jZWx7XG4gIHdpZHRoOiAxMDBweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG4gIGJvcmRlcjogbm9uZTtcbn1cblxuLnByb2plY3QtYWRkOmFjdGl2ZSxcbi5wcm9qZWN0LWNhbmNlbDphY3RpdmV7XG4gIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMCwgMCwgMCwgMC4wNTYpO1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xufVxuXG4uZm9ybS10YXNre1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBwYWRkaW5nLXRvcDogMnJlbTtcbiAgZ2FwOiAxcmVtO1xufVxuXG4uYnRuLXRhc2stbmFtZSxcbi5kZXNjcmlwdGlvbntcbiAgcGFkZGluZzogLjVyZW07XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gIG91dGxpbmU6IG5vbmU7XG4gIGJvcmRlcjogbm9uZTtcbiAgYm9yZGVyOiAxcHggc29saWQgIzAwMDAwMDtcbn1cbi5kYXRlLXRhc2t7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGdhcDogLjVyZW07XG59XG4uZGF0ZS10YXNrIGlucHV0LFxuLmRhdGUtdGFzayBzZWxlY3R7XG4gIHBhZGRpbmc6IC41cmVtO1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICBvdXRsaW5lOiBub25lO1xuICBib3JkZXI6IG5vbmU7XG4gIGJvcmRlcjogMXB4IHNvbGlkICMwMDAwMDA7XG59XG5cbi5kYXRlLXRhc2sgaW5wdXR7XG4gIGZsZXg6IDE7XG59XG5cbi5idG4tYWRkLWNhbmNlbHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGdhcDogMXJlbTtcbn1cblxuLmJ0bi1hZGQsXG4uYnRuLWNhbmNlbHtcbiAgd2lkdGg6IDgwcHg7XG4gIG91dGxpbmU6IG5vbmU7XG4gIGJvcmRlcjogbm9uZTtcbiAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG59XG5cbi5idG4tYWRkOmFjdGl2ZSxcbi5idG4tY2FuY2VsOmFjdGl2ZXtcbiAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgwLCAwLCAwLCAwLjA1Nik7XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG59XG5cbi50YXNrLWl0ZW0ge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDE1cHg7XG4gIHBhZGRpbmc6IDE1cHg7XG4gIG1hcmdpbi1ib3R0b206IDEwcHg7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZGRkO1xufVxuXG4udGFzay1wcmlvcml0eSB7XG4gIHBhZGRpbmc6IDVweCAxMnB4O1xuICBib3JkZXItcmFkaXVzOiA1cHg7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBmb250LXdlaWdodDogYm9sZDtcbn1cblxuLnRhc2staXRlbS5jb21wbGV0ZWQgaDMsXG4udGFzay1pdGVtLmNvbXBsZXRlZCBwIHtcbiAgdGV4dC1kZWNvcmF0aW9uOiBsaW5lLXRocm91Z2g7XG4gIGNvbG9yOiBncmF5O1xufVxuXG4ucHJvamVjdC1saXN0e1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xufVxuXG4ucHJvamVjdC1uYW1le1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4uaW5wdXQtcHJvamVjdC1uYW1lOjpwbGFjZWhvbGRlcntcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuXG4uZGVsZXRlLXRhc2sge1xuICAgIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICAgIGJvcmRlcjogbm9uZTtcbiAgICBjb2xvcjogIzAwMDAwMDtcbiAgICBmb250LXNpemU6IDI0cHg7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIG1hcmdpbi1sZWZ0OiBhdXRvO1xufVxuXG4uZGVsZXRlLXRhc2s6aG92ZXIge1xuICAgIGNvbG9yOiAjYTAwMDAwO1xufVxuYCwgXCJcIix7XCJ2ZXJzaW9uXCI6MyxcInNvdXJjZXNcIjpbXCJ3ZWJwYWNrOi8vLi9zcmMvc3R5bGUvZG9tLmNzc1wiXSxcIm5hbWVzXCI6W10sXCJtYXBwaW5nc1wiOlwiQUFBQTtFQUNFLGFBQWE7RUFDYiwrQkFBK0I7RUFDL0IsNEJBQTRCO0VBQzVCLGlCQUFpQjtBQUNuQjs7QUFFQTtFQUNFLHlCQUF5QjtFQUN6QixhQUFhO0VBQ2Isa0JBQWtCO0VBQ2xCLGNBQWM7QUFDaEI7O0FBRUE7RUFDRSxjQUFjO0VBQ2QseUJBQXlCO0VBQ3pCLGFBQWE7RUFDYixzQkFBc0I7RUFDdEIsU0FBUztFQUNULGFBQWE7RUFDYixtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSxZQUFZO0VBQ1osNkJBQTZCO0VBQzdCLFlBQVk7RUFDWixlQUFlO0VBQ2YsZ0NBQWdDO0VBQ2hDLGlCQUFpQjtBQUNuQjs7QUFFQTtFQUNFLHdCQUF3QjtFQUN4QiwyQkFBMkI7RUFDM0IsbUJBQW1CO0VBQ25CLGdDQUFnQztFQUNoQyxhQUFhO0FBQ2Y7O0FBRUE7RUFDRSxrQkFBa0I7QUFDcEI7O0FBRUE7RUFDRSw2QkFBNkI7RUFDN0IsWUFBWTtFQUNaLGVBQWU7RUFDZixnQ0FBZ0M7RUFDaEMsWUFBWTtBQUNkOztBQUVBO0VBQ0UsWUFBWTtFQUNaLHlCQUF5QjtFQUN6Qix5Q0FBeUM7RUFDekMsbUJBQW1CO0VBQ25CLGdDQUFnQztFQUNoQyxhQUFhO0FBQ2Y7O0FBRUE7RUFDRSx5QkFBeUI7QUFDM0I7O0FBRUE7RUFDRSxXQUFXO0VBQ1gsY0FBYztFQUNkLGlCQUFpQjtFQUNqQixrQkFBa0I7QUFDcEI7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsWUFBWTtFQUNaLHFDQUFxQztBQUN2Qzs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixZQUFZO0VBQ1oscUNBQXFDO0VBQ3JDLDZCQUE2QjtFQUM3QixZQUFZO0VBQ1osZUFBZTtFQUNmLGdDQUFnQztFQUNoQyxpQkFBaUI7RUFDakIsa0JBQWtCO0VBQ2xCLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLFlBQVk7RUFDWix5QkFBeUI7RUFDekIseUNBQXlDO0VBQ3pDLG1CQUFtQjtFQUNuQixnQ0FBZ0M7RUFDaEMsYUFBYTtBQUNmOztBQUVBO0VBQ0UsYUFBYTtFQUNiLGNBQWM7RUFDZCxZQUFZO0VBQ1osNkJBQTZCO0VBQzdCLGdDQUFnQztFQUNoQyxjQUFjO0FBQ2hCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLFNBQVM7QUFDWDs7QUFFQTs7RUFFRSxZQUFZO0VBQ1osNkJBQTZCO0VBQzdCLFlBQVk7QUFDZDs7QUFFQTs7RUFFRSxzQ0FBc0M7RUFDdEMsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLHNCQUFzQjtFQUN0QixpQkFBaUI7RUFDakIsU0FBUztBQUNYOztBQUVBOztFQUVFLGNBQWM7RUFDZCxtQkFBbUI7RUFDbkIsYUFBYTtFQUNiLFlBQVk7RUFDWix5QkFBeUI7QUFDM0I7QUFDQTtFQUNFLGFBQWE7RUFDYixVQUFVO0FBQ1o7QUFDQTs7RUFFRSxjQUFjO0VBQ2QsbUJBQW1CO0VBQ25CLGFBQWE7RUFDYixZQUFZO0VBQ1oseUJBQXlCO0FBQzNCOztBQUVBO0VBQ0UsT0FBTztBQUNUOztBQUVBO0VBQ0UsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQix1QkFBdUI7RUFDdkIsU0FBUztBQUNYOztBQUVBOztFQUVFLFdBQVc7RUFDWCxhQUFhO0VBQ2IsWUFBWTtFQUNaLDZCQUE2QjtBQUMvQjs7QUFFQTs7RUFFRSxzQ0FBc0M7RUFDdEMsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQixTQUFTO0VBQ1QsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQiw2QkFBNkI7QUFDL0I7O0FBRUE7RUFDRSxpQkFBaUI7RUFDakIsa0JBQWtCO0VBQ2xCLFlBQVk7RUFDWixlQUFlO0VBQ2YsaUJBQWlCO0FBQ25COztBQUVBOztFQUVFLDZCQUE2QjtFQUM3QixXQUFXO0FBQ2I7O0FBRUE7RUFDRSxhQUFhO0VBQ2Isc0JBQXNCO0FBQ3hCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLHNCQUFzQjtFQUN0QixtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSxrQkFBa0I7QUFDcEI7O0FBRUE7SUFDSSx1QkFBdUI7SUFDdkIsWUFBWTtJQUNaLGNBQWM7SUFDZCxlQUFlO0lBQ2YsZUFBZTtJQUNmLGlCQUFpQjtBQUNyQjs7QUFFQTtJQUNJLGNBQWM7QUFDbEJcIixcInNvdXJjZXNDb250ZW50XCI6W1wiLm1haW4tY29udGVudCB7XFxuICBkaXNwbGF5OiBncmlkO1xcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAuNWZyIDNmcjtcXG4gIGdyaWQtdGVtcGxhdGUtcm93czogYXV0byAxZnI7XFxuICBtaW4taGVpZ2h0OiAxMDB2aDtcXG59XFxuXFxuLm1haW4taGVhZGVyIHtcXG4gIGJhY2tncm91bmQtY29sb3I6ICMyMzI1MzM7XFxuICBwYWRkaW5nOiAzcmVtO1xcbiAgZ3JpZC1jb2x1bW46IDEgLyAzO1xcbiAgY29sb3I6ICNmZmZmZmY7XFxufVxcblxcbi5tYWluLWFzaWRlLW5hdiB7XFxuICBncmlkLWNvbHVtbjogMTtcXG4gIGJhY2tncm91bmQtY29sb3I6ICM1NTU4Njk7XFxuICBkaXNwbGF5OiBmbGV4O1xcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcXG4gIGdhcDogMXJlbTtcXG4gIHBhZGRpbmc6IDFyZW07XFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcbn1cXG5cXG4uYnV0dG9uLW5hdntcXG4gIHdpZHRoOiAxMjBweDtcXG4gIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xcbiAgYm9yZGVyOiBub25lO1xcbiAgZm9udC1zaXplOiAxcmVtO1xcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlNTczNzM7XFxuICBwYWRkaW5nOiAwLjVyZW0gMDtcXG59XFxuXFxuLmJ1dHRvbi1uYXY6Zm9jdXN7XFxuICBjb2xvcjogcmdiKDM3LCAxNzAsIDE2Myk7XFxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmYzY7XFxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xcbiAgYm9yZGVyLWJvdHRvbS1jb2xvcjogdHJhbnNwYXJlbnQ7XFxuICBvdXRsaW5lOiBub25lO1xcbn1cXG5cXG4ubWFpbi1hc2lkZS1uYXYgaDF7XFxuICBtYXJnaW4tdG9wOiAxLjVyZW07XFxufVxcblxcbi5idXR0b24tcHJvamVjdHtcXG4gIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xcbiAgYm9yZGVyOiBub25lO1xcbiAgZm9udC1zaXplOiAxcmVtO1xcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlNTczNzM7XFxuICB3aWR0aDogMTQwcHg7XFxufVxcblxcbi5idXR0b24tcHJvamVjdDpmb2N1c3tcXG4gIHdpZHRoOiAxNDBweDtcXG4gIGNvbG9yOiByZ2IoMjU1LCAyNTUsIDI1NSk7XFxuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDM1LCAzNSwgMzUsIDAuODQ0KTtcXG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XFxuICBib3JkZXItYm90dG9tLWNvbG9yOiB0cmFuc3BhcmVudDtcXG4gIG91dGxpbmU6IG5vbmU7XFxufVxcblxcbi5tYWlue1xcbiAgYmFja2dyb3VuZC1jb2xvcjogIzU4OTBDQjtcXG59XFxuXFxuLnRhc2stc2VjdGlvbntcXG4gIHdpZHRoOiA1MHZ3O1xcbiAgbWFyZ2luOiAwIGF1dG87XFxuICBtYXJnaW46IDJyZW0gYXV0bztcXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcXG59XFxuXFxuLnRpdGxlLXNlY3Rpb257XFxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XFxuICB3aWR0aDogMjAwcHg7XFxuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgcmdiKDAsIDAsIDApO1xcbn1cXG5cXG4uYnRuLWFkZC10YXNre1xcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xcbiAgd2lkdGg6IDEwMHB4O1xcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHJnYigwLCAwLCAwKTtcXG4gIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xcbiAgYm9yZGVyOiBub25lO1xcbiAgZm9udC1zaXplOiAxcmVtO1xcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlNTczNzM7XFxuICBwYWRkaW5nOiAwLjVyZW0gMDtcXG4gIG1hcmdpbi10b3A6IDEuNXJlbTtcXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XFxufVxcblxcbi5idG4tYWRkLXRhc2s6Zm9jdXN7XFxuICB3aWR0aDogMjAwcHg7XFxuICBjb2xvcjogcmdiKDI1NSwgMjU1LCAyNTUpO1xcbiAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgzNSwgMzUsIDM1LCAwLjg0NCk7XFxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xcbiAgYm9yZGVyLWJvdHRvbS1jb2xvcjogdHJhbnNwYXJlbnQ7XFxuICBvdXRsaW5lOiBub25lO1xcbn1cXG5cXG4uaW5wdXQtcHJvamVjdC1uYW1le1xcbiAgb3V0bGluZTogbm9uZTtcXG4gIHBhZGRpbmc6IC4zcmVtO1xcbiAgYm9yZGVyOiBub25lO1xcbiAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XFxuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2U1NzM3MztcXG4gIGNvbG9yOiAjZmZmZmZmO1xcbn1cXG5cXG4ucHJvamVjdC1uYW1le1xcbiAgZGlzcGxheTogZmxleDtcXG4gIGdhcDogMXJlbTtcXG59XFxuXFxuLnByb2plY3QtYWRkLFxcbi5wcm9qZWN0LWNhbmNlbHtcXG4gIHdpZHRoOiAxMDBweDtcXG4gIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xcbiAgYm9yZGVyOiBub25lO1xcbn1cXG5cXG4ucHJvamVjdC1hZGQ6YWN0aXZlLFxcbi5wcm9qZWN0LWNhbmNlbDphY3RpdmV7XFxuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDAsIDAsIDAsIDAuMDU2KTtcXG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XFxufVxcblxcbi5mb3JtLXRhc2t7XFxuICBkaXNwbGF5OiBmbGV4O1xcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcXG4gIHBhZGRpbmctdG9wOiAycmVtO1xcbiAgZ2FwOiAxcmVtO1xcbn1cXG5cXG4uYnRuLXRhc2stbmFtZSxcXG4uZGVzY3JpcHRpb257XFxuICBwYWRkaW5nOiAuNXJlbTtcXG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XFxuICBvdXRsaW5lOiBub25lO1xcbiAgYm9yZGVyOiBub25lO1xcbiAgYm9yZGVyOiAxcHggc29saWQgIzAwMDAwMDtcXG59XFxuLmRhdGUtdGFza3tcXG4gIGRpc3BsYXk6IGZsZXg7XFxuICBnYXA6IC41cmVtO1xcbn1cXG4uZGF0ZS10YXNrIGlucHV0LFxcbi5kYXRlLXRhc2sgc2VsZWN0e1xcbiAgcGFkZGluZzogLjVyZW07XFxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xcbiAgb3V0bGluZTogbm9uZTtcXG4gIGJvcmRlcjogbm9uZTtcXG4gIGJvcmRlcjogMXB4IHNvbGlkICMwMDAwMDA7XFxufVxcblxcbi5kYXRlLXRhc2sgaW5wdXR7XFxuICBmbGV4OiAxO1xcbn1cXG5cXG4uYnRuLWFkZC1jYW5jZWx7XFxuICBkaXNwbGF5OiBmbGV4O1xcbiAgZmxleC1kaXJlY3Rpb246IHJvdztcXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xcbiAgZ2FwOiAxcmVtO1xcbn1cXG5cXG4uYnRuLWFkZCxcXG4uYnRuLWNhbmNlbHtcXG4gIHdpZHRoOiA4MHB4O1xcbiAgb3V0bGluZTogbm9uZTtcXG4gIGJvcmRlcjogbm9uZTtcXG4gIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xcbn1cXG5cXG4uYnRuLWFkZDphY3RpdmUsXFxuLmJ0bi1jYW5jZWw6YWN0aXZle1xcbiAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgwLCAwLCAwLCAwLjA1Nik7XFxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xcbn1cXG5cXG4udGFzay1pdGVtIHtcXG4gIGRpc3BsYXk6IGZsZXg7XFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcbiAgZ2FwOiAxNXB4O1xcbiAgcGFkZGluZzogMTVweDtcXG4gIG1hcmdpbi1ib3R0b206IDEwcHg7XFxuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2RkZDtcXG59XFxuXFxuLnRhc2stcHJpb3JpdHkge1xcbiAgcGFkZGluZzogNXB4IDEycHg7XFxuICBib3JkZXItcmFkaXVzOiA1cHg7XFxuICBjb2xvcjogd2hpdGU7XFxuICBmb250LXNpemU6IDEycHg7XFxuICBmb250LXdlaWdodDogYm9sZDtcXG59XFxuXFxuLnRhc2staXRlbS5jb21wbGV0ZWQgaDMsXFxuLnRhc2staXRlbS5jb21wbGV0ZWQgcCB7XFxuICB0ZXh0LWRlY29yYXRpb246IGxpbmUtdGhyb3VnaDtcXG4gIGNvbG9yOiBncmF5O1xcbn1cXG5cXG4ucHJvamVjdC1saXN0e1xcbiAgZGlzcGxheTogZmxleDtcXG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XFxufVxcblxcbi5wcm9qZWN0LW5hbWV7XFxuICBkaXNwbGF5OiBmbGV4O1xcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxufVxcblxcbi5pbnB1dC1wcm9qZWN0LW5hbWU6OnBsYWNlaG9sZGVye1xcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xcbn1cXG5cXG4uZGVsZXRlLXRhc2sge1xcbiAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcXG4gICAgYm9yZGVyOiBub25lO1xcbiAgICBjb2xvcjogIzAwMDAwMDtcXG4gICAgZm9udC1zaXplOiAyNHB4O1xcbiAgICBjdXJzb3I6IHBvaW50ZXI7XFxuICAgIG1hcmdpbi1sZWZ0OiBhdXRvO1xcbn1cXG5cXG4uZGVsZXRlLXRhc2s6aG92ZXIge1xcbiAgICBjb2xvcjogI2EwMDAwMDtcXG59XFxuXCJdLFwic291cmNlUm9vdFwiOlwiXCJ9XSk7XG4vLyBFeHBvcnRzXG5leHBvcnQgZGVmYXVsdCBfX19DU1NfTE9BREVSX0VYUE9SVF9fXztcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==
//# sourceURL=webpack-internal:///773

}`)},142(module,__webpack_exports__,__webpack_require__){eval(`{/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(106);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_dom_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(773);
// Imports




var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
___CSS_LOADER_EXPORT___.i(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A);
___CSS_LOADER_EXPORT___.i(_node_modules_css_loader_dist_cjs_js_dom_css__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A);
// Module
___CSS_LOADER_EXPORT___.push([module.id, \`\`, "",{"version":3,"sources":[],"names":[],"mappings":"","sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);
//# sourceURL=[module]
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiMTQyLmpzIiwibWFwcGluZ3MiOiI7Ozs7OztBQUFBO0FBQzZHO0FBQ2pCO0FBQ1k7QUFDRjtBQUN0Ryw4QkFBOEIsbUZBQTJCLENBQUMsNEZBQXFDO0FBQy9GLDBCQUEwQiwrRkFBaUM7QUFDM0QsMEJBQTBCLDZGQUFpQztBQUMzRDtBQUNBLGlEQUFpRCxrRUFBa0U7QUFDbkg7QUFDQSxpRUFBZSx1QkFBdUIsRUFBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvZG8tbGlzdC8uL3NyYy9zdHlsZS9tYWluLmNzcz84ZWM1Il0sInNvdXJjZXNDb250ZW50IjpbIi8vIEltcG9ydHNcbmltcG9ydCBfX19DU1NfTE9BREVSX0FQSV9TT1VSQ0VNQVBfSU1QT1JUX19fIGZyb20gXCIuLi8uLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvc291cmNlTWFwcy5qc1wiO1xuaW1wb3J0IF9fX0NTU19MT0FERVJfQVBJX0lNUE9SVF9fXyBmcm9tIFwiLi4vLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL2FwaS5qc1wiO1xuaW1wb3J0IF9fX0NTU19MT0FERVJfQVRfUlVMRV9JTVBPUlRfMF9fXyBmcm9tIFwiLSEuLi8uLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L2Nqcy5qcyEuL3N0eWxlLmNzc1wiO1xuaW1wb3J0IF9fX0NTU19MT0FERVJfQVRfUlVMRV9JTVBPUlRfMV9fXyBmcm9tIFwiLSEuLi8uLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L2Nqcy5qcyEuL2RvbS5jc3NcIjtcbnZhciBfX19DU1NfTE9BREVSX0VYUE9SVF9fXyA9IF9fX0NTU19MT0FERVJfQVBJX0lNUE9SVF9fXyhfX19DU1NfTE9BREVSX0FQSV9TT1VSQ0VNQVBfSU1QT1JUX19fKTtcbl9fX0NTU19MT0FERVJfRVhQT1JUX19fLmkoX19fQ1NTX0xPQURFUl9BVF9SVUxFX0lNUE9SVF8wX19fKTtcbl9fX0NTU19MT0FERVJfRVhQT1JUX19fLmkoX19fQ1NTX0xPQURFUl9BVF9SVUxFX0lNUE9SVF8xX19fKTtcbi8vIE1vZHVsZVxuX19fQ1NTX0xPQURFUl9FWFBPUlRfX18ucHVzaChbbW9kdWxlLmlkLCBgYCwgXCJcIix7XCJ2ZXJzaW9uXCI6MyxcInNvdXJjZXNcIjpbXSxcIm5hbWVzXCI6W10sXCJtYXBwaW5nc1wiOlwiXCIsXCJzb3VyY2VSb290XCI6XCJcIn1dKTtcbi8vIEV4cG9ydHNcbmV4cG9ydCBkZWZhdWx0IF9fX0NTU19MT0FERVJfRVhQT1JUX19fO1xuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9
//# sourceURL=webpack-internal:///142

}`)},106(module,__webpack_exports__,__webpack_require__){eval(`{/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
___CSS_LOADER_EXPORT___.push([module.id, "@import url(https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap);"]);
// Module
___CSS_LOADER_EXPORT___.push([module.id, \`*,
*::before,
*::after{
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Inter', sans-serif;
}

html{
  scroll-behavior: smooth;
}

body{
  min-height: 100vh;
  line-height: 1.5;
  font-family: Arial, sans-serif;
}

/* Lists */
ul, ol, li{
  list-style: none;
}

/* Links */
a{
text-decoration: none;
  color: inherit;
}

/* Images */
img{
  display: block;
  max-width: 100%;
}

/* Forms */
button, input,
textarea, select{
  font: inherit;
}

/* Global containers */
.main-container{
  width: 90%;
  margin: auto;
}

button{
cursor: pointer;
}
\`, "",{"version":3,"sources":["webpack://./src/style/style.css"],"names":[],"mappings":"AAEA;;;EAGE,SAAS;EACT,UAAU;EACV,sBAAsB;EACtB,gCAAgC;AAClC;;AAEA;EACE,uBAAuB;AACzB;;AAEA;EACE,iBAAiB;EACjB,gBAAgB;EAChB,8BAA8B;AAChC;;AAEA,UAAU;AACV;EACE,gBAAgB;AAClB;;AAEA,UAAU;AACV;AACA,qBAAqB;EACnB,cAAc;AAChB;;AAEA,WAAW;AACX;EACE,cAAc;EACd,eAAe;AACjB;;AAEA,UAAU;AACV;;EAEE,aAAa;AACf;;AAEA,sBAAsB;AACtB;EACE,UAAU;EACV,YAAY;AACd;;AAEA;AACA,eAAe;AACf","sourcesContent":["@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');\\n\\n*,\\n*::before,\\n*::after{\\n  margin: 0;\\n  padding: 0;\\n  box-sizing: border-box;\\n  font-family: 'Inter', sans-serif;\\n}\\n\\nhtml{\\n  scroll-behavior: smooth;\\n}\\n\\nbody{\\n  min-height: 100vh;\\n  line-height: 1.5;\\n  font-family: Arial, sans-serif;\\n}\\n\\n/* Lists */\\nul, ol, li{\\n  list-style: none;\\n}\\n\\n/* Links */\\na{\\ntext-decoration: none;\\n  color: inherit;\\n}\\n\\n/* Images */\\nimg{\\n  display: block;\\n  max-width: 100%;\\n}\\n\\n/* Forms */\\nbutton, input,\\ntextarea, select{\\n  font: inherit;\\n}\\n\\n/* Global containers */\\n.main-container{\\n  width: 90%;\\n  margin: auto;\\n}\\n\\nbutton{\\ncursor: pointer;\\n}\\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);
//# sourceURL=[module]
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiMTA2LmpzIiwibWFwcGluZ3MiOiI7Ozs7QUFBQTtBQUM2RztBQUNqQjtBQUM1Riw4QkFBOEIsbUZBQTJCLENBQUMsNEZBQXFDO0FBQy9GLDhHQUE4RyxJQUFJLElBQUksa0JBQWtCO0FBQ3hJO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLE9BQU8sd0ZBQXdGLFVBQVUsVUFBVSxZQUFZLGFBQWEsT0FBTyxLQUFLLFlBQVksT0FBTyxLQUFLLFlBQVksYUFBYSxhQUFhLE9BQU8sVUFBVSxLQUFLLFlBQVksT0FBTyxVQUFVLEtBQUssWUFBWSxXQUFXLE9BQU8sVUFBVSxLQUFLLFVBQVUsVUFBVSxPQUFPLFVBQVUsTUFBTSxVQUFVLE1BQU0sWUFBWSxNQUFNLFVBQVUsVUFBVSxNQUFNLEtBQUssVUFBVSw4RkFBOEYsSUFBSSxJQUFJLG1CQUFtQiw2QkFBNkIsY0FBYyxlQUFlLDJCQUEyQixxQ0FBcUMsR0FBRyxTQUFTLDRCQUE0QixHQUFHLFNBQVMsc0JBQXNCLHFCQUFxQixtQ0FBbUMsR0FBRyw0QkFBNEIscUJBQXFCLEdBQUcsbUJBQW1CLHdCQUF3QixtQkFBbUIsR0FBRyxzQkFBc0IsbUJBQW1CLG9CQUFvQixHQUFHLGtEQUFrRCxrQkFBa0IsR0FBRyw2Q0FBNkMsZUFBZSxpQkFBaUIsR0FBRyxXQUFXLGtCQUFrQixHQUFHLHFCQUFxQjtBQUMxcUM7QUFDQSxpRUFBZSx1QkFBdUIsRUFBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvZG8tbGlzdC8uL3NyYy9zdHlsZS9zdHlsZS5jc3M/OGJiYiJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBJbXBvcnRzXG5pbXBvcnQgX19fQ1NTX0xPQURFUl9BUElfU09VUkNFTUFQX0lNUE9SVF9fXyBmcm9tIFwiLi4vLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL3NvdXJjZU1hcHMuanNcIjtcbmltcG9ydCBfX19DU1NfTE9BREVSX0FQSV9JTVBPUlRfX18gZnJvbSBcIi4uLy4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9hcGkuanNcIjtcbnZhciBfX19DU1NfTE9BREVSX0VYUE9SVF9fXyA9IF9fX0NTU19MT0FERVJfQVBJX0lNUE9SVF9fXyhfX19DU1NfTE9BREVSX0FQSV9TT1VSQ0VNQVBfSU1QT1JUX19fKTtcbl9fX0NTU19MT0FERVJfRVhQT1JUX19fLnB1c2goW21vZHVsZS5pZCwgXCJAaW1wb3J0IHVybChodHRwczovL2ZvbnRzLmdvb2dsZWFwaXMuY29tL2NzczI/ZmFtaWx5PUludGVyOndnaHRANDAwOzUwMDs2MDA7NzAwJmRpc3BsYXk9c3dhcCk7XCJdKTtcbi8vIE1vZHVsZVxuX19fQ1NTX0xPQURFUl9FWFBPUlRfX18ucHVzaChbbW9kdWxlLmlkLCBgKixcbio6OmJlZm9yZSxcbio6OmFmdGVye1xuICBtYXJnaW46IDA7XG4gIHBhZGRpbmc6IDA7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGZvbnQtZmFtaWx5OiAnSW50ZXInLCBzYW5zLXNlcmlmO1xufVxuXG5odG1se1xuICBzY3JvbGwtYmVoYXZpb3I6IHNtb290aDtcbn1cblxuYm9keXtcbiAgbWluLWhlaWdodDogMTAwdmg7XG4gIGxpbmUtaGVpZ2h0OiAxLjU7XG4gIGZvbnQtZmFtaWx5OiBBcmlhbCwgc2Fucy1zZXJpZjtcbn1cblxuLyogTGlzdHMgKi9cbnVsLCBvbCwgbGl7XG4gIGxpc3Qtc3R5bGU6IG5vbmU7XG59XG5cbi8qIExpbmtzICovXG5he1xudGV4dC1kZWNvcmF0aW9uOiBub25lO1xuICBjb2xvcjogaW5oZXJpdDtcbn1cblxuLyogSW1hZ2VzICovXG5pbWd7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBtYXgtd2lkdGg6IDEwMCU7XG59XG5cbi8qIEZvcm1zICovXG5idXR0b24sIGlucHV0LFxudGV4dGFyZWEsIHNlbGVjdHtcbiAgZm9udDogaW5oZXJpdDtcbn1cblxuLyogR2xvYmFsIGNvbnRhaW5lcnMgKi9cbi5tYWluLWNvbnRhaW5lcntcbiAgd2lkdGg6IDkwJTtcbiAgbWFyZ2luOiBhdXRvO1xufVxuXG5idXR0b257XG5jdXJzb3I6IHBvaW50ZXI7XG59XG5gLCBcIlwiLHtcInZlcnNpb25cIjozLFwic291cmNlc1wiOltcIndlYnBhY2s6Ly8uL3NyYy9zdHlsZS9zdHlsZS5jc3NcIl0sXCJuYW1lc1wiOltdLFwibWFwcGluZ3NcIjpcIkFBRUE7OztFQUdFLFNBQVM7RUFDVCxVQUFVO0VBQ1Ysc0JBQXNCO0VBQ3RCLGdDQUFnQztBQUNsQzs7QUFFQTtFQUNFLHVCQUF1QjtBQUN6Qjs7QUFFQTtFQUNFLGlCQUFpQjtFQUNqQixnQkFBZ0I7RUFDaEIsOEJBQThCO0FBQ2hDOztBQUVBLFVBQVU7QUFDVjtFQUNFLGdCQUFnQjtBQUNsQjs7QUFFQSxVQUFVO0FBQ1Y7QUFDQSxxQkFBcUI7RUFDbkIsY0FBYztBQUNoQjs7QUFFQSxXQUFXO0FBQ1g7RUFDRSxjQUFjO0VBQ2QsZUFBZTtBQUNqQjs7QUFFQSxVQUFVO0FBQ1Y7O0VBRUUsYUFBYTtBQUNmOztBQUVBLHNCQUFzQjtBQUN0QjtFQUNFLFVBQVU7RUFDVixZQUFZO0FBQ2Q7O0FBRUE7QUFDQSxlQUFlO0FBQ2ZcIixcInNvdXJjZXNDb250ZW50XCI6W1wiQGltcG9ydCB1cmwoJ2h0dHBzOi8vZm9udHMuZ29vZ2xlYXBpcy5jb20vY3NzMj9mYW1pbHk9SW50ZXI6d2dodEA0MDA7NTAwOzYwMDs3MDAmZGlzcGxheT1zd2FwJyk7XFxuXFxuKixcXG4qOjpiZWZvcmUsXFxuKjo6YWZ0ZXJ7XFxuICBtYXJnaW46IDA7XFxuICBwYWRkaW5nOiAwO1xcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcXG4gIGZvbnQtZmFtaWx5OiAnSW50ZXInLCBzYW5zLXNlcmlmO1xcbn1cXG5cXG5odG1se1xcbiAgc2Nyb2xsLWJlaGF2aW9yOiBzbW9vdGg7XFxufVxcblxcbmJvZHl7XFxuICBtaW4taGVpZ2h0OiAxMDB2aDtcXG4gIGxpbmUtaGVpZ2h0OiAxLjU7XFxuICBmb250LWZhbWlseTogQXJpYWwsIHNhbnMtc2VyaWY7XFxufVxcblxcbi8qIExpc3RzICovXFxudWwsIG9sLCBsaXtcXG4gIGxpc3Qtc3R5bGU6IG5vbmU7XFxufVxcblxcbi8qIExpbmtzICovXFxuYXtcXG50ZXh0LWRlY29yYXRpb246IG5vbmU7XFxuICBjb2xvcjogaW5oZXJpdDtcXG59XFxuXFxuLyogSW1hZ2VzICovXFxuaW1ne1xcbiAgZGlzcGxheTogYmxvY2s7XFxuICBtYXgtd2lkdGg6IDEwMCU7XFxufVxcblxcbi8qIEZvcm1zICovXFxuYnV0dG9uLCBpbnB1dCxcXG50ZXh0YXJlYSwgc2VsZWN0e1xcbiAgZm9udDogaW5oZXJpdDtcXG59XFxuXFxuLyogR2xvYmFsIGNvbnRhaW5lcnMgKi9cXG4ubWFpbi1jb250YWluZXJ7XFxuICB3aWR0aDogOTAlO1xcbiAgbWFyZ2luOiBhdXRvO1xcbn1cXG5cXG5idXR0b257XFxuY3Vyc29yOiBwb2ludGVyO1xcbn1cXG5cIl0sXCJzb3VyY2VSb290XCI6XCJcIn1dKTtcbi8vIEV4cG9ydHNcbmV4cG9ydCBkZWZhdWx0IF9fX0NTU19MT0FERVJfRVhQT1JUX19fO1xuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9
//# sourceURL=webpack-internal:///106

}`)},314(module){eval(`{

/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};//# sourceURL=[module]
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiMzE0LmpzIiwibWFwcGluZ3MiOiJBQUFhOztBQUViO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxxREFBcUQ7QUFDckQ7QUFDQTtBQUNBLGdEQUFnRDtBQUNoRDtBQUNBO0FBQ0EscUZBQXFGO0FBQ3JGO0FBQ0E7QUFDQTtBQUNBLHFCQUFxQjtBQUNyQjtBQUNBO0FBQ0EscUJBQXFCO0FBQ3JCO0FBQ0E7QUFDQSxxQkFBcUI7QUFDckI7QUFDQTtBQUNBLEtBQUs7QUFDTDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHNCQUFzQixpQkFBaUI7QUFDdkM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EscUJBQXFCLHFCQUFxQjtBQUMxQztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFVBQVU7QUFDVixzRkFBc0YscUJBQXFCO0FBQzNHO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFVBQVU7QUFDVixpREFBaUQscUJBQXFCO0FBQ3RFO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFVBQVU7QUFDVixzREFBc0QscUJBQXFCO0FBQzNFO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvYXBpLmpzPzI0ZmIiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qXG4gIE1JVCBMaWNlbnNlIGh0dHA6Ly93d3cub3BlbnNvdXJjZS5vcmcvbGljZW5zZXMvbWl0LWxpY2Vuc2UucGhwXG4gIEF1dGhvciBUb2JpYXMgS29wcGVycyBAc29rcmFcbiovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChjc3NXaXRoTWFwcGluZ1RvU3RyaW5nKSB7XG4gIHZhciBsaXN0ID0gW107XG5cbiAgLy8gcmV0dXJuIHRoZSBsaXN0IG9mIG1vZHVsZXMgYXMgY3NzIHN0cmluZ1xuICBsaXN0LnRvU3RyaW5nID0gZnVuY3Rpb24gdG9TdHJpbmcoKSB7XG4gICAgcmV0dXJuIHRoaXMubWFwKGZ1bmN0aW9uIChpdGVtKSB7XG4gICAgICB2YXIgY29udGVudCA9IFwiXCI7XG4gICAgICB2YXIgbmVlZExheWVyID0gdHlwZW9mIGl0ZW1bNV0gIT09IFwidW5kZWZpbmVkXCI7XG4gICAgICBpZiAoaXRlbVs0XSkge1xuICAgICAgICBjb250ZW50ICs9IFwiQHN1cHBvcnRzIChcIi5jb25jYXQoaXRlbVs0XSwgXCIpIHtcIik7XG4gICAgICB9XG4gICAgICBpZiAoaXRlbVsyXSkge1xuICAgICAgICBjb250ZW50ICs9IFwiQG1lZGlhIFwiLmNvbmNhdChpdGVtWzJdLCBcIiB7XCIpO1xuICAgICAgfVxuICAgICAgaWYgKG5lZWRMYXllcikge1xuICAgICAgICBjb250ZW50ICs9IFwiQGxheWVyXCIuY29uY2F0KGl0ZW1bNV0ubGVuZ3RoID4gMCA/IFwiIFwiLmNvbmNhdChpdGVtWzVdKSA6IFwiXCIsIFwiIHtcIik7XG4gICAgICB9XG4gICAgICBjb250ZW50ICs9IGNzc1dpdGhNYXBwaW5nVG9TdHJpbmcoaXRlbSk7XG4gICAgICBpZiAobmVlZExheWVyKSB7XG4gICAgICAgIGNvbnRlbnQgKz0gXCJ9XCI7XG4gICAgICB9XG4gICAgICBpZiAoaXRlbVsyXSkge1xuICAgICAgICBjb250ZW50ICs9IFwifVwiO1xuICAgICAgfVxuICAgICAgaWYgKGl0ZW1bNF0pIHtcbiAgICAgICAgY29udGVudCArPSBcIn1cIjtcbiAgICAgIH1cbiAgICAgIHJldHVybiBjb250ZW50O1xuICAgIH0pLmpvaW4oXCJcIik7XG4gIH07XG5cbiAgLy8gaW1wb3J0IGEgbGlzdCBvZiBtb2R1bGVzIGludG8gdGhlIGxpc3RcbiAgbGlzdC5pID0gZnVuY3Rpb24gaShtb2R1bGVzLCBtZWRpYSwgZGVkdXBlLCBzdXBwb3J0cywgbGF5ZXIpIHtcbiAgICBpZiAodHlwZW9mIG1vZHVsZXMgPT09IFwic3RyaW5nXCIpIHtcbiAgICAgIG1vZHVsZXMgPSBbW251bGwsIG1vZHVsZXMsIHVuZGVmaW5lZF1dO1xuICAgIH1cbiAgICB2YXIgYWxyZWFkeUltcG9ydGVkTW9kdWxlcyA9IHt9O1xuICAgIGlmIChkZWR1cGUpIHtcbiAgICAgIGZvciAodmFyIGsgPSAwOyBrIDwgdGhpcy5sZW5ndGg7IGsrKykge1xuICAgICAgICB2YXIgaWQgPSB0aGlzW2tdWzBdO1xuICAgICAgICBpZiAoaWQgIT0gbnVsbCkge1xuICAgICAgICAgIGFscmVhZHlJbXBvcnRlZE1vZHVsZXNbaWRdID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBmb3IgKHZhciBfayA9IDA7IF9rIDwgbW9kdWxlcy5sZW5ndGg7IF9rKyspIHtcbiAgICAgIHZhciBpdGVtID0gW10uY29uY2F0KG1vZHVsZXNbX2tdKTtcbiAgICAgIGlmIChkZWR1cGUgJiYgYWxyZWFkeUltcG9ydGVkTW9kdWxlc1tpdGVtWzBdXSkge1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGlmICh0eXBlb2YgbGF5ZXIgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBpdGVtWzVdID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgICAgaXRlbVs1XSA9IGxheWVyO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0ZW1bMV0gPSBcIkBsYXllclwiLmNvbmNhdChpdGVtWzVdLmxlbmd0aCA+IDAgPyBcIiBcIi5jb25jYXQoaXRlbVs1XSkgOiBcIlwiLCBcIiB7XCIpLmNvbmNhdChpdGVtWzFdLCBcIn1cIik7XG4gICAgICAgICAgaXRlbVs1XSA9IGxheWVyO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAobWVkaWEpIHtcbiAgICAgICAgaWYgKCFpdGVtWzJdKSB7XG4gICAgICAgICAgaXRlbVsyXSA9IG1lZGlhO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0ZW1bMV0gPSBcIkBtZWRpYSBcIi5jb25jYXQoaXRlbVsyXSwgXCIge1wiKS5jb25jYXQoaXRlbVsxXSwgXCJ9XCIpO1xuICAgICAgICAgIGl0ZW1bMl0gPSBtZWRpYTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKHN1cHBvcnRzKSB7XG4gICAgICAgIGlmICghaXRlbVs0XSkge1xuICAgICAgICAgIGl0ZW1bNF0gPSBcIlwiLmNvbmNhdChzdXBwb3J0cyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaXRlbVsxXSA9IFwiQHN1cHBvcnRzIChcIi5jb25jYXQoaXRlbVs0XSwgXCIpIHtcIikuY29uY2F0KGl0ZW1bMV0sIFwifVwiKTtcbiAgICAgICAgICBpdGVtWzRdID0gc3VwcG9ydHM7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGxpc3QucHVzaChpdGVtKTtcbiAgICB9XG4gIH07XG4gIHJldHVybiBsaXN0O1xufTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=
//# sourceURL=webpack-internal:///314

}`)},354(module){eval(`{

module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\\n");
  }
  return [content].join("\\n");
};//# sourceURL=[module]
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiMzU0LmpzIiwibWFwcGluZ3MiOiJBQUFhOztBQUViO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSx1REFBdUQsY0FBYztBQUNyRTtBQUNBO0FBQ0E7QUFDQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL3NvdXJjZU1hcHMuanM/YWYxMiJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzdHJpY3RcIjtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXRlbSkge1xuICB2YXIgY29udGVudCA9IGl0ZW1bMV07XG4gIHZhciBjc3NNYXBwaW5nID0gaXRlbVszXTtcbiAgaWYgKCFjc3NNYXBwaW5nKSB7XG4gICAgcmV0dXJuIGNvbnRlbnQ7XG4gIH1cbiAgaWYgKHR5cGVvZiBidG9hID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICB2YXIgYmFzZTY0ID0gYnRvYSh1bmVzY2FwZShlbmNvZGVVUklDb21wb25lbnQoSlNPTi5zdHJpbmdpZnkoY3NzTWFwcGluZykpKSk7XG4gICAgdmFyIGRhdGEgPSBcInNvdXJjZU1hcHBpbmdVUkw9ZGF0YTphcHBsaWNhdGlvbi9qc29uO2NoYXJzZXQ9dXRmLTg7YmFzZTY0LFwiLmNvbmNhdChiYXNlNjQpO1xuICAgIHZhciBzb3VyY2VNYXBwaW5nID0gXCIvKiMgXCIuY29uY2F0KGRhdGEsIFwiICovXCIpO1xuICAgIHJldHVybiBbY29udGVudF0uY29uY2F0KFtzb3VyY2VNYXBwaW5nXSkuam9pbihcIlxcblwiKTtcbiAgfVxuICByZXR1cm4gW2NvbnRlbnRdLmpvaW4oXCJcXG5cIik7XG59OyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==
//# sourceURL=webpack-internal:///354

}`)},969(__unused_webpack___webpack_module__,__unused_webpack___webpack_exports__,__webpack_require__){eval(`{
// MODULE: ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js
var injectStylesIntoStyleTag_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {


var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};
});

// MODULE: ./node_modules/style-loader/dist/runtime/insertBySelector.js
var insertBySelector_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {


var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;
});

// MODULE: ./node_modules/style-loader/dist/runtime/insertStyleElement.js
var insertStyleElement_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {


/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;
});

// MODULE: ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js
var setAttributesWithoutAttributes_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {


/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;
});

// MODULE: ./node_modules/style-loader/dist/runtime/styleDomAPI.js
var styleDomAPI_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {


/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;
});

// MODULE: ./node_modules/style-loader/dist/runtime/styleTagTransform.js
var styleTagTransform_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {


/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;
});

;// ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js
injectStylesIntoStyleTag_namespaceFn();

function injectStylesIntoStyleTag_default() { return injectStylesIntoStyleTag_default.c || (injectStylesIntoStyleTag_default.c = __webpack_require__.n(injectStylesIntoStyleTag_namespaceFn())); }
;// ./node_modules/style-loader/dist/runtime/styleDomAPI.js
styleDomAPI_namespaceFn();

function styleDomAPI_default() { return styleDomAPI_default.c || (styleDomAPI_default.c = __webpack_require__.n(styleDomAPI_namespaceFn())); }
;// ./node_modules/style-loader/dist/runtime/insertBySelector.js
insertBySelector_namespaceFn();

function insertBySelector_default() { return insertBySelector_default.c || (insertBySelector_default.c = __webpack_require__.n(insertBySelector_namespaceFn())); }
;// ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js
setAttributesWithoutAttributes_namespaceFn();

function setAttributesWithoutAttributes_default() { return setAttributesWithoutAttributes_default.c || (setAttributesWithoutAttributes_default.c = __webpack_require__.n(setAttributesWithoutAttributes_namespaceFn())); }
;// ./node_modules/style-loader/dist/runtime/insertStyleElement.js
insertStyleElement_namespaceFn();

function insertStyleElement_default() { return insertStyleElement_default.c || (insertStyleElement_default.c = __webpack_require__.n(insertStyleElement_namespaceFn())); }
;// ./node_modules/style-loader/dist/runtime/styleTagTransform.js
styleTagTransform_namespaceFn();

function styleTagTransform_default() { return styleTagTransform_default.c || (styleTagTransform_default.c = __webpack_require__.n(styleTagTransform_namespaceFn())); }
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./src/style/main.css
var main = __webpack_require__(142);
;// ./src/style/main.css

      
      
      
      
      
      
      
      
      

var main_options = {};

main_options.styleTagTransform = (styleTagTransform_default()());
main_options.setAttributes = (setAttributesWithoutAttributes_default()());
main_options.insert = (insertBySelector_default()().bind)(null, "head");
main_options.domAPI = (styleDomAPI_default()());
main_options.insertStyleElement = (insertStyleElement_default()());

var main_update = injectStylesIntoStyleTag_default()()(main/* default */.A, main_options);




       /* harmony default export */ const style_main = (main/* default */.A && main/* default */.A.locals ? main/* default */.A.locals : undefined);

;// ./src/components/local-storage.js
const STORAGE_KEY = 'todo-list-data';

function loadData(){
    const data = localStorage.getItem(STORAGE_KEY);

    return data ? JSON.parse(data) : {
        projects: [],
        tasks: {
            inbox: []
        }
    };
}

function saveData(data){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function addProject(project){
    const data = loadData();

    data.projects.push(project);

    saveData(data);
}

function addTask(listId, task){
    const data = loadData();

    if (!data.tasks[listId]) {
        data.tasks[listId] = [];
    }

    data.tasks[listId].push(task);

    saveData(data);
}

function getTasks(listId){
    const data = loadData();

    return data.tasks[listId] || [];
}

;// ./src/components/dom.js


function dom() {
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

;// ./src/components/tasks-modal.js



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
    dueDate.textContent = task.date ? \`Due: \${task.date}\` : '';

    const priority = document.createElement('span');
    priority.textContent = task.priority.toUpperCase();

    const colors = {
        low: '#00b82bda',
        medium: '#ffa908c6',
        high: '#d30012cb'
    };

    priority.style.backgroundColor = colors[task.priority];
    priority.classList.add('task-priority');

    // Delete button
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


function createTaskForm(btnAddTaskInbox, taskList, taskSection, listId = 'inbox'){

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
          dueDate.textContent = taskDate ? \`Due: \${taskDate}\` : '';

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
;// ./src/components/navigation.js


function navigation(mainAsideNav, taskSection){
  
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
        
        taskSection.append(heading, btnAddTaskInbox, taskList);
        
        createTaskForm(btnAddTaskInbox, taskList, taskSection);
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

        case 'Project': {
        const projectId = button.dataset.projectId;
        const projectTitle = button.textContent;

        heading.classList.add('title-section');
        heading.textContent = projectTitle;

        const btnAddTask = document.createElement('button');
        btnAddTask.type = 'button';
        btnAddTask.classList.add('btn-add-task');
        btnAddTask.textContent = 'ADD TASK';

        const taskList = document.createElement('div');
        taskList.classList.add('task-list');

        taskSection.append(heading, btnAddTask, taskList);
        
        createTaskForm(btnAddTask, taskList, taskSection, projectId);
        break;
      }
    }
  });

  const inboxButton = mainAsideNav.querySelector('[data-page="Inbox"]');
  inboxButton.click();

}
;// ./src/index.js
//      CSS



//      HTML
//import namefileHTML from './pages/navbar.html';

//      JS
//import { createNavBar } from './components/navbar.js';



const { mainAsideNav, taskSection } = dom();

navigation(mainAsideNav, taskSection);//# sourceURL=[module]
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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Q0EsQ0FBQzs7QUFFRDtBQUNBOztBQUVBLFFBQVEsT0FBTztBQUNmO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTOztBQUVUOztBQUVBO0FBQ0E7O0FBRUEsU0FBUztBQUNULEtBQUs7QUFDTCxDOztBQ3JRa0Q7O0FBRTNDO0FBQ1A7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxRQUFRLGNBQWM7QUFDdEI7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBLFFBQVEsY0FBYztBQUN0QjtBQUNBO0FBQ0E7QUFDQSxHQUFHOztBQUVIO0FBQ0E7O0FBRUEsQzs7QUN0RUE7QUFDMEI7OztBQUcxQjtBQUNBOztBQUVBO0FBQ0EsV0FBVyxlQUFlO0FBQ2dCO0FBQ2M7O0FBRXhELFFBQVEsNEJBQTRCLEVBQUUsR0FBRzs7QUFFekMsVUFBVSIsInNvdXJjZXMiOlsid2VicGFjazovL3RvZG8tbGlzdC8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luamVjdFN0eWxlc0ludG9TdHlsZVRhZy5qcz8yZGJhIiwid2VicGFjazovL3RvZG8tbGlzdC8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luc2VydEJ5U2VsZWN0b3IuanM/YjIxNCIsIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRTdHlsZUVsZW1lbnQuanM/ZGU2YyIsIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXMuanM/ZGRjZSIsIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZURvbUFQSS5qcz9lNDc5Iiwid2VicGFjazovL3RvZG8tbGlzdC8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3N0eWxlVGFnVHJhbnNmb3JtLmpzPzFkZGUiLCJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL3N0eWxlL21haW4uY3NzPzgzMzEiLCJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL2NvbXBvbmVudHMvbG9jYWwtc3RvcmFnZS5qcz9mYzM1Iiwid2VicGFjazovL3RvZG8tbGlzdC8uL3NyYy9jb21wb25lbnRzL2RvbS5qcz8zZTA4Iiwid2VicGFjazovL3RvZG8tbGlzdC8uL3NyYy9jb21wb25lbnRzL3Rhc2tzLW1vZGFsLmpzPzQ1ODAiLCJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL2NvbXBvbmVudHMvbmF2aWdhdGlvbi5qcz85ZDQ5Iiwid2VicGFjazovL3RvZG8tbGlzdC8uL3NyYy9pbmRleC5qcz82ZWU3Il0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHN0cmljdFwiO1xuXG52YXIgc3R5bGVzSW5ET00gPSBbXTtcbmZ1bmN0aW9uIGdldEluZGV4QnlJZGVudGlmaWVyKGlkZW50aWZpZXIpIHtcbiAgdmFyIHJlc3VsdCA9IC0xO1xuICBmb3IgKHZhciBpID0gMDsgaSA8IHN0eWxlc0luRE9NLmxlbmd0aDsgaSsrKSB7XG4gICAgaWYgKHN0eWxlc0luRE9NW2ldLmlkZW50aWZpZXIgPT09IGlkZW50aWZpZXIpIHtcbiAgICAgIHJlc3VsdCA9IGk7XG4gICAgICBicmVhaztcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlc3VsdDtcbn1cbmZ1bmN0aW9uIG1vZHVsZXNUb0RvbShsaXN0LCBvcHRpb25zKSB7XG4gIHZhciBpZENvdW50TWFwID0ge307XG4gIHZhciBpZGVudGlmaWVycyA9IFtdO1xuICBmb3IgKHZhciBpID0gMDsgaSA8IGxpc3QubGVuZ3RoOyBpKyspIHtcbiAgICB2YXIgaXRlbSA9IGxpc3RbaV07XG4gICAgdmFyIGlkID0gb3B0aW9ucy5iYXNlID8gaXRlbVswXSArIG9wdGlvbnMuYmFzZSA6IGl0ZW1bMF07XG4gICAgdmFyIGNvdW50ID0gaWRDb3VudE1hcFtpZF0gfHwgMDtcbiAgICB2YXIgaWRlbnRpZmllciA9IFwiXCIuY29uY2F0KGlkLCBcIiBcIikuY29uY2F0KGNvdW50KTtcbiAgICBpZENvdW50TWFwW2lkXSA9IGNvdW50ICsgMTtcbiAgICB2YXIgaW5kZXhCeUlkZW50aWZpZXIgPSBnZXRJbmRleEJ5SWRlbnRpZmllcihpZGVudGlmaWVyKTtcbiAgICB2YXIgb2JqID0ge1xuICAgICAgY3NzOiBpdGVtWzFdLFxuICAgICAgbWVkaWE6IGl0ZW1bMl0sXG4gICAgICBzb3VyY2VNYXA6IGl0ZW1bM10sXG4gICAgICBzdXBwb3J0czogaXRlbVs0XSxcbiAgICAgIGxheWVyOiBpdGVtWzVdXG4gICAgfTtcbiAgICBpZiAoaW5kZXhCeUlkZW50aWZpZXIgIT09IC0xKSB7XG4gICAgICBzdHlsZXNJbkRPTVtpbmRleEJ5SWRlbnRpZmllcl0ucmVmZXJlbmNlcysrO1xuICAgICAgc3R5bGVzSW5ET01baW5kZXhCeUlkZW50aWZpZXJdLnVwZGF0ZXIob2JqKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdmFyIHVwZGF0ZXIgPSBhZGRFbGVtZW50U3R5bGUob2JqLCBvcHRpb25zKTtcbiAgICAgIG9wdGlvbnMuYnlJbmRleCA9IGk7XG4gICAgICBzdHlsZXNJbkRPTS5zcGxpY2UoaSwgMCwge1xuICAgICAgICBpZGVudGlmaWVyOiBpZGVudGlmaWVyLFxuICAgICAgICB1cGRhdGVyOiB1cGRhdGVyLFxuICAgICAgICByZWZlcmVuY2VzOiAxXG4gICAgICB9KTtcbiAgICB9XG4gICAgaWRlbnRpZmllcnMucHVzaChpZGVudGlmaWVyKTtcbiAgfVxuICByZXR1cm4gaWRlbnRpZmllcnM7XG59XG5mdW5jdGlvbiBhZGRFbGVtZW50U3R5bGUob2JqLCBvcHRpb25zKSB7XG4gIHZhciBhcGkgPSBvcHRpb25zLmRvbUFQSShvcHRpb25zKTtcbiAgYXBpLnVwZGF0ZShvYmopO1xuICB2YXIgdXBkYXRlciA9IGZ1bmN0aW9uIHVwZGF0ZXIobmV3T2JqKSB7XG4gICAgaWYgKG5ld09iaikge1xuICAgICAgaWYgKG5ld09iai5jc3MgPT09IG9iai5jc3MgJiYgbmV3T2JqLm1lZGlhID09PSBvYmoubWVkaWEgJiYgbmV3T2JqLnNvdXJjZU1hcCA9PT0gb2JqLnNvdXJjZU1hcCAmJiBuZXdPYmouc3VwcG9ydHMgPT09IG9iai5zdXBwb3J0cyAmJiBuZXdPYmoubGF5ZXIgPT09IG9iai5sYXllcikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBhcGkudXBkYXRlKG9iaiA9IG5ld09iaik7XG4gICAgfSBlbHNlIHtcbiAgICAgIGFwaS5yZW1vdmUoKTtcbiAgICB9XG4gIH07XG4gIHJldHVybiB1cGRhdGVyO1xufVxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAobGlzdCwgb3B0aW9ucykge1xuICBvcHRpb25zID0gb3B0aW9ucyB8fCB7fTtcbiAgbGlzdCA9IGxpc3QgfHwgW107XG4gIHZhciBsYXN0SWRlbnRpZmllcnMgPSBtb2R1bGVzVG9Eb20obGlzdCwgb3B0aW9ucyk7XG4gIHJldHVybiBmdW5jdGlvbiB1cGRhdGUobmV3TGlzdCkge1xuICAgIG5ld0xpc3QgPSBuZXdMaXN0IHx8IFtdO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgbGFzdElkZW50aWZpZXJzLmxlbmd0aDsgaSsrKSB7XG4gICAgICB2YXIgaWRlbnRpZmllciA9IGxhc3RJZGVudGlmaWVyc1tpXTtcbiAgICAgIHZhciBpbmRleCA9IGdldEluZGV4QnlJZGVudGlmaWVyKGlkZW50aWZpZXIpO1xuICAgICAgc3R5bGVzSW5ET01baW5kZXhdLnJlZmVyZW5jZXMtLTtcbiAgICB9XG4gICAgdmFyIG5ld0xhc3RJZGVudGlmaWVycyA9IG1vZHVsZXNUb0RvbShuZXdMaXN0LCBvcHRpb25zKTtcbiAgICBmb3IgKHZhciBfaSA9IDA7IF9pIDwgbGFzdElkZW50aWZpZXJzLmxlbmd0aDsgX2krKykge1xuICAgICAgdmFyIF9pZGVudGlmaWVyID0gbGFzdElkZW50aWZpZXJzW19pXTtcbiAgICAgIHZhciBfaW5kZXggPSBnZXRJbmRleEJ5SWRlbnRpZmllcihfaWRlbnRpZmllcik7XG4gICAgICBpZiAoc3R5bGVzSW5ET01bX2luZGV4XS5yZWZlcmVuY2VzID09PSAwKSB7XG4gICAgICAgIHN0eWxlc0luRE9NW19pbmRleF0udXBkYXRlcigpO1xuICAgICAgICBzdHlsZXNJbkRPTS5zcGxpY2UoX2luZGV4LCAxKTtcbiAgICAgIH1cbiAgICB9XG4gICAgbGFzdElkZW50aWZpZXJzID0gbmV3TGFzdElkZW50aWZpZXJzO1xuICB9O1xufTsiLCJcInVzZSBzdHJpY3RcIjtcblxudmFyIG1lbW8gPSB7fTtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBnZXRUYXJnZXQodGFyZ2V0KSB7XG4gIGlmICh0eXBlb2YgbWVtb1t0YXJnZXRdID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgdmFyIHN0eWxlVGFyZ2V0ID0gZG9jdW1lbnQucXVlcnlTZWxlY3Rvcih0YXJnZXQpO1xuXG4gICAgLy8gU3BlY2lhbCBjYXNlIHRvIHJldHVybiBoZWFkIG9mIGlmcmFtZSBpbnN0ZWFkIG9mIGlmcmFtZSBpdHNlbGZcbiAgICBpZiAod2luZG93LkhUTUxJRnJhbWVFbGVtZW50ICYmIHN0eWxlVGFyZ2V0IGluc3RhbmNlb2Ygd2luZG93LkhUTUxJRnJhbWVFbGVtZW50KSB7XG4gICAgICB0cnkge1xuICAgICAgICAvLyBUaGlzIHdpbGwgdGhyb3cgYW4gZXhjZXB0aW9uIGlmIGFjY2VzcyB0byBpZnJhbWUgaXMgYmxvY2tlZFxuICAgICAgICAvLyBkdWUgdG8gY3Jvc3Mtb3JpZ2luIHJlc3RyaWN0aW9uc1xuICAgICAgICBzdHlsZVRhcmdldCA9IHN0eWxlVGFyZ2V0LmNvbnRlbnREb2N1bWVudC5oZWFkO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAvLyBpc3RhbmJ1bCBpZ25vcmUgbmV4dFxuICAgICAgICBzdHlsZVRhcmdldCA9IG51bGw7XG4gICAgICB9XG4gICAgfVxuICAgIG1lbW9bdGFyZ2V0XSA9IHN0eWxlVGFyZ2V0O1xuICB9XG4gIHJldHVybiBtZW1vW3RhcmdldF07XG59XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gaW5zZXJ0QnlTZWxlY3RvcihpbnNlcnQsIHN0eWxlKSB7XG4gIHZhciB0YXJnZXQgPSBnZXRUYXJnZXQoaW5zZXJ0KTtcbiAgaWYgKCF0YXJnZXQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJDb3VsZG4ndCBmaW5kIGEgc3R5bGUgdGFyZ2V0LiBUaGlzIHByb2JhYmx5IG1lYW5zIHRoYXQgdGhlIHZhbHVlIGZvciB0aGUgJ2luc2VydCcgcGFyYW1ldGVyIGlzIGludmFsaWQuXCIpO1xuICB9XG4gIHRhcmdldC5hcHBlbmRDaGlsZChzdHlsZSk7XG59XG5tb2R1bGUuZXhwb3J0cyA9IGluc2VydEJ5U2VsZWN0b3I7IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gaW5zZXJ0U3R5bGVFbGVtZW50KG9wdGlvbnMpIHtcbiAgdmFyIGVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3R5bGVcIik7XG4gIG9wdGlvbnMuc2V0QXR0cmlidXRlcyhlbGVtZW50LCBvcHRpb25zLmF0dHJpYnV0ZXMpO1xuICBvcHRpb25zLmluc2VydChlbGVtZW50LCBvcHRpb25zLm9wdGlvbnMpO1xuICByZXR1cm4gZWxlbWVudDtcbn1cbm1vZHVsZS5leHBvcnRzID0gaW5zZXJ0U3R5bGVFbGVtZW50OyIsIlwidXNlIHN0cmljdFwiO1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIHNldEF0dHJpYnV0ZXNXaXRob3V0QXR0cmlidXRlcyhzdHlsZUVsZW1lbnQpIHtcbiAgdmFyIG5vbmNlID0gdHlwZW9mIF9fd2VicGFja19ub25jZV9fICE9PSBcInVuZGVmaW5lZFwiID8gX193ZWJwYWNrX25vbmNlX18gOiBudWxsO1xuICBpZiAobm9uY2UpIHtcbiAgICBzdHlsZUVsZW1lbnQuc2V0QXR0cmlidXRlKFwibm9uY2VcIiwgbm9uY2UpO1xuICB9XG59XG5tb2R1bGUuZXhwb3J0cyA9IHNldEF0dHJpYnV0ZXNXaXRob3V0QXR0cmlidXRlczsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBhcHBseShzdHlsZUVsZW1lbnQsIG9wdGlvbnMsIG9iaikge1xuICB2YXIgY3NzID0gXCJcIjtcbiAgaWYgKG9iai5zdXBwb3J0cykge1xuICAgIGNzcyArPSBcIkBzdXBwb3J0cyAoXCIuY29uY2F0KG9iai5zdXBwb3J0cywgXCIpIHtcIik7XG4gIH1cbiAgaWYgKG9iai5tZWRpYSkge1xuICAgIGNzcyArPSBcIkBtZWRpYSBcIi5jb25jYXQob2JqLm1lZGlhLCBcIiB7XCIpO1xuICB9XG4gIHZhciBuZWVkTGF5ZXIgPSB0eXBlb2Ygb2JqLmxheWVyICE9PSBcInVuZGVmaW5lZFwiO1xuICBpZiAobmVlZExheWVyKSB7XG4gICAgY3NzICs9IFwiQGxheWVyXCIuY29uY2F0KG9iai5sYXllci5sZW5ndGggPiAwID8gXCIgXCIuY29uY2F0KG9iai5sYXllcikgOiBcIlwiLCBcIiB7XCIpO1xuICB9XG4gIGNzcyArPSBvYmouY3NzO1xuICBpZiAobmVlZExheWVyKSB7XG4gICAgY3NzICs9IFwifVwiO1xuICB9XG4gIGlmIChvYmoubWVkaWEpIHtcbiAgICBjc3MgKz0gXCJ9XCI7XG4gIH1cbiAgaWYgKG9iai5zdXBwb3J0cykge1xuICAgIGNzcyArPSBcIn1cIjtcbiAgfVxuICB2YXIgc291cmNlTWFwID0gb2JqLnNvdXJjZU1hcDtcbiAgaWYgKHNvdXJjZU1hcCAmJiB0eXBlb2YgYnRvYSAhPT0gXCJ1bmRlZmluZWRcIikge1xuICAgIGNzcyArPSBcIlxcbi8qIyBzb3VyY2VNYXBwaW5nVVJMPWRhdGE6YXBwbGljYXRpb24vanNvbjtiYXNlNjQsXCIuY29uY2F0KGJ0b2EodW5lc2NhcGUoZW5jb2RlVVJJQ29tcG9uZW50KEpTT04uc3RyaW5naWZ5KHNvdXJjZU1hcCkpKSksIFwiICovXCIpO1xuICB9XG5cbiAgLy8gRm9yIG9sZCBJRVxuICAvKiBpc3RhbmJ1bCBpZ25vcmUgaWYgICovXG4gIG9wdGlvbnMuc3R5bGVUYWdUcmFuc2Zvcm0oY3NzLCBzdHlsZUVsZW1lbnQsIG9wdGlvbnMub3B0aW9ucyk7XG59XG5mdW5jdGlvbiByZW1vdmVTdHlsZUVsZW1lbnQoc3R5bGVFbGVtZW50KSB7XG4gIC8vIGlzdGFuYnVsIGlnbm9yZSBpZlxuICBpZiAoc3R5bGVFbGVtZW50LnBhcmVudE5vZGUgPT09IG51bGwpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgc3R5bGVFbGVtZW50LnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQoc3R5bGVFbGVtZW50KTtcbn1cblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBkb21BUEkob3B0aW9ucykge1xuICBpZiAodHlwZW9mIGRvY3VtZW50ID09PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHVwZGF0ZTogZnVuY3Rpb24gdXBkYXRlKCkge30sXG4gICAgICByZW1vdmU6IGZ1bmN0aW9uIHJlbW92ZSgpIHt9XG4gICAgfTtcbiAgfVxuICB2YXIgc3R5bGVFbGVtZW50ID0gb3B0aW9ucy5pbnNlcnRTdHlsZUVsZW1lbnQob3B0aW9ucyk7XG4gIHJldHVybiB7XG4gICAgdXBkYXRlOiBmdW5jdGlvbiB1cGRhdGUob2JqKSB7XG4gICAgICBhcHBseShzdHlsZUVsZW1lbnQsIG9wdGlvbnMsIG9iaik7XG4gICAgfSxcbiAgICByZW1vdmU6IGZ1bmN0aW9uIHJlbW92ZSgpIHtcbiAgICAgIHJlbW92ZVN0eWxlRWxlbWVudChzdHlsZUVsZW1lbnQpO1xuICAgIH1cbiAgfTtcbn1cbm1vZHVsZS5leHBvcnRzID0gZG9tQVBJOyIsIlwidXNlIHN0cmljdFwiO1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIHN0eWxlVGFnVHJhbnNmb3JtKGNzcywgc3R5bGVFbGVtZW50KSB7XG4gIGlmIChzdHlsZUVsZW1lbnQuc3R5bGVTaGVldCkge1xuICAgIHN0eWxlRWxlbWVudC5zdHlsZVNoZWV0LmNzc1RleHQgPSBjc3M7XG4gIH0gZWxzZSB7XG4gICAgd2hpbGUgKHN0eWxlRWxlbWVudC5maXJzdENoaWxkKSB7XG4gICAgICBzdHlsZUVsZW1lbnQucmVtb3ZlQ2hpbGQoc3R5bGVFbGVtZW50LmZpcnN0Q2hpbGQpO1xuICAgIH1cbiAgICBzdHlsZUVsZW1lbnQuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlVGV4dE5vZGUoY3NzKSk7XG4gIH1cbn1cbm1vZHVsZS5leHBvcnRzID0gc3R5bGVUYWdUcmFuc2Zvcm07IiwiXG4gICAgICBpbXBvcnQgQVBJIGZyb20gXCIhLi4vLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5qZWN0U3R5bGVzSW50b1N0eWxlVGFnLmpzXCI7XG4gICAgICBpbXBvcnQgZG9tQVBJIGZyb20gXCIhLi4vLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVEb21BUEkuanNcIjtcbiAgICAgIGltcG9ydCBpbnNlcnRGbiBmcm9tIFwiIS4uLy4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luc2VydEJ5U2VsZWN0b3IuanNcIjtcbiAgICAgIGltcG9ydCBzZXRBdHRyaWJ1dGVzIGZyb20gXCIhLi4vLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc2V0QXR0cmlidXRlc1dpdGhvdXRBdHRyaWJ1dGVzLmpzXCI7XG4gICAgICBpbXBvcnQgaW5zZXJ0U3R5bGVFbGVtZW50IGZyb20gXCIhLi4vLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0U3R5bGVFbGVtZW50LmpzXCI7XG4gICAgICBpbXBvcnQgc3R5bGVUYWdUcmFuc2Zvcm1GbiBmcm9tIFwiIS4uLy4uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3N0eWxlVGFnVHJhbnNmb3JtLmpzXCI7XG4gICAgICBpbXBvcnQgY29udGVudCwgKiBhcyBuYW1lZEV4cG9ydCBmcm9tIFwiISEuLi8uLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L2Nqcy5qcyEuL21haW4uY3NzXCI7XG4gICAgICBcbiAgICAgIFxuXG52YXIgb3B0aW9ucyA9IHt9O1xuXG5vcHRpb25zLnN0eWxlVGFnVHJhbnNmb3JtID0gc3R5bGVUYWdUcmFuc2Zvcm1Gbjtcbm9wdGlvbnMuc2V0QXR0cmlidXRlcyA9IHNldEF0dHJpYnV0ZXM7XG5vcHRpb25zLmluc2VydCA9IGluc2VydEZuLmJpbmQobnVsbCwgXCJoZWFkXCIpO1xub3B0aW9ucy5kb21BUEkgPSBkb21BUEk7XG5vcHRpb25zLmluc2VydFN0eWxlRWxlbWVudCA9IGluc2VydFN0eWxlRWxlbWVudDtcblxudmFyIHVwZGF0ZSA9IEFQSShjb250ZW50LCBvcHRpb25zKTtcblxuXG5cbmV4cG9ydCAqIGZyb20gXCIhIS4uLy4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4vbWFpbi5jc3NcIjtcbiAgICAgICBleHBvcnQgZGVmYXVsdCBjb250ZW50ICYmIGNvbnRlbnQubG9jYWxzID8gY29udGVudC5sb2NhbHMgOiB1bmRlZmluZWQ7XG4iLCJjb25zdCBTVE9SQUdFX0tFWSA9ICd0b2RvLWxpc3QtZGF0YSc7XG5cbmV4cG9ydCBmdW5jdGlvbiBsb2FkRGF0YSgpe1xuICAgIGNvbnN0IGRhdGEgPSBsb2NhbFN0b3JhZ2UuZ2V0SXRlbShTVE9SQUdFX0tFWSk7XG5cbiAgICByZXR1cm4gZGF0YSA/IEpTT04ucGFyc2UoZGF0YSkgOiB7XG4gICAgICAgIHByb2plY3RzOiBbXSxcbiAgICAgICAgdGFza3M6IHtcbiAgICAgICAgICAgIGluYm94OiBbXVxuICAgICAgICB9XG4gICAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhdmVEYXRhKGRhdGEpe1xuICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKFNUT1JBR0VfS0VZLCBKU09OLnN0cmluZ2lmeShkYXRhKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGRQcm9qZWN0KHByb2plY3Qpe1xuICAgIGNvbnN0IGRhdGEgPSBsb2FkRGF0YSgpO1xuXG4gICAgZGF0YS5wcm9qZWN0cy5wdXNoKHByb2plY3QpO1xuXG4gICAgc2F2ZURhdGEoZGF0YSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGRUYXNrKGxpc3RJZCwgdGFzayl7XG4gICAgY29uc3QgZGF0YSA9IGxvYWREYXRhKCk7XG5cbiAgICBpZiAoIWRhdGEudGFza3NbbGlzdElkXSkge1xuICAgICAgICBkYXRhLnRhc2tzW2xpc3RJZF0gPSBbXTtcbiAgICB9XG5cbiAgICBkYXRhLnRhc2tzW2xpc3RJZF0ucHVzaCh0YXNrKTtcblxuICAgIHNhdmVEYXRhKGRhdGEpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0VGFza3MobGlzdElkKXtcbiAgICBjb25zdCBkYXRhID0gbG9hZERhdGEoKTtcblxuICAgIHJldHVybiBkYXRhLnRhc2tzW2xpc3RJZF0gfHwgW107XG59XG4iLCJpbXBvcnQgeyBsb2FkRGF0YSwgYWRkUHJvamVjdCB9IGZyb20gJy4vbG9jYWwtc3RvcmFnZS5qcyc7XG5cbmV4cG9ydCBmdW5jdGlvbiBkb20oKSB7XG4gIGNvbnN0IG1haW5Db250ZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21haW4tY29udGVudCcpO1xuXG4gIGNvbnN0IG1haW5IZWFkZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdoZWFkZXInKTtcbiAgY29uc3QgaGVhZGVyVGl0bGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdoMScpO1xuXG4gIGNvbnN0IG1haW5Bc2lkZU5hdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2FzaWRlJyk7XG4gIGNvbnN0IHRpdGxlUHJvamVjdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2gxJyk7XG4gIGNvbnN0IGJ0bkFkZFByb2plY3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcblxuICBjb25zdCBwcm9qZWN0TGlzdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuXG4gIGNvbnN0IGJ1dHRvbnNOYXYgPSBbXG4gICAgeyBuYW1lOiAnSW5ib3gnIH0sXG4gICAgeyBuYW1lOiAnVG9kYXknIH0sXG4gICAgeyBuYW1lOiAnVGhpcyBXZWVrJyB9XG4gIF07XG5cbiAgY29uc3QgbWFpbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ21haW4nKTtcbiAgY29uc3QgdGFza1NlY3Rpb24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzZWN0aW9uJyk7XG5cbiAgbWFpbkhlYWRlci5jbGFzc0xpc3QuYWRkKCdtYWluLWhlYWRlcicpO1xuICBtYWluSGVhZGVyLmFwcGVuZChoZWFkZXJUaXRsZSk7XG5cbiAgaGVhZGVyVGl0bGUuY2xhc3NMaXN0LmFkZCgnaGVhZGVyLXRpdGxlJyk7XG4gIGhlYWRlclRpdGxlLnRleHRDb250ZW50ID0gJ1RvZG8gTGlzdCBmb3IgZXZlcnkgdGFzayc7XG5cbiAgbWFpbkFzaWRlTmF2LmNsYXNzTGlzdC5hZGQoJ21haW4tYXNpZGUtbmF2Jyk7XG5cbiAgYnV0dG9uc05hdi5mb3JFYWNoKGl0ZW0gPT4ge1xuICAgIGNvbnN0IGJ1dHRvbk5hdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuXG4gICAgYnV0dG9uTmF2LnR5cGUgPSAnYnV0dG9uJztcbiAgICBidXR0b25OYXYuY2xhc3NMaXN0LmFkZCgnYnV0dG9uLW5hdicpO1xuICAgIGJ1dHRvbk5hdi50ZXh0Q29udGVudCA9IGl0ZW0ubmFtZTtcbiAgICBidXR0b25OYXYuZGF0YXNldC5wYWdlID0gaXRlbS5uYW1lO1xuXG4gICAgbWFpbkFzaWRlTmF2LmFwcGVuZChidXR0b25OYXYpO1xuICB9KTtcblxuICB0aXRsZVByb2plY3QudGV4dENvbnRlbnQgPSAnUHJvamVjdCBMaXN0JztcblxuICBwcm9qZWN0TGlzdC5jbGFzc0xpc3QuYWRkKCdwcm9qZWN0LWxpc3QnKTtcblxuICBjb25zdCBzYXZlZERhdGEgPSBsb2FkRGF0YSgpO1xuXG4gIHNhdmVkRGF0YS5wcm9qZWN0cy5mb3JFYWNoKHByb2plY3QgPT4ge1xuXG4gICAgY29uc3QgcHJvamVjdEJ1dHRvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuXG4gICAgcHJvamVjdEJ1dHRvbi50eXBlID0gJ2J1dHRvbic7XG4gICAgcHJvamVjdEJ1dHRvbi5jbGFzc0xpc3QuYWRkKCdidXR0b24tbmF2JywgJ3Byb2plY3QtYnV0dG9uJyk7XG5cbiAgICBwcm9qZWN0QnV0dG9uLnRleHRDb250ZW50ID0gcHJvamVjdC50aXRsZTtcbiAgICBwcm9qZWN0QnV0dG9uLmRhdGFzZXQucGFnZSA9ICdQcm9qZWN0JztcbiAgICBwcm9qZWN0QnV0dG9uLmRhdGFzZXQucHJvamVjdElkID0gcHJvamVjdC5pZDtcblxuICAgIHByb2plY3RMaXN0LmFwcGVuZChwcm9qZWN0QnV0dG9uKTtcbiAgfSk7XG5cblxuICBidG5BZGRQcm9qZWN0LnR5cGUgPSAnYnV0dG9uJztcbiAgYnRuQWRkUHJvamVjdC50ZXh0Q29udGVudCA9ICcrIEFkZCBhIHByb2plY3QnO1xuICBidG5BZGRQcm9qZWN0LmNsYXNzTGlzdC5hZGQoJ2J1dHRvbi1wcm9qZWN0Jyk7XG5cbiAgYnRuQWRkUHJvamVjdC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcblxuICAgIGJ0bkFkZFByb2plY3Quc3R5bGUuZGlzcGxheSA9ICdub25lJztcblxuICAgIGNvbnN0IGRpdlByb2plY3ROYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgY29uc3QgaW5wdXRQcm9qZWN0TmFtZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2lucHV0Jyk7XG4gICAgY29uc3QgcHJvamVjdEFkZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgIGNvbnN0IHByb2plY3RDYW5jZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcblxuICAgIGRpdlByb2plY3ROYW1lLmNsYXNzTGlzdC5hZGQoJ3Byb2plY3QtbmFtZScpO1xuICAgIGlucHV0UHJvamVjdE5hbWUuY2xhc3NMaXN0LmFkZCgnaW5wdXQtcHJvamVjdC1uYW1lJyk7XG5cbiAgICBwcm9qZWN0QWRkLmNsYXNzTGlzdC5hZGQoJ3Byb2plY3QtYWRkJyk7XG4gICAgcHJvamVjdENhbmNlbC5jbGFzc0xpc3QuYWRkKCdwcm9qZWN0LWNhbmNlbCcpO1xuXG4gICAgaW5wdXRQcm9qZWN0TmFtZS5wbGFjZWhvbGRlciA9ICdJbnB1dCBwcm9qZWN0IHRpdGxlJztcblxuICAgIHByb2plY3RBZGQudGV4dENvbnRlbnQgPSAnQWRkJztcbiAgICBwcm9qZWN0Q2FuY2VsLnRleHRDb250ZW50ID0gJ0NhbmNlbCc7XG5cbiAgICBwcm9qZWN0QWRkLnR5cGUgPSAnYnV0dG9uJztcbiAgICBwcm9qZWN0Q2FuY2VsLnR5cGUgPSAnYnV0dG9uJztcblxuICAgIGRpdlByb2plY3ROYW1lLmFwcGVuZChcbiAgICAgIGlucHV0UHJvamVjdE5hbWUsXG4gICAgICBwcm9qZWN0QWRkLFxuICAgICAgcHJvamVjdENhbmNlbFxuICAgICk7XG5cbiAgICBtYWluQXNpZGVOYXYuYXBwZW5kKGRpdlByb2plY3ROYW1lKTtcblxuICAgIFxuICAgIHByb2plY3RBZGQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG5cbiAgICAgIGNvbnN0IHByb2plY3RUaXRsZSA9IGlucHV0UHJvamVjdE5hbWUudmFsdWUudHJpbSgpO1xuXG4gICAgICBpZighcHJvamVjdFRpdGxlKXtcbiAgICAgICAgYWxlcnQoJ1BsZWFzZSBlbnRlciBhIHByb2plY3QgdGl0bGUhJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgY29uc3QgbmV3UHJvamVjdCA9IHtcbiAgICAgICAgaWQ6IGNyeXB0by5yYW5kb21VVUlEKCksXG4gICAgICAgIHRpdGxlOiBwcm9qZWN0VGl0bGVcbiAgICAgIH07XG5cbiAgICAgIGFkZFByb2plY3QobmV3UHJvamVjdCk7XG5cbiAgICAgIGNvbnN0IHByb2plY3RCdXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcblxuICAgICAgcHJvamVjdEJ1dHRvbi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBwcm9qZWN0QnV0dG9uLmNsYXNzTGlzdC5hZGQoJ2J1dHRvbi1uYXYnLCAncHJvamVjdC1idXR0b24nKTtcbiAgICAgIHByb2plY3RCdXR0b24udGV4dENvbnRlbnQgPSBwcm9qZWN0VGl0bGU7XG4gICAgICBwcm9qZWN0QnV0dG9uLmRhdGFzZXQucGFnZSA9ICdQcm9qZWN0JztcbiAgICAgIHByb2plY3RCdXR0b24uZGF0YXNldC5wcm9qZWN0SWQgPSBuZXdQcm9qZWN0LmlkO1xuXG5cblxuICAgICAgcHJvamVjdExpc3QuYXBwZW5kKHByb2plY3RCdXR0b24pO1xuXG4gICAgICBkaXZQcm9qZWN0TmFtZS5yZW1vdmUoKTtcbiAgICAgIGJ0bkFkZFByb2plY3Quc3R5bGUuZGlzcGxheSA9ICdibG9jayc7XG4gICAgfSk7XG5cbiAgICAvLyBDYW5jZWwgcHJvamVjdCBjcmVhdGlvblxuICAgIHByb2plY3RDYW5jZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBkaXZQcm9qZWN0TmFtZS5yZW1vdmUoKTtcbiAgICAgIGJ0bkFkZFByb2plY3Quc3R5bGUuZGlzcGxheSA9ICdibG9jayc7XG4gICAgfSk7XG5cbiAgfSk7XG5cbiAgbWFpbkFzaWRlTmF2LmFwcGVuZCh0aXRsZVByb2plY3QsIHByb2plY3RMaXN0LCBidG5BZGRQcm9qZWN0KTtcblxuICBtYWluLmFwcGVuZCh0YXNrU2VjdGlvbik7XG5cbiAgbWFpbi5jbGFzc0xpc3QuYWRkKCdtYWluJyk7XG4gIHRhc2tTZWN0aW9uLmNsYXNzTGlzdC5hZGQoJ3Rhc2stc2VjdGlvbicpO1xuXG4gIG1haW5Db250ZW50LmFwcGVuZChtYWluSGVhZGVyLCBtYWluQXNpZGVOYXYsIG1haW4pO1xuXG4gIHJldHVybiB7XG4gICAgbWFpbkFzaWRlTmF2LFxuICAgIHRhc2tTZWN0aW9uXG4gIH07XG59XG4iLCJpbXBvcnQgeyBhZGRUYXNrLCBnZXRUYXNrcywgbG9hZERhdGEsIHNhdmVEYXRhIH0gZnJvbSAnLi9sb2NhbC1zdG9yYWdlLmpzJztcblxuXG5mdW5jdGlvbiBkaXNwbGF5VGFzayh0YXNrLCB0YXNrTGlzdCkge1xuXG4gIFxuXG4gICAgY29uc3QgdGFza0l0ZW0gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICB0YXNrSXRlbS5jbGFzc0xpc3QuYWRkKCd0YXNrLWl0ZW0nKTtcblxuICAgIGNvbnN0IGNoZWNrYm94ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtcbiAgICBjaGVja2JveC50eXBlID0gJ2NoZWNrYm94JztcbiAgICBjaGVja2JveC5jbGFzc0xpc3QuYWRkKCd0YXNrLWNvbXBsZXRlJyk7XG4gICAgY2hlY2tib3guY2hlY2tlZCA9IHRhc2suY29tcGxldGVkIHx8IGZhbHNlO1xuXG4gICAgY29uc3QgdGl0bGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdoMycpO1xuICAgIHRpdGxlLnRleHRDb250ZW50ID0gdGFzay50aXRsZTtcblxuICAgIGNvbnN0IGRlc2MgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdwJyk7XG4gICAgZGVzYy50ZXh0Q29udGVudCA9IHRhc2suZGVzY3JpcHRpb247XG5cbiAgICBjb25zdCBkdWVEYXRlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc21hbGwnKTtcbiAgICBkdWVEYXRlLnRleHRDb250ZW50ID0gdGFzay5kYXRlID8gYER1ZTogJHt0YXNrLmRhdGV9YCA6ICcnO1xuXG4gICAgY29uc3QgcHJpb3JpdHkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgcHJpb3JpdHkudGV4dENvbnRlbnQgPSB0YXNrLnByaW9yaXR5LnRvVXBwZXJDYXNlKCk7XG5cbiAgICBjb25zdCBjb2xvcnMgPSB7XG4gICAgICAgIGxvdzogJyMwMGI4MmJkYScsXG4gICAgICAgIG1lZGl1bTogJyNmZmE5MDhjNicsXG4gICAgICAgIGhpZ2g6ICcjZDMwMDEyY2InXG4gICAgfTtcblxuICAgIHByaW9yaXR5LnN0eWxlLmJhY2tncm91bmRDb2xvciA9IGNvbG9yc1t0YXNrLnByaW9yaXR5XTtcbiAgICBwcmlvcml0eS5jbGFzc0xpc3QuYWRkKCd0YXNrLXByaW9yaXR5Jyk7XG5cbiAgICAvLyBEZWxldGUgYnV0dG9uXG5jb25zdCBkZWxldGVCdXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbmRlbGV0ZUJ1dHRvbi50ZXh0Q29udGVudCA9ICfDlyc7XG5kZWxldGVCdXR0b24udHlwZSA9ICdidXR0b24nO1xuZGVsZXRlQnV0dG9uLmNsYXNzTGlzdC5hZGQoJ2RlbGV0ZS10YXNrJyk7XG5cbmRlbGV0ZUJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICBjb25zdCBkYXRhID0gbG9hZERhdGEoKTtcbiAgICBjb25zdCBsaXN0SWQgPSB0YXNrTGlzdC5kYXRhc2V0Lmxpc3RJZDtcblxuICAgIGNvbnN0IHNhdmVkVGFza3MgPSBkYXRhLnRhc2tzW2xpc3RJZF07XG4gICAgY29uc3QgaW5kZXggPSBBcnJheS5mcm9tKHRhc2tMaXN0LmNoaWxkcmVuKS5pbmRleE9mKHRhc2tJdGVtKTtcblxuICAgIHNhdmVkVGFza3Muc3BsaWNlKGluZGV4LCAxKTtcblxuICAgIHNhdmVEYXRhKGRhdGEpO1xuICAgIHRhc2tJdGVtLnJlbW92ZSgpO1xufSk7XG5cblxuICAgIGlmIChjaGVja2JveC5jaGVja2VkKSB7XG4gICAgICAgIHRhc2tJdGVtLmNsYXNzTGlzdC5hZGQoJ2NvbXBsZXRlZCcpO1xuICAgIH1cblxuICAgIGNoZWNrYm94LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsICgpID0+IHtcbiAgICAgICAgdGFza0l0ZW0uY2xhc3NMaXN0LnRvZ2dsZSgnY29tcGxldGVkJywgY2hlY2tib3guY2hlY2tlZCk7XG5cbiAgICAgICAgY29uc3Qgc2F2ZWRUYXNrcyA9IGdldFRhc2tzKHRhc2tMaXN0LmRhdGFzZXQubGlzdElkKTtcbiAgICAgICAgY29uc3QgaW5kZXggPSBBcnJheS5mcm9tKHRhc2tMaXN0LmNoaWxkcmVuKS5pbmRleE9mKHRhc2tJdGVtKTtcblxuICAgICAgICBpZiAoc2F2ZWRUYXNrc1tpbmRleF0pIHtcbiAgICAgICAgICAgIHNhdmVkVGFza3NbaW5kZXhdLmNvbXBsZXRlZCA9IGNoZWNrYm94LmNoZWNrZWQ7XG5cbiAgICAgICAgICAgIC8vIFVwZGF0ZSBzYXZlZCB0YXNrIGRhdGFcbiAgICAgICAgICAgIGNvbnN0IGRhdGEgPSBsb2FkRGF0YSgpO1xuICAgICAgICAgICAgZGF0YS50YXNrc1t0YXNrTGlzdC5kYXRhc2V0Lmxpc3RJZF0gPSBzYXZlZFRhc2tzO1xuICAgICAgICAgICAgc2F2ZURhdGEoZGF0YSk7XG4gICAgICAgIH1cbiAgICB9KTtcblxuICAgIHRhc2tJdGVtLmFwcGVuZChjaGVja2JveCwgdGl0bGUsIGRlc2MsIGR1ZURhdGUsIHByaW9yaXR5LCBkZWxldGVCdXR0b24pO1xuXG4gICAgdGFza0xpc3QuYXBwZW5kKHRhc2tJdGVtKTtcbn1cblxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlVGFza0Zvcm0oYnRuQWRkVGFza0luYm94LCB0YXNrTGlzdCwgdGFza1NlY3Rpb24sIGxpc3RJZCA9ICdpbmJveCcpe1xuXG4gICAgdGFza0xpc3QuZGF0YXNldC5saXN0SWQgPSBsaXN0SWQ7XG5cbiAgICBnZXRUYXNrcyhsaXN0SWQpLmZvckVhY2godGFzayA9PiB7XG4gICAgICBkaXNwbGF5VGFzayh0YXNrLCB0YXNrTGlzdCk7XG4gICAgfSk7XG5cbiAgICBidG5BZGRUYXNrSW5ib3guYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZXZlbnQpID0+IHtcblxuICAgIGJ0bkFkZFRhc2tJbmJveC5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuXG5cbiAgICAgIGNvbnN0IGZvcm0gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdmb3JtJyk7XG4gICAgICBjb25zdCBidG5UYXNrTmFtZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2lucHV0Jyk7XG4gICAgICBjb25zdCBkZXNjcmlwdGlvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3RleHRhcmVhJyk7XG5cbiAgICAgIGNvbnN0IGRpdkRhdGVUYXNrID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBjb25zdCBkYXRlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtcblxuICAgICAgY29uc3QgYnRuQWRkQ2FuY2VsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBjb25zdCBidG5BZGQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGNvbnN0IGJ0bkNhbmNlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgXG4gICAgICBjb25zdCB0YXNrTHZsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc2VsZWN0Jyk7XG4gICAgICBjb25zdCBvcHRpb25zID0gW1xuICAgICAgICAnQ2hvb3NlIGxldmVsIHRhc2snLFxuICAgICAgICAnTG93JywgJ01lZGl1bScsICdIaWdoJ1xuICAgICAgXTtcblxuICAgICAgZm9ybS5jbGFzc0xpc3QuYWRkKCdmb3JtLXRhc2snKTtcblxuICAgICAgYnRuVGFza05hbWUuY2xhc3NMaXN0LmFkZCgnYnRuLXRhc2stbmFtZScpO1xuICAgICAgZGVzY3JpcHRpb24uY2xhc3NMaXN0LmFkZCgnZGVzY3JpcHRpb24nKTtcbiAgICAgIGRpdkRhdGVUYXNrLmNsYXNzTGlzdC5hZGQoJ2RhdGUtdGFzaycpO1xuXG4gICAgICBidG5UYXNrTmFtZS5wbGFjZWhvbGRlciA9ICdUYXNrIE5hbWUnO1xuICAgICAgZGVzY3JpcHRpb24ucGxhY2Vob2xkZXIgPSAnRGVzY3JpcHRpb24gKG9wdGlvbmFsKSc7XG4gICAgICBkYXRlLnR5cGUgPSAnZGF0ZSc7XG5cbiAgICAgIGNvbnN0IGNvbG9ycyA9e1xuICAgICAgICBsb3c6ICcjMDBiODJiZGEnLFxuICAgICAgICBtZWRpdW06ICcjZmZhOTA4YzYnLFxuICAgICAgICBoaWdoOiAnI2QzMDAxMmNiJ1xuICAgICAgfTtcblxuICAgICAgb3B0aW9ucy5mb3JFYWNoKChvcHRpb24sIGluZGV4KSA9PiB7XG4gICAgICAgIGNvbnN0IG9wdGlvbkVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdvcHRpb24nKTtcblxuICAgICAgICBvcHRpb25FbGVtZW50LnRleHRDb250ZW50ID0gb3B0aW9uO1xuICAgICAgICBvcHRpb25FbGVtZW50LnZhbHVlID0gaW5kZXggPT09IDAgPyAnJyA6IG9wdGlvbi50b0xvd2VyQ2FzZSgpO1xuXG4gICAgICAgIGlmKGluZGV4ID09PSAwKXtcbiAgICAgICAgICBvcHRpb25FbGVtZW50LmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgICAgICBvcHRpb25FbGVtZW50LnNlbGVjdGVkID0gdHJ1ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmKG9wdGlvbkVsZW1lbnQudmFsdWUpe1xuICAgICAgICAgIG9wdGlvbkVsZW1lbnQuc3R5bGUuYmFja2dyb3VuZENvbG9yID0gY29sb3JzW29wdGlvbkVsZW1lbnQudmFsdWVdO1xuICAgICAgICB9XG5cbiAgICAgIHRhc2tMdmwuYXBwZW5kQ2hpbGQob3B0aW9uRWxlbWVudCk7XG4gICAgfSk7XG5cbiAgICB0YXNrTHZsLmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsICgpID0+IHtcbiAgICAgIHRhc2tMdmwuc3R5bGUuYmFja2dyb3VuZENvbG9yID0gY29sb3JzW3Rhc2tMdmwudmFsdWVdIHx8ICcnO1xuICAgIH0pO1xuXG4gICAgICBidG5BZGRDYW5jZWwuY2xhc3NMaXN0LmFkZCgnYnRuLWFkZC1jYW5jZWwnKTtcblxuICAgICAgYnRuQWRkLnRleHRDb250ZW50ID0gJ0FkZCc7XG4gICAgICBidG5BZGQuY2xhc3NMaXN0LmFkZCgnYnRuLWFkZCcpO1xuICAgICAgXG4gICAgICBidG5DYW5jZWwudGV4dENvbnRlbnQgPSAnQ2FuY2VsJztcbiAgICAgIGJ0bkNhbmNlbC5jbGFzc0xpc3QuYWRkKCdidG4tY2FuY2VsJyk7XG5cbiAgICAgIGZvcm0uYXBwZW5kKGJ0blRhc2tOYW1lLCBkZXNjcmlwdGlvbiwgZGl2RGF0ZVRhc2ssIGJ0bkFkZENhbmNlbCk7XG4gICAgICBkaXZEYXRlVGFzay5hcHBlbmQoZGF0ZSwgdGFza0x2bCk7XG4gICAgICBidG5BZGRDYW5jZWwuYXBwZW5kKGJ0bkFkZCwgYnRuQ2FuY2VsKTtcblxuICAgICAgYnRuQ2FuY2VsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGV2ZW50KSA9PiB7XG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbiAgICAgICAgZm9ybS5yZW1vdmUoKTtcbiAgICAgICAgYnRuQWRkVGFza0luYm94LnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xuICAgICAgfSk7XG4gICAgICBcbiAgICAgIHRhc2tTZWN0aW9uLmFwcGVuZENoaWxkKGZvcm0pO1xuXG4gICAgICBidG5BZGQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZXZlbnQpID0+IHtcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbiAgICAgICAgY29uc3QgdGFza1RpdGxlID0gYnRuVGFza05hbWUudmFsdWUudHJpbSgpO1xuICAgICAgICBjb25zdCB0YXNrRGVzY3JpcHRpb24gPSBkZXNjcmlwdGlvbi52YWx1ZS50cmltKCk7XG4gICAgICAgIGNvbnN0IHRhc2tEYXRlID0gZGF0ZS52YWx1ZTtcbiAgICAgICAgY29uc3QgdGFza1ByaW9yaXR5ID0gdGFza0x2bC52YWx1ZTtcblxuICAgICAgICBpZighdGFza1RpdGxlKXtcbiAgICAgICAgICBhbGVydCgnUGxlYXNlIGVudGVyIGEgdGFzayBuYW1lIScpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmKCF0YXNrUHJpb3JpdHkpe1xuICAgICAgICAgIGFsZXJ0KCdQbGVhc2UgY2hvb3NlIGEgdGFzayBwcmlvcml0eSEnKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICAgIGNvbnN0IHRhc2tJdGVtID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgICAgdGFza0l0ZW0uY2xhc3NMaXN0LmFkZCgndGFzay1pdGVtJyk7XG4gICAgICAgICAgXG4gICAgICAgICAgY29uc3QgY2hlY2tib3ggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdpbnB1dCcpO1xuICAgICAgICAgIGNoZWNrYm94LnR5cGUgPSAnY2hlY2tib3gnO1xuICAgICAgICAgIGNoZWNrYm94LmNsYXNzTGlzdC5hZGQoJ3Rhc2stY29tcGxldGUnKTtcblxuICAgICAgICAgIGNvbnN0IHRpdGxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaDMnKTtcbiAgICAgICAgICB0aXRsZS50ZXh0Q29udGVudCA9IHRhc2tUaXRsZTtcblxuICAgICAgICAgIGNvbnN0IGRlc2MgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdwJyk7XG4gICAgICAgICAgZGVzYy50ZXh0Q29udGVudCA9IHRhc2tEZXNjcmlwdGlvbjtcblxuICAgICAgICAgIGNvbnN0IGR1ZURhdGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzbWFsbCcpO1xuICAgICAgICAgIGR1ZURhdGUudGV4dENvbnRlbnQgPSB0YXNrRGF0ZSA/IGBEdWU6ICR7dGFza0RhdGV9YCA6ICcnO1xuXG4gICAgICAgICAgY29uc3QgcHJpb3JpdHkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICAgICAgcHJpb3JpdHkudGV4dENvbnRlbnQgPSB0YXNrUHJpb3JpdHkudG9VcHBlckNhc2UoKTtcbiAgICAgICAgICBwcmlvcml0eS5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPSBjb2xvcnNbdGFza1ByaW9yaXR5XTtcbiAgICAgICAgICBwcmlvcml0eS5jbGFzc0xpc3QuYWRkKCd0YXNrLXByaW9yaXR5Jyk7XG5cbiAgICAgICAgICBjb25zdCBkZWxldGVCdXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbmRlbGV0ZUJ1dHRvbi50ZXh0Q29udGVudCA9ICfDlyc7XG5kZWxldGVCdXR0b24udHlwZSA9ICdidXR0b24nO1xuZGVsZXRlQnV0dG9uLmNsYXNzTGlzdC5hZGQoJ2RlbGV0ZS10YXNrJyk7XG5cbmRlbGV0ZUJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICBjb25zdCBkYXRhID0gbG9hZERhdGEoKTtcbiAgICBjb25zdCBzYXZlZFRhc2tzID0gZGF0YS50YXNrc1tsaXN0SWRdO1xuXG4gICAgY29uc3QgaW5kZXggPSBBcnJheS5mcm9tKHRhc2tMaXN0LmNoaWxkcmVuKS5pbmRleE9mKHRhc2tJdGVtKTtcblxuICAgIHNhdmVkVGFza3Muc3BsaWNlKGluZGV4LCAxKTtcblxuICAgIHNhdmVEYXRhKGRhdGEpO1xuICAgIHRhc2tJdGVtLnJlbW92ZSgpO1xufSk7XG5cblxuICAgICAgICBjaGVja2JveC5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCAoKSA9PiB7XG4gICAgdGFza0l0ZW0uY2xhc3NMaXN0LnRvZ2dsZSgnY29tcGxldGVkJywgY2hlY2tib3guY2hlY2tlZCk7XG5cbiAgICBjb25zdCBzYXZlZFRhc2tzID0gZ2V0VGFza3MobGlzdElkKTtcbiAgICBjb25zdCBpbmRleCA9IEFycmF5LmZyb20odGFza0xpc3QuY2hpbGRyZW4pLmluZGV4T2YodGFza0l0ZW0pO1xuXG4gICAgaWYgKHNhdmVkVGFza3NbaW5kZXhdKSB7XG4gICAgICAgIHNhdmVkVGFza3NbaW5kZXhdLmNvbXBsZXRlZCA9IGNoZWNrYm94LmNoZWNrZWQ7XG5cbiAgICAgICAgY29uc3QgZGF0YSA9IGxvYWREYXRhKCk7XG4gICAgICAgIGRhdGEudGFza3NbbGlzdElkXSA9IHNhdmVkVGFza3M7XG4gICAgICAgIHNhdmVEYXRhKGRhdGEpO1xuICAgIH1cbn0pO1xuXG4gICAgICBcbiAgICAgICAgICB0YXNrSXRlbS5hcHBlbmQoY2hlY2tib3gsIHRpdGxlLCBkZXNjLCBkdWVEYXRlLCBwcmlvcml0eSwgZGVsZXRlQnV0dG9uKTtcblxuICAgICAgICBhZGRUYXNrKGxpc3RJZCwge1xuICAgICAgICAgIHRpdGxlOiB0YXNrVGl0bGUsXG4gICAgICAgICAgZGVzY3JpcHRpb246IHRhc2tEZXNjcmlwdGlvbixcbiAgICAgICAgICBkYXRlOiB0YXNrRGF0ZSxcbiAgICAgICAgICBwcmlvcml0eTogdGFza1ByaW9yaXR5LFxuICAgICAgICAgIGNvbXBsZXRlZDogZmFsc2VcbiAgICAgICAgfSk7XG5cbiAgICAgICAgICB0YXNrTGlzdC5hcHBlbmQodGFza0l0ZW0pO1xuXG4gICAgICAgICAgZm9ybS5yZW1vdmUoKTtcbiAgICAgICAgICBidG5BZGRUYXNrSW5ib3guc3R5bGUuZGlzcGxheSA9ICdibG9jayc7XG5cbiAgICAgICAgfSk7XG4gICAgfSk7XG59IiwiaW1wb3J0IHsgY3JlYXRlVGFza0Zvcm0gfSBmcm9tICcuL3Rhc2tzLW1vZGFsLmpzJztcblxuZXhwb3J0IGZ1bmN0aW9uIG5hdmlnYXRpb24obWFpbkFzaWRlTmF2LCB0YXNrU2VjdGlvbil7XG4gIFxuICBtYWluQXNpZGVOYXYuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZXZlbnQpID0+IHtcblxuICAgIGNvbnN0IGJ1dHRvbiA9IGV2ZW50LnRhcmdldC5jbG9zZXN0KCcuYnV0dG9uLW5hdicpO1xuICAgICAgaWYoIWJ1dHRvbilcbiAgICAgICAgICByZXR1cm47XG4gICAgICBjb25zdCBwYWdlID0gYnV0dG9uLmRhdGFzZXQucGFnZTtcbiAgICAgIGNvbnN0IGhlYWRpbmcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdoMScpO1xuICAgICAgdGFza1NlY3Rpb24uaW5uZXJIVE1MID0gJyc7XG5cbiAgICAgIHN3aXRjaChwYWdlKXtcbiAgICAgICAgY2FzZSAnSW5ib3gnOlxuICAgICAgICBjb25zdCBidG5BZGRUYXNrSW5ib3ggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuQWRkVGFza0luYm94LnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgXG4gICAgICAgIGhlYWRpbmcuY2xhc3NMaXN0LmFkZCgndGl0bGUtc2VjdGlvbicpO1xuICAgICAgICBoZWFkaW5nLnRleHRDb250ZW50ID0gcGFnZTtcbiAgICAgICAgXG4gICAgICAgIGJ0bkFkZFRhc2tJbmJveC5jbGFzc0xpc3QuYWRkKCdidG4tYWRkLXRhc2snKTtcbiAgICAgICAgYnRuQWRkVGFza0luYm94LnRleHRDb250ZW50ID0gJ0FERCBUQVNLJztcbiAgICAgICAgXG4gICAgICAgIGNvbnN0IHRhc2tMaXN0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIHRhc2tMaXN0LmNsYXNzTGlzdC5hZGQoJ3Rhc2stbGlzdCcpO1xuICAgICAgICBcbiAgICAgICAgdGFza1NlY3Rpb24uYXBwZW5kKGhlYWRpbmcsIGJ0bkFkZFRhc2tJbmJveCwgdGFza0xpc3QpO1xuICAgICAgICBcbiAgICAgICAgY3JlYXRlVGFza0Zvcm0oYnRuQWRkVGFza0luYm94LCB0YXNrTGlzdCwgdGFza1NlY3Rpb24pO1xuICAgICAgICBicmVhaztcblxuICAgICAgICBjYXNlICdUb2RheSc6XG4gICAgICAgIGhlYWRpbmcuY2xhc3NMaXN0LmFkZCgndGl0bGUtc2VjdGlvbicpO1xuICAgICAgICBoZWFkaW5nLnRleHRDb250ZW50ID0gcGFnZTtcbiAgICAgICAgdGFza1NlY3Rpb24uYXBwZW5kKGhlYWRpbmcpO1xuICAgICAgICBicmVhaztcblxuICAgICAgICBjYXNlICdUaGlzIFdlZWsnOlxuICAgICAgICBoZWFkaW5nLmNsYXNzTGlzdC5hZGQoJ3RpdGxlLXNlY3Rpb24nKTtcbiAgICAgICAgaGVhZGluZy50ZXh0Q29udGVudCA9IHBhZ2U7XG4gICAgICAgIHRhc2tTZWN0aW9uLmFwcGVuZChoZWFkaW5nKTtcbiAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgY2FzZSAnUHJvamVjdCc6IHtcbiAgICAgICAgY29uc3QgcHJvamVjdElkID0gYnV0dG9uLmRhdGFzZXQucHJvamVjdElkO1xuICAgICAgICBjb25zdCBwcm9qZWN0VGl0bGUgPSBidXR0b24udGV4dENvbnRlbnQ7XG5cbiAgICAgICAgaGVhZGluZy5jbGFzc0xpc3QuYWRkKCd0aXRsZS1zZWN0aW9uJyk7XG4gICAgICAgIGhlYWRpbmcudGV4dENvbnRlbnQgPSBwcm9qZWN0VGl0bGU7XG5cbiAgICAgICAgY29uc3QgYnRuQWRkVGFzayA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICBidG5BZGRUYXNrLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgYnRuQWRkVGFzay5jbGFzc0xpc3QuYWRkKCdidG4tYWRkLXRhc2snKTtcbiAgICAgICAgYnRuQWRkVGFzay50ZXh0Q29udGVudCA9ICdBREQgVEFTSyc7XG5cbiAgICAgICAgY29uc3QgdGFza0xpc3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgdGFza0xpc3QuY2xhc3NMaXN0LmFkZCgndGFzay1saXN0Jyk7XG5cbiAgICAgICAgdGFza1NlY3Rpb24uYXBwZW5kKGhlYWRpbmcsIGJ0bkFkZFRhc2ssIHRhc2tMaXN0KTtcbiAgICAgICAgXG4gICAgICAgIGNyZWF0ZVRhc2tGb3JtKGJ0bkFkZFRhc2ssIHRhc2tMaXN0LCB0YXNrU2VjdGlvbiwgcHJvamVjdElkKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuICB9KTtcblxuICBjb25zdCBpbmJveEJ1dHRvbiA9IG1haW5Bc2lkZU5hdi5xdWVyeVNlbGVjdG9yKCdbZGF0YS1wYWdlPVwiSW5ib3hcIl0nKTtcbiAgaW5ib3hCdXR0b24uY2xpY2soKTtcblxufSIsIi8vICAgICAgQ1NTXG5pbXBvcnQgJy4vc3R5bGUvbWFpbi5jc3MnO1xuXG5cbi8vICAgICAgSFRNTFxuLy9pbXBvcnQgbmFtZWZpbGVIVE1MIGZyb20gJy4vcGFnZXMvbmF2YmFyLmh0bWwnO1xuXG4vLyAgICAgIEpTXG4vL2ltcG9ydCB7IGNyZWF0ZU5hdkJhciB9IGZyb20gJy4vY29tcG9uZW50cy9uYXZiYXIuanMnO1xuaW1wb3J0IHsgZG9tIH0gZnJvbSAnLi9jb21wb25lbnRzL2RvbS5qcyc7XG5pbXBvcnQgeyBuYXZpZ2F0aW9uIH0gZnJvbSAnLi9jb21wb25lbnRzL25hdmlnYXRpb24uanMnO1xuXG5jb25zdCB7IG1haW5Bc2lkZU5hdiwgdGFza1NlY3Rpb24gfSA9IGRvbSgpO1xuXG5uYXZpZ2F0aW9uKG1haW5Bc2lkZU5hdiwgdGFza1NlY3Rpb24pOyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==
//# sourceURL=webpack-internal:///969

}`)}},__webpack_module_cache__={};function __webpack_require__(n){var t=__webpack_module_cache__[n];if(t!==undefined)return t.exports;var c=__webpack_module_cache__[n]={id:n,exports:{}};return __webpack_modules__[n](c,c.exports,__webpack_require__),c.exports}__webpack_require__.n=n=>{var a=n&&n.__esModule?()=>n.default:()=>n;return __webpack_require__.d(a,{a}),a},__webpack_require__.cw=n=>{var t;return()=>{if(n){var c=n;n=0,t={exports:{}},c.call(t.exports,t,t.exports)}return t.exports}},__webpack_require__.d=(n,t)=>{if(Array.isArray(t)){for(var c=0;c<t.length;){var e=t[c++],B=t[c++],d={enumerable:!0,[B?"get":"value"]:B||t[c++]};__webpack_require__.o(n,e)||Object.defineProperty(n,e,d)}}else for(var e in t)__webpack_require__.o(t,e)&&!__webpack_require__.o(n,e)&&Object.defineProperty(n,e,{enumerable:!0,get:t[e]})},__webpack_require__.o=(n,t)=>Object.prototype.hasOwnProperty.call(n,t),__webpack_require__.nc=undefined;let __webpack_exports__=__webpack_require__(969)})();