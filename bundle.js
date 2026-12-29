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

.project-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  border-bottom: 1px solid #e57373;
}

.project-button {
  flex: 1;
}

.delete-project {
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 22px;
  cursor: pointer;
  padding: 5px 10px;
}

.delete-project:hover {
  color: rgb(164, 0, 0);
}

.btn-add-task{
  text-align: center;
}\`, "",{"version":3,"sources":["webpack://./src/style/dom.css"],"names":[],"mappings":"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","sourcesContent":[".main-content {\\n  display: grid;\\n  grid-template-columns: .5fr 3fr;\\n  grid-template-rows: auto 1fr;\\n  min-height: 100vh;\\n}\\n\\n.main-header {\\n  background-color: #232533;\\n  padding: 3rem;\\n  grid-column: 1 / 3;\\n  color: #ffffff;\\n}\\n\\n.main-aside-nav {\\n  grid-column: 1;\\n  background-color: #555869;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 1rem;\\n  padding: 1rem;\\n  align-items: center;\\n}\\n\\n.button-nav{\\n  width: 120px;\\n  background-color: transparent;\\n  border: none;\\n  font-size: 1rem;\\n  padding: 0.5rem 0;\\n}\\n\\n.button-nav:focus{\\n  color: rgb(37, 170, 163);\\n  background-color: #ffffffc6;\\n  border-radius: 10px;\\n  border-bottom-color: transparent;\\n  outline: none;\\n}\\n\\n.main-aside-nav h1{\\n  margin-top: 1.5rem;\\n}\\n\\n.button-project{\\n  background-color: transparent;\\n  border: none;\\n  font-size: 1rem;\\n  border-bottom: 1px solid #e57373;\\n  width: 140px;\\n}\\n\\n.button-project:focus{\\n  width: 140px;\\n  color: rgb(255, 255, 255);\\n  background-color: rgba(35, 35, 35, 0.844);\\n  border-radius: 10px;\\n  border-bottom-color: transparent;\\n  outline: none;\\n}\\n\\n.main{\\n  background-color: #5890CB;\\n}\\n\\n.task-section{\\n  width: 50vw;\\n  margin: 0 auto;\\n  margin: 2rem auto;\\n}\\n\\n.title-section{\\n  text-align: center;\\n  width: 200px;\\n  border-bottom: 1px solid rgb(0, 0, 0);\\n}\\n\\n.btn-add-task{\\n  text-align: center;\\n  width: 100px;\\n  border-bottom: 1px solid rgb(0, 0, 0);\\n  background-color: transparent;\\n  border: none;\\n  font-size: 1rem;\\n  border-bottom: 1px solid #e57373;\\n  padding: 0.5rem 0;\\n  margin-top: 1.5rem;\\n  font-weight: 700;\\n}\\n\\n.btn-add-task:focus{\\n  width: 200px;\\n  color: rgb(255, 255, 255);\\n  background-color: rgba(35, 35, 35, 0.844);\\n  border-radius: 10px;\\n  border-bottom-color: transparent;\\n  outline: none;\\n}\\n\\n.input-project-name{\\n  outline: none;\\n  padding: .3rem;\\n  border: none;\\n  background-color: transparent;\\n  border-bottom: 1px solid #e57373;\\n  color: #ffffff;\\n}\\n\\n.project-name{\\n  display: flex;\\n  gap: 1rem;\\n}\\n\\n.project-add,\\n.project-cancel{\\n  width: 100px;\\n  background-color: transparent;\\n  border: none;\\n}\\n\\n.project-add:active,\\n.project-cancel:active{\\n  background-color: rgba(0, 0, 0, 0.056);\\n  border-radius: 10px;\\n}\\n\\n.form-task{\\n  display: flex;\\n  flex-direction: column;\\n  padding-top: 2rem;\\n  gap: 1rem;\\n}\\n\\n.btn-task-name,\\n.description{\\n  padding: .5rem;\\n  border-radius: 10px;\\n  outline: none;\\n  border: none;\\n  border: 1px solid #000000;\\n}\\n.date-task{\\n  display: flex;\\n  gap: .5rem;\\n}\\n.date-task input,\\n.date-task select{\\n  padding: .5rem;\\n  border-radius: 10px;\\n  outline: none;\\n  border: none;\\n  border: 1px solid #000000;\\n}\\n\\n.date-task input{\\n  flex: 1;\\n}\\n\\n.btn-add-cancel{\\n  display: flex;\\n  flex-direction: row;\\n  justify-content: center;\\n  gap: 1rem;\\n}\\n\\n.btn-add,\\n.btn-cancel{\\n  width: 80px;\\n  outline: none;\\n  border: none;\\n  background-color: transparent;\\n}\\n\\n.btn-add:active,\\n.btn-cancel:active{\\n  background-color: rgba(0, 0, 0, 0.056);\\n  border-radius: 10px;\\n}\\n\\n.task-item {\\n  display: flex;\\n  align-items: center;\\n  gap: 15px;\\n  padding: 15px;\\n  margin-bottom: 10px;\\n  border-bottom: 1px solid #ddd;\\n}\\n\\n.task-priority {\\n  padding: 5px 12px;\\n  border-radius: 5px;\\n  color: white;\\n  font-size: 12px;\\n  font-weight: bold;\\n}\\n\\n.task-item.completed h3,\\n.task-item.completed p {\\n  text-decoration: line-through;\\n  color: gray;\\n}\\n\\n.project-list{\\n  display: flex;\\n  flex-direction: column;\\n}\\n\\n.project-name{\\n  display: flex;\\n  flex-direction: column;\\n  align-items: center;\\n}\\n\\n.input-project-name::placeholder{\\n  text-align: center;\\n}\\n\\n.delete-task {\\n  background: transparent;\\n  border: none;\\n  color: #000000;\\n  font-size: 24px;\\n  cursor: pointer;\\n  margin-left: auto;\\n}\\n\\n.delete-task:hover {\\n    color: #a00000;\\n}\\n\\n.project-item {\\n  display: flex;\\n  align-items: center;\\n  justify-content: space-between;\\n  gap: 1.5rem;\\n  border-bottom: 1px solid #e57373;\\n}\\n\\n.project-button {\\n  flex: 1;\\n}\\n\\n.delete-project {\\n  background: transparent;\\n  border: none;\\n  color: #ffffff;\\n  font-size: 22px;\\n  cursor: pointer;\\n  padding: 5px 10px;\\n}\\n\\n.delete-project:hover {\\n  color: rgb(164, 0, 0);\\n}\\n\\n.btn-add-task{\\n  text-align: center;\\n}"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);
//# sourceURL=[module]
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiNzczLmpzIiwibWFwcGluZ3MiOiI7Ozs7QUFBQTtBQUM2RztBQUNqQjtBQUM1Riw4QkFBOEIsbUZBQTJCLENBQUMsNEZBQXFDO0FBQy9GO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSxDQUFDLE9BQU8sb0ZBQW9GLFVBQVUsWUFBWSxhQUFhLGFBQWEsT0FBTyxLQUFLLFlBQVksV0FBVyxZQUFZLFdBQVcsT0FBTyxLQUFLLFVBQVUsWUFBWSxXQUFXLFlBQVksV0FBVyxVQUFVLFlBQVksT0FBTyxLQUFLLFVBQVUsWUFBWSxXQUFXLFVBQVUsWUFBWSxPQUFPLEtBQUssWUFBWSxhQUFhLGFBQWEsYUFBYSxXQUFXLE1BQU0sS0FBSyxZQUFZLE9BQU8sS0FBSyxZQUFZLFdBQVcsVUFBVSxZQUFZLFdBQVcsTUFBTSxLQUFLLFVBQVUsWUFBWSxhQUFhLGFBQWEsYUFBYSxXQUFXLE1BQU0sS0FBSyxZQUFZLE9BQU8sS0FBSyxVQUFVLFVBQVUsWUFBWSxPQUFPLEtBQUssWUFBWSxXQUFXLFlBQVksT0FBTyxLQUFLLFlBQVksV0FBVyxZQUFZLGFBQWEsV0FBVyxVQUFVLFlBQVksYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLFVBQVUsWUFBWSxhQUFhLGFBQWEsYUFBYSxXQUFXLE1BQU0sS0FBSyxVQUFVLFVBQVUsVUFBVSxZQUFZLGFBQWEsV0FBVyxPQUFPLEtBQUssVUFBVSxVQUFVLE1BQU0sTUFBTSxVQUFVLFlBQVksV0FBVyxNQUFNLE1BQU0sWUFBWSxhQUFhLE9BQU8sS0FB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QixrQkFBa0Isd0JBQXdCLG1DQUFtQyxnQkFBZ0IscUNBQXFDLEdBQUcscUJBQXFCLFlBQVksR0FBRyxxQkFBcUIsNEJBQTRCLGlCQUFpQixtQkFBbUIsb0JBQW9CLG9CQUFvQixzQkFBc0IsR0FBRywyQkFBMkIsMEJBQTBCLEdBQUcsa0JBQWtCLHVCQUF1QixHQUFHLG1CQUFtQjtBQUN0ME07QUFDQSxpRUFBZSx1QkFBdUIsRUFBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvZG8tbGlzdC8uL3NyYy9zdHlsZS9kb20uY3NzPzBkZWEiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gSW1wb3J0c1xuaW1wb3J0IF9fX0NTU19MT0FERVJfQVBJX1NPVVJDRU1BUF9JTVBPUlRfX18gZnJvbSBcIi4uLy4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9zb3VyY2VNYXBzLmpzXCI7XG5pbXBvcnQgX19fQ1NTX0xPQURFUl9BUElfSU1QT1JUX19fIGZyb20gXCIuLi8uLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvYXBpLmpzXCI7XG52YXIgX19fQ1NTX0xPQURFUl9FWFBPUlRfX18gPSBfX19DU1NfTE9BREVSX0FQSV9JTVBPUlRfX18oX19fQ1NTX0xPQURFUl9BUElfU09VUkNFTUFQX0lNUE9SVF9fXyk7XG4vLyBNb2R1bGVcbl9fX0NTU19MT0FERVJfRVhQT1JUX19fLnB1c2goW21vZHVsZS5pZCwgYC5tYWluLWNvbnRlbnQge1xuICBkaXNwbGF5OiBncmlkO1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IC41ZnIgM2ZyO1xuICBncmlkLXRlbXBsYXRlLXJvd3M6IGF1dG8gMWZyO1xuICBtaW4taGVpZ2h0OiAxMDB2aDtcbn1cblxuLm1haW4taGVhZGVyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzIzMjUzMztcbiAgcGFkZGluZzogM3JlbTtcbiAgZ3JpZC1jb2x1bW46IDEgLyAzO1xuICBjb2xvcjogI2ZmZmZmZjtcbn1cblxuLm1haW4tYXNpZGUtbmF2IHtcbiAgZ3JpZC1jb2x1bW46IDE7XG4gIGJhY2tncm91bmQtY29sb3I6ICM1NTU4Njk7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGdhcDogMXJlbTtcbiAgcGFkZGluZzogMXJlbTtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cblxuLmJ1dHRvbi1uYXZ7XG4gIHdpZHRoOiAxMjBweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG4gIGJvcmRlcjogbm9uZTtcbiAgZm9udC1zaXplOiAxcmVtO1xuICBwYWRkaW5nOiAwLjVyZW0gMDtcbn1cblxuLmJ1dHRvbi1uYXY6Zm9jdXN7XG4gIGNvbG9yOiByZ2IoMzcsIDE3MCwgMTYzKTtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZmM2O1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICBib3JkZXItYm90dG9tLWNvbG9yOiB0cmFuc3BhcmVudDtcbiAgb3V0bGluZTogbm9uZTtcbn1cblxuLm1haW4tYXNpZGUtbmF2IGgxe1xuICBtYXJnaW4tdG9wOiAxLjVyZW07XG59XG5cbi5idXR0b24tcHJvamVjdHtcbiAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG4gIGJvcmRlcjogbm9uZTtcbiAgZm9udC1zaXplOiAxcmVtO1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2U1NzM3MztcbiAgd2lkdGg6IDE0MHB4O1xufVxuXG4uYnV0dG9uLXByb2plY3Q6Zm9jdXN7XG4gIHdpZHRoOiAxNDBweDtcbiAgY29sb3I6IHJnYigyNTUsIDI1NSwgMjU1KTtcbiAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgzNSwgMzUsIDM1LCAwLjg0NCk7XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gIGJvcmRlci1ib3R0b20tY29sb3I6IHRyYW5zcGFyZW50O1xuICBvdXRsaW5lOiBub25lO1xufVxuXG4ubWFpbntcbiAgYmFja2dyb3VuZC1jb2xvcjogIzU4OTBDQjtcbn1cblxuLnRhc2stc2VjdGlvbntcbiAgd2lkdGg6IDUwdnc7XG4gIG1hcmdpbjogMCBhdXRvO1xuICBtYXJnaW46IDJyZW0gYXV0bztcbn1cblxuLnRpdGxlLXNlY3Rpb257XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgd2lkdGg6IDIwMHB4O1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgcmdiKDAsIDAsIDApO1xufVxuXG4uYnRuLWFkZC10YXNre1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIHdpZHRoOiAxMDBweDtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHJnYigwLCAwLCAwKTtcbiAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG4gIGJvcmRlcjogbm9uZTtcbiAgZm9udC1zaXplOiAxcmVtO1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2U1NzM3MztcbiAgcGFkZGluZzogMC41cmVtIDA7XG4gIG1hcmdpbi10b3A6IDEuNXJlbTtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbn1cblxuLmJ0bi1hZGQtdGFzazpmb2N1c3tcbiAgd2lkdGg6IDIwMHB4O1xuICBjb2xvcjogcmdiKDI1NSwgMjU1LCAyNTUpO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDM1LCAzNSwgMzUsIDAuODQ0KTtcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgYm9yZGVyLWJvdHRvbS1jb2xvcjogdHJhbnNwYXJlbnQ7XG4gIG91dGxpbmU6IG5vbmU7XG59XG5cbi5pbnB1dC1wcm9qZWN0LW5hbWV7XG4gIG91dGxpbmU6IG5vbmU7XG4gIHBhZGRpbmc6IC4zcmVtO1xuICBib3JkZXI6IG5vbmU7XG4gIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2U1NzM3MztcbiAgY29sb3I6ICNmZmZmZmY7XG59XG5cbi5wcm9qZWN0LW5hbWV7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGdhcDogMXJlbTtcbn1cblxuLnByb2plY3QtYWRkLFxuLnByb2plY3QtY2FuY2Vse1xuICB3aWR0aDogMTAwcHg7XG4gIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xuICBib3JkZXI6IG5vbmU7XG59XG5cbi5wcm9qZWN0LWFkZDphY3RpdmUsXG4ucHJvamVjdC1jYW5jZWw6YWN0aXZle1xuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDAsIDAsIDAsIDAuMDU2KTtcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcbn1cblxuLmZvcm0tdGFza3tcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgcGFkZGluZy10b3A6IDJyZW07XG4gIGdhcDogMXJlbTtcbn1cblxuLmJ0bi10YXNrLW5hbWUsXG4uZGVzY3JpcHRpb257XG4gIHBhZGRpbmc6IC41cmVtO1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICBvdXRsaW5lOiBub25lO1xuICBib3JkZXI6IG5vbmU7XG4gIGJvcmRlcjogMXB4IHNvbGlkICMwMDAwMDA7XG59XG4uZGF0ZS10YXNre1xuICBkaXNwbGF5OiBmbGV4O1xuICBnYXA6IC41cmVtO1xufVxuLmRhdGUtdGFzayBpbnB1dCxcbi5kYXRlLXRhc2sgc2VsZWN0e1xuICBwYWRkaW5nOiAuNXJlbTtcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgb3V0bGluZTogbm9uZTtcbiAgYm9yZGVyOiBub25lO1xuICBib3JkZXI6IDFweCBzb2xpZCAjMDAwMDAwO1xufVxuXG4uZGF0ZS10YXNrIGlucHV0e1xuICBmbGV4OiAxO1xufVxuXG4uYnRuLWFkZC1jYW5jZWx7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBnYXA6IDFyZW07XG59XG5cbi5idG4tYWRkLFxuLmJ0bi1jYW5jZWx7XG4gIHdpZHRoOiA4MHB4O1xuICBvdXRsaW5lOiBub25lO1xuICBib3JkZXI6IG5vbmU7XG4gIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xufVxuXG4uYnRuLWFkZDphY3RpdmUsXG4uYnRuLWNhbmNlbDphY3RpdmV7XG4gIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMCwgMCwgMCwgMC4wNTYpO1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xufVxuXG4udGFzay1pdGVtIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiAxNXB4O1xuICBwYWRkaW5nOiAxNXB4O1xuICBtYXJnaW4tYm90dG9tOiAxMHB4O1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2RkZDtcbn1cblxuLnRhc2stcHJpb3JpdHkge1xuICBwYWRkaW5nOiA1cHggMTJweDtcbiAgYm9yZGVyLXJhZGl1czogNXB4O1xuICBjb2xvcjogd2hpdGU7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG5cbi50YXNrLWl0ZW0uY29tcGxldGVkIGgzLFxuLnRhc2staXRlbS5jb21wbGV0ZWQgcCB7XG4gIHRleHQtZGVjb3JhdGlvbjogbGluZS10aHJvdWdoO1xuICBjb2xvcjogZ3JheTtcbn1cblxuLnByb2plY3QtbGlzdHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbn1cblxuLnByb2plY3QtbmFtZXtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cblxuLmlucHV0LXByb2plY3QtbmFtZTo6cGxhY2Vob2xkZXJ7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuLmRlbGV0ZS10YXNrIHtcbiAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gIGJvcmRlcjogbm9uZTtcbiAgY29sb3I6ICMwMDAwMDA7XG4gIGZvbnQtc2l6ZTogMjRweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBtYXJnaW4tbGVmdDogYXV0bztcbn1cblxuLmRlbGV0ZS10YXNrOmhvdmVyIHtcbiAgICBjb2xvcjogI2EwMDAwMDtcbn1cblxuLnByb2plY3QtaXRlbSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgZ2FwOiAxLjVyZW07XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZTU3MzczO1xufVxuXG4ucHJvamVjdC1idXR0b24ge1xuICBmbGV4OiAxO1xufVxuXG4uZGVsZXRlLXByb2plY3Qge1xuICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgYm9yZGVyOiBub25lO1xuICBjb2xvcjogI2ZmZmZmZjtcbiAgZm9udC1zaXplOiAyMnB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIHBhZGRpbmc6IDVweCAxMHB4O1xufVxuXG4uZGVsZXRlLXByb2plY3Q6aG92ZXIge1xuICBjb2xvcjogcmdiKDE2NCwgMCwgMCk7XG59XG5cbi5idG4tYWRkLXRhc2t7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1gLCBcIlwiLHtcInZlcnNpb25cIjozLFwic291cmNlc1wiOltcIndlYnBhY2s6Ly8uL3NyYy9zdHlsZS9kb20uY3NzXCJdLFwibmFtZXNcIjpbXSxcIm1hcHBpbmdzXCI6XCJBQUFBO0VBQ0UsYUFBYTtFQUNiLCtCQUErQjtFQUMvQiw0QkFBNEI7RUFDNUIsaUJBQWlCO0FBQ25COztBQUVBO0VBQ0UseUJBQXlCO0VBQ3pCLGFBQWE7RUFDYixrQkFBa0I7RUFDbEIsY0FBYztBQUNoQjs7QUFFQTtFQUNFLGNBQWM7RUFDZCx5QkFBeUI7RUFDekIsYUFBYTtFQUNiLHNCQUFzQjtFQUN0QixTQUFTO0VBQ1QsYUFBYTtFQUNiLG1CQUFtQjtBQUNyQjs7QUFFQTtFQUNFLFlBQVk7RUFDWiw2QkFBNkI7RUFDN0IsWUFBWTtFQUNaLGVBQWU7RUFDZixpQkFBaUI7QUFDbkI7O0FBRUE7RUFDRSx3QkFBd0I7RUFDeEIsMkJBQTJCO0VBQzNCLG1CQUFtQjtFQUNuQixnQ0FBZ0M7RUFDaEMsYUFBYTtBQUNmOztBQUVBO0VBQ0Usa0JBQWtCO0FBQ3BCOztBQUVBO0VBQ0UsNkJBQTZCO0VBQzdCLFlBQVk7RUFDWixlQUFlO0VBQ2YsZ0NBQWdDO0VBQ2hDLFlBQVk7QUFDZDs7QUFFQTtFQUNFLFlBQVk7RUFDWix5QkFBeUI7RUFDekIseUNBQXlDO0VBQ3pDLG1CQUFtQjtFQUNuQixnQ0FBZ0M7RUFDaEMsYUFBYTtBQUNmOztBQUVBO0VBQ0UseUJBQXlCO0FBQzNCOztBQUVBO0VBQ0UsV0FBVztFQUNYLGNBQWM7RUFDZCxpQkFBaUI7QUFDbkI7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsWUFBWTtFQUNaLHFDQUFxQztBQUN2Qzs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixZQUFZO0VBQ1oscUNBQXFDO0VBQ3JDLDZCQUE2QjtFQUM3QixZQUFZO0VBQ1osZUFBZTtFQUNmLGdDQUFnQztFQUNoQyxpQkFBaUI7RUFDakIsa0JBQWtCO0VBQ2xCLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLFlBQVk7RUFDWix5QkFBeUI7RUFDekIseUNBQXlDO0VBQ3pDLG1CQUFtQjtFQUNuQixnQ0FBZ0M7RUFDaEMsYUFBYTtBQUNmOztBQUVBO0VBQ0UsYUFBYTtFQUNiLGNBQWM7RUFDZCxZQUFZO0VBQ1osNkJBQTZCO0VBQzdCLGdDQUFnQztFQUNoQyxjQUFjO0FBQ2hCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLFNBQVM7QUFDWDs7QUFFQTs7RUFFRSxZQUFZO0VBQ1osNkJBQTZCO0VBQzdCLFlBQVk7QUFDZDs7QUFFQTs7RUFFRSxzQ0FBc0M7RUFDdEMsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLHNCQUFzQjtFQUN0QixpQkFBaUI7RUFDakIsU0FBUztBQUNYOztBQUVBOztFQUVFLGNBQWM7RUFDZCxtQkFBbUI7RUFDbkIsYUFBYTtFQUNiLFlBQVk7RUFDWix5QkFBeUI7QUFDM0I7QUFDQTtFQUNFLGFBQWE7RUFDYixVQUFVO0FBQ1o7QUFDQTs7RUFFRSxjQUFjO0VBQ2QsbUJBQW1CO0VBQ25CLGFBQWE7RUFDYixZQUFZO0VBQ1oseUJBQXlCO0FBQzNCOztBQUVBO0VBQ0UsT0FBTztBQUNUOztBQUVBO0VBQ0UsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQix1QkFBdUI7RUFDdkIsU0FBUztBQUNYOztBQUVBOztFQUVFLFdBQVc7RUFDWCxhQUFhO0VBQ2IsWUFBWTtFQUNaLDZCQUE2QjtBQUMvQjs7QUFFQTs7RUFFRSxzQ0FBc0M7RUFDdEMsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQixTQUFTO0VBQ1QsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQiw2QkFBNkI7QUFDL0I7O0FBRUE7RUFDRSxpQkFBaUI7RUFDakIsa0JBQWtCO0VBQ2xCLFlBQVk7RUFDWixlQUFlO0VBQ2YsaUJBQWlCO0FBQ25COztBQUVBOztFQUVFLDZCQUE2QjtFQUM3QixXQUFXO0FBQ2I7O0FBRUE7RUFDRSxhQUFhO0VBQ2Isc0JBQXNCO0FBQ3hCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLHNCQUFzQjtFQUN0QixtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSxrQkFBa0I7QUFDcEI7O0FBRUE7RUFDRSx1QkFBdUI7RUFDdkIsWUFBWTtFQUNaLGNBQWM7RUFDZCxlQUFlO0VBQ2YsZUFBZTtFQUNmLGlCQUFpQjtBQUNuQjs7QUFFQTtJQUNJLGNBQWM7QUFDbEI7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLDhCQUE4QjtFQUM5QixXQUFXO0VBQ1gsZ0NBQWdDO0FBQ2xDOztBQUVBO0VBQ0UsT0FBTztBQUNUOztBQUVBO0VBQ0UsdUJBQXVCO0VBQ3ZCLFlBQVk7RUFDWixjQUFjO0VBQ2QsZUFBZTtFQUNmLGVBQWU7RUFDZixpQkFBaUI7QUFDbkI7O0FBRUE7RUFDRSxxQkFBcUI7QUFDdkI7O0FBRUE7RUFDRSxrQkFBa0I7QUFDcEJcIixcInNvdXJjZXNDb250ZW50XCI6W1wiLm1haW4tY29udGVudCB7XFxuICBkaXNwbGF5OiBncmlkO1xcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAuNWZyIDNmcjtcXG4gIGdyaWQtdGVtcGxhdGUtcm93czogYXV0byAxZnI7XFxuICBtaW4taGVpZ2h0OiAxMDB2aDtcXG59XFxuXFxuLm1haW4taGVhZGVyIHtcXG4gIGJhY2tncm91bmQtY29sb3I6ICMyMzI1MzM7XFxuICBwYWRkaW5nOiAzcmVtO1xcbiAgZ3JpZC1jb2x1bW46IDEgLyAzO1xcbiAgY29sb3I6ICNmZmZmZmY7XFxufVxcblxcbi5tYWluLWFzaWRlLW5hdiB7XFxuICBncmlkLWNvbHVtbjogMTtcXG4gIGJhY2tncm91bmQtY29sb3I6ICM1NTU4Njk7XFxuICBkaXNwbGF5OiBmbGV4O1xcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcXG4gIGdhcDogMXJlbTtcXG4gIHBhZGRpbmc6IDFyZW07XFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcbn1cXG5cXG4uYnV0dG9uLW5hdntcXG4gIHdpZHRoOiAxMjBweDtcXG4gIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xcbiAgYm9yZGVyOiBub25lO1xcbiAgZm9udC1zaXplOiAxcmVtO1xcbiAgcGFkZGluZzogMC41cmVtIDA7XFxufVxcblxcbi5idXR0b24tbmF2OmZvY3Vze1xcbiAgY29sb3I6IHJnYigzNywgMTcwLCAxNjMpO1xcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZmM2O1xcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcXG4gIGJvcmRlci1ib3R0b20tY29sb3I6IHRyYW5zcGFyZW50O1xcbiAgb3V0bGluZTogbm9uZTtcXG59XFxuXFxuLm1haW4tYXNpZGUtbmF2IGgxe1xcbiAgbWFyZ2luLXRvcDogMS41cmVtO1xcbn1cXG5cXG4uYnV0dG9uLXByb2plY3R7XFxuICBiYWNrZ3JvdW5kLWNvbG9yOiB0cmFuc3BhcmVudDtcXG4gIGJvcmRlcjogbm9uZTtcXG4gIGZvbnQtc2l6ZTogMXJlbTtcXG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZTU3MzczO1xcbiAgd2lkdGg6IDE0MHB4O1xcbn1cXG5cXG4uYnV0dG9uLXByb2plY3Q6Zm9jdXN7XFxuICB3aWR0aDogMTQwcHg7XFxuICBjb2xvcjogcmdiKDI1NSwgMjU1LCAyNTUpO1xcbiAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgzNSwgMzUsIDM1LCAwLjg0NCk7XFxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xcbiAgYm9yZGVyLWJvdHRvbS1jb2xvcjogdHJhbnNwYXJlbnQ7XFxuICBvdXRsaW5lOiBub25lO1xcbn1cXG5cXG4ubWFpbntcXG4gIGJhY2tncm91bmQtY29sb3I6ICM1ODkwQ0I7XFxufVxcblxcbi50YXNrLXNlY3Rpb257XFxuICB3aWR0aDogNTB2dztcXG4gIG1hcmdpbjogMCBhdXRvO1xcbiAgbWFyZ2luOiAycmVtIGF1dG87XFxufVxcblxcbi50aXRsZS1zZWN0aW9ue1xcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xcbiAgd2lkdGg6IDIwMHB4O1xcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHJnYigwLCAwLCAwKTtcXG59XFxuXFxuLmJ0bi1hZGQtdGFza3tcXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcXG4gIHdpZHRoOiAxMDBweDtcXG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCByZ2IoMCwgMCwgMCk7XFxuICBiYWNrZ3JvdW5kLWNvbG9yOiB0cmFuc3BhcmVudDtcXG4gIGJvcmRlcjogbm9uZTtcXG4gIGZvbnQtc2l6ZTogMXJlbTtcXG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZTU3MzczO1xcbiAgcGFkZGluZzogMC41cmVtIDA7XFxuICBtYXJnaW4tdG9wOiAxLjVyZW07XFxuICBmb250LXdlaWdodDogNzAwO1xcbn1cXG5cXG4uYnRuLWFkZC10YXNrOmZvY3Vze1xcbiAgd2lkdGg6IDIwMHB4O1xcbiAgY29sb3I6IHJnYigyNTUsIDI1NSwgMjU1KTtcXG4gIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMzUsIDM1LCAzNSwgMC44NDQpO1xcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcXG4gIGJvcmRlci1ib3R0b20tY29sb3I6IHRyYW5zcGFyZW50O1xcbiAgb3V0bGluZTogbm9uZTtcXG59XFxuXFxuLmlucHV0LXByb2plY3QtbmFtZXtcXG4gIG91dGxpbmU6IG5vbmU7XFxuICBwYWRkaW5nOiAuM3JlbTtcXG4gIGJvcmRlcjogbm9uZTtcXG4gIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlNTczNzM7XFxuICBjb2xvcjogI2ZmZmZmZjtcXG59XFxuXFxuLnByb2plY3QtbmFtZXtcXG4gIGRpc3BsYXk6IGZsZXg7XFxuICBnYXA6IDFyZW07XFxufVxcblxcbi5wcm9qZWN0LWFkZCxcXG4ucHJvamVjdC1jYW5jZWx7XFxuICB3aWR0aDogMTAwcHg7XFxuICBiYWNrZ3JvdW5kLWNvbG9yOiB0cmFuc3BhcmVudDtcXG4gIGJvcmRlcjogbm9uZTtcXG59XFxuXFxuLnByb2plY3QtYWRkOmFjdGl2ZSxcXG4ucHJvamVjdC1jYW5jZWw6YWN0aXZle1xcbiAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgwLCAwLCAwLCAwLjA1Nik7XFxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xcbn1cXG5cXG4uZm9ybS10YXNre1xcbiAgZGlzcGxheTogZmxleDtcXG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XFxuICBwYWRkaW5nLXRvcDogMnJlbTtcXG4gIGdhcDogMXJlbTtcXG59XFxuXFxuLmJ0bi10YXNrLW5hbWUsXFxuLmRlc2NyaXB0aW9ue1xcbiAgcGFkZGluZzogLjVyZW07XFxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xcbiAgb3V0bGluZTogbm9uZTtcXG4gIGJvcmRlcjogbm9uZTtcXG4gIGJvcmRlcjogMXB4IHNvbGlkICMwMDAwMDA7XFxufVxcbi5kYXRlLXRhc2t7XFxuICBkaXNwbGF5OiBmbGV4O1xcbiAgZ2FwOiAuNXJlbTtcXG59XFxuLmRhdGUtdGFzayBpbnB1dCxcXG4uZGF0ZS10YXNrIHNlbGVjdHtcXG4gIHBhZGRpbmc6IC41cmVtO1xcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcXG4gIG91dGxpbmU6IG5vbmU7XFxuICBib3JkZXI6IG5vbmU7XFxuICBib3JkZXI6IDFweCBzb2xpZCAjMDAwMDAwO1xcbn1cXG5cXG4uZGF0ZS10YXNrIGlucHV0e1xcbiAgZmxleDogMTtcXG59XFxuXFxuLmJ0bi1hZGQtY2FuY2Vse1xcbiAgZGlzcGxheTogZmxleDtcXG4gIGZsZXgtZGlyZWN0aW9uOiByb3c7XFxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcXG4gIGdhcDogMXJlbTtcXG59XFxuXFxuLmJ0bi1hZGQsXFxuLmJ0bi1jYW5jZWx7XFxuICB3aWR0aDogODBweDtcXG4gIG91dGxpbmU6IG5vbmU7XFxuICBib3JkZXI6IG5vbmU7XFxuICBiYWNrZ3JvdW5kLWNvbG9yOiB0cmFuc3BhcmVudDtcXG59XFxuXFxuLmJ0bi1hZGQ6YWN0aXZlLFxcbi5idG4tY2FuY2VsOmFjdGl2ZXtcXG4gIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMCwgMCwgMCwgMC4wNTYpO1xcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcXG59XFxuXFxuLnRhc2staXRlbSB7XFxuICBkaXNwbGF5OiBmbGV4O1xcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXG4gIGdhcDogMTVweDtcXG4gIHBhZGRpbmc6IDE1cHg7XFxuICBtYXJnaW4tYm90dG9tOiAxMHB4O1xcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNkZGQ7XFxufVxcblxcbi50YXNrLXByaW9yaXR5IHtcXG4gIHBhZGRpbmc6IDVweCAxMnB4O1xcbiAgYm9yZGVyLXJhZGl1czogNXB4O1xcbiAgY29sb3I6IHdoaXRlO1xcbiAgZm9udC1zaXplOiAxMnB4O1xcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XFxufVxcblxcbi50YXNrLWl0ZW0uY29tcGxldGVkIGgzLFxcbi50YXNrLWl0ZW0uY29tcGxldGVkIHAge1xcbiAgdGV4dC1kZWNvcmF0aW9uOiBsaW5lLXRocm91Z2g7XFxuICBjb2xvcjogZ3JheTtcXG59XFxuXFxuLnByb2plY3QtbGlzdHtcXG4gIGRpc3BsYXk6IGZsZXg7XFxuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xcbn1cXG5cXG4ucHJvamVjdC1uYW1le1xcbiAgZGlzcGxheTogZmxleDtcXG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XFxuICBhbGlnbi1pdGVtczogY2VudGVyO1xcbn1cXG5cXG4uaW5wdXQtcHJvamVjdC1uYW1lOjpwbGFjZWhvbGRlcntcXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcXG59XFxuXFxuLmRlbGV0ZS10YXNrIHtcXG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xcbiAgYm9yZGVyOiBub25lO1xcbiAgY29sb3I6ICMwMDAwMDA7XFxuICBmb250LXNpemU6IDI0cHg7XFxuICBjdXJzb3I6IHBvaW50ZXI7XFxuICBtYXJnaW4tbGVmdDogYXV0bztcXG59XFxuXFxuLmRlbGV0ZS10YXNrOmhvdmVyIHtcXG4gICAgY29sb3I6ICNhMDAwMDA7XFxufVxcblxcbi5wcm9qZWN0LWl0ZW0ge1xcbiAgZGlzcGxheTogZmxleDtcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XFxuICBnYXA6IDEuNXJlbTtcXG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZTU3MzczO1xcbn1cXG5cXG4ucHJvamVjdC1idXR0b24ge1xcbiAgZmxleDogMTtcXG59XFxuXFxuLmRlbGV0ZS1wcm9qZWN0IHtcXG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xcbiAgYm9yZGVyOiBub25lO1xcbiAgY29sb3I6ICNmZmZmZmY7XFxuICBmb250LXNpemU6IDIycHg7XFxuICBjdXJzb3I6IHBvaW50ZXI7XFxuICBwYWRkaW5nOiA1cHggMTBweDtcXG59XFxuXFxuLmRlbGV0ZS1wcm9qZWN0OmhvdmVyIHtcXG4gIGNvbG9yOiByZ2IoMTY0LCAwLCAwKTtcXG59XFxuXFxuLmJ0bi1hZGQtdGFza3tcXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcXG59XCJdLFwic291cmNlUm9vdFwiOlwiXCJ9XSk7XG4vLyBFeHBvcnRzXG5leHBvcnQgZGVmYXVsdCBfX19DU1NfTE9BREVSX0VYUE9SVF9fXztcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==
//# sourceURL=webpack-internal:///773

}`)},142(module,__webpack_exports__,__webpack_require__){eval(`{/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(106);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_dom_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(773);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_responsive_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(179);
// Imports





var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
___CSS_LOADER_EXPORT___.i(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A);
___CSS_LOADER_EXPORT___.i(_node_modules_css_loader_dist_cjs_js_dom_css__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A);
___CSS_LOADER_EXPORT___.i(_node_modules_css_loader_dist_cjs_js_responsive_css__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A);
// Module
___CSS_LOADER_EXPORT___.push([module.id, \`\`, "",{"version":3,"sources":[],"names":[],"mappings":"","sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);
//# sourceURL=[module]
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiMTQyLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUM2RztBQUNqQjtBQUNZO0FBQ0Y7QUFDTztBQUM3Ryw4QkFBOEIsbUZBQTJCLENBQUMsNEZBQXFDO0FBQy9GLDBCQUEwQiwrRkFBaUM7QUFDM0QsMEJBQTBCLDZGQUFpQztBQUMzRCwwQkFBMEIsb0dBQWlDO0FBQzNEO0FBQ0EsaURBQWlELGtFQUFrRTtBQUNuSDtBQUNBLGlFQUFlLHVCQUF1QixFQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL3N0eWxlL21haW4uY3NzPzhlYzUiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gSW1wb3J0c1xuaW1wb3J0IF9fX0NTU19MT0FERVJfQVBJX1NPVVJDRU1BUF9JTVBPUlRfX18gZnJvbSBcIi4uLy4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9zb3VyY2VNYXBzLmpzXCI7XG5pbXBvcnQgX19fQ1NTX0xPQURFUl9BUElfSU1QT1JUX19fIGZyb20gXCIuLi8uLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvYXBpLmpzXCI7XG5pbXBvcnQgX19fQ1NTX0xPQURFUl9BVF9SVUxFX0lNUE9SVF8wX19fIGZyb20gXCItIS4uLy4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4vc3R5bGUuY3NzXCI7XG5pbXBvcnQgX19fQ1NTX0xPQURFUl9BVF9SVUxFX0lNUE9SVF8xX19fIGZyb20gXCItIS4uLy4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4vZG9tLmNzc1wiO1xuaW1wb3J0IF9fX0NTU19MT0FERVJfQVRfUlVMRV9JTVBPUlRfMl9fXyBmcm9tIFwiLSEuLi8uLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L2Nqcy5qcyEuL3Jlc3BvbnNpdmUuY3NzXCI7XG52YXIgX19fQ1NTX0xPQURFUl9FWFBPUlRfX18gPSBfX19DU1NfTE9BREVSX0FQSV9JTVBPUlRfX18oX19fQ1NTX0xPQURFUl9BUElfU09VUkNFTUFQX0lNUE9SVF9fXyk7XG5fX19DU1NfTE9BREVSX0VYUE9SVF9fXy5pKF9fX0NTU19MT0FERVJfQVRfUlVMRV9JTVBPUlRfMF9fXyk7XG5fX19DU1NfTE9BREVSX0VYUE9SVF9fXy5pKF9fX0NTU19MT0FERVJfQVRfUlVMRV9JTVBPUlRfMV9fXyk7XG5fX19DU1NfTE9BREVSX0VYUE9SVF9fXy5pKF9fX0NTU19MT0FERVJfQVRfUlVMRV9JTVBPUlRfMl9fXyk7XG4vLyBNb2R1bGVcbl9fX0NTU19MT0FERVJfRVhQT1JUX19fLnB1c2goW21vZHVsZS5pZCwgYGAsIFwiXCIse1widmVyc2lvblwiOjMsXCJzb3VyY2VzXCI6W10sXCJuYW1lc1wiOltdLFwibWFwcGluZ3NcIjpcIlwiLFwic291cmNlUm9vdFwiOlwiXCJ9XSk7XG4vLyBFeHBvcnRzXG5leHBvcnQgZGVmYXVsdCBfX19DU1NfTE9BREVSX0VYUE9SVF9fXztcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==
//# sourceURL=webpack-internal:///142

}`)},179(module,__webpack_exports__,__webpack_require__){eval(`{/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, \`/* =========================
  TABLET (max-width: 900px)
========================= */

@media (max-width: 900px) {

  .main-content {
    grid-template-columns: 200px 1fr;
  }

  .main-header {
    padding: 2rem;
  }

  .main-aside-nav {
    padding: 1rem .5rem;
  }

  .task-section {
    width: 85%;
  }

  .project-item {
    gap: .5rem;
  }

  .button-nav {
    width: 110px;
  }

}


/* =========================
  MOBILE (max-width: 600px)
========================= */

@media (max-width: 600px) {

  .main-content {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto 1fr;
  }

  .main-header {
    grid-column: 1;
    padding: 1.5rem;
    text-align: center;
  }

  .header-title {
    font-size: 1.5rem;
  }

  .main-aside-nav {
    grid-column: 1;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: .5rem;
    padding: 1rem;
  }

  .main-aside-nav h1 {
    width: 100%;
    text-align: center;
    margin: .5rem 0;
  }

  .button-nav {
    width: auto;
    min-width: 90px;
    padding: .5rem;
    font-size: .9rem;
  }

  .project-list {
    width: 100%;
    align-items: center;
  }

  .project-item {
    width: 90%;
    max-width: 250px;
    gap: .5rem;
  }

  .project-button {
    width: auto;
    text-align: left;
  }

  .delete-project {
    padding: 5px 10px;
  }

  .button-project {
    width: 150px;
    padding: .5rem;
  }

  .project-name {
    width: 100%;
  }

  .input-project-name {
    width: 90%;
    text-align: center;
  }

  .main {
    grid-column: 1;
    min-height: 100vh;
  }

  .task-section {
    width: 90%;
    margin: 2rem auto;
  }

  .title-section {
    width: 100%;
  }

  .form-task {
    width: 100%;
  }

  .task-item {
    flex-wrap: wrap;
    gap: 10px;
    padding: 10px;
  }

  .task-item h3 {
    font-size: 1rem;
  }

  .task-item p {
    width: 100%;
    overflow-wrap: anywhere;
  }

  .task-priority {
    font-size: 11px;
  }

}


/* =========================
  SMALL MOBILE (max-width: 380px)
========================= */

@media (max-width: 380px) {

  .header-title {
    font-size: 1.2rem;
  }

  .main-header {
    padding: 1rem;
  }

  .button-nav {
    min-width: 75px;
    font-size: .8rem;
  }

  .task-section {
    width: 95%;
  }

  .date-task {
    flex-direction: column;
  }

  .date-task input,
  .date-task select {
    width: 100%;
  }

  .task-item {
    font-size: .85rem;
  }

}
\`, "",{"version":3,"sources":["webpack://./src/style/responsive.css"],"names":[],"mappings":"AAAA;;2BAE2B;;AAE3B;;EAEE;IACE,gCAAgC;EAClC;;EAEA;IACE,aAAa;EACf;;EAEA;IACE,mBAAmB;EACrB;;EAEA;IACE,UAAU;EACZ;;EAEA;IACE,UAAU;EACZ;;EAEA;IACE,YAAY;EACd;;AAEF;;;AAGA;;2BAE2B;;AAE3B;;EAEE;IACE,0BAA0B;IAC1B,iCAAiC;EACnC;;EAEA;IACE,cAAc;IACd,eAAe;IACf,kBAAkB;EACpB;;EAEA;IACE,iBAAiB;EACnB;;EAEA;IACE,cAAc;IACd,mBAAmB;IACnB,eAAe;IACf,uBAAuB;IACvB,mBAAmB;IACnB,UAAU;IACV,aAAa;EACf;;EAEA;IACE,WAAW;IACX,kBAAkB;IAClB,eAAe;EACjB;;EAEA;IACE,WAAW;IACX,eAAe;IACf,cAAc;IACd,gBAAgB;EAClB;;EAEA;IACE,WAAW;IACX,mBAAmB;EACrB;;EAEA;IACE,UAAU;IACV,gBAAgB;IAChB,UAAU;EACZ;;EAEA;IACE,WAAW;IACX,gBAAgB;EAClB;;EAEA;IACE,iBAAiB;EACnB;;EAEA;IACE,YAAY;IACZ,cAAc;EAChB;;EAEA;IACE,WAAW;EACb;;EAEA;IACE,UAAU;IACV,kBAAkB;EACpB;;EAEA;IACE,cAAc;IACd,iBAAiB;EACnB;;EAEA;IACE,UAAU;IACV,iBAAiB;EACnB;;EAEA;IACE,WAAW;EACb;;EAEA;IACE,WAAW;EACb;;EAEA;IACE,eAAe;IACf,SAAS;IACT,aAAa;EACf;;EAEA;IACE,eAAe;EACjB;;EAEA;IACE,WAAW;IACX,uBAAuB;EACzB;;EAEA;IACE,eAAe;EACjB;;AAEF;;;AAGA;;2BAE2B;;AAE3B;;EAEE;IACE,iBAAiB;EACnB;;EAEA;IACE,aAAa;EACf;;EAEA;IACE,eAAe;IACf,gBAAgB;EAClB;;EAEA;IACE,UAAU;EACZ;;EAEA;IACE,sBAAsB;EACxB;;EAEA;;IAEE,WAAW;EACb;;EAEA;IACE,iBAAiB;EACnB;;AAEF","sourcesContent":["/* =========================\\n  TABLET (max-width: 900px)\\n========================= */\\n\\n@media (max-width: 900px) {\\n\\n  .main-content {\\n    grid-template-columns: 200px 1fr;\\n  }\\n\\n  .main-header {\\n    padding: 2rem;\\n  }\\n\\n  .main-aside-nav {\\n    padding: 1rem .5rem;\\n  }\\n\\n  .task-section {\\n    width: 85%;\\n  }\\n\\n  .project-item {\\n    gap: .5rem;\\n  }\\n\\n  .button-nav {\\n    width: 110px;\\n  }\\n\\n}\\n\\n\\n/* =========================\\n  MOBILE (max-width: 600px)\\n========================= */\\n\\n@media (max-width: 600px) {\\n\\n  .main-content {\\n    grid-template-columns: 1fr;\\n    grid-template-rows: auto auto 1fr;\\n  }\\n\\n  .main-header {\\n    grid-column: 1;\\n    padding: 1.5rem;\\n    text-align: center;\\n  }\\n\\n  .header-title {\\n    font-size: 1.5rem;\\n  }\\n\\n  .main-aside-nav {\\n    grid-column: 1;\\n    flex-direction: row;\\n    flex-wrap: wrap;\\n    justify-content: center;\\n    align-items: center;\\n    gap: .5rem;\\n    padding: 1rem;\\n  }\\n\\n  .main-aside-nav h1 {\\n    width: 100%;\\n    text-align: center;\\n    margin: .5rem 0;\\n  }\\n\\n  .button-nav {\\n    width: auto;\\n    min-width: 90px;\\n    padding: .5rem;\\n    font-size: .9rem;\\n  }\\n\\n  .project-list {\\n    width: 100%;\\n    align-items: center;\\n  }\\n\\n  .project-item {\\n    width: 90%;\\n    max-width: 250px;\\n    gap: .5rem;\\n  }\\n\\n  .project-button {\\n    width: auto;\\n    text-align: left;\\n  }\\n\\n  .delete-project {\\n    padding: 5px 10px;\\n  }\\n\\n  .button-project {\\n    width: 150px;\\n    padding: .5rem;\\n  }\\n\\n  .project-name {\\n    width: 100%;\\n  }\\n\\n  .input-project-name {\\n    width: 90%;\\n    text-align: center;\\n  }\\n\\n  .main {\\n    grid-column: 1;\\n    min-height: 100vh;\\n  }\\n\\n  .task-section {\\n    width: 90%;\\n    margin: 2rem auto;\\n  }\\n\\n  .title-section {\\n    width: 100%;\\n  }\\n\\n  .form-task {\\n    width: 100%;\\n  }\\n\\n  .task-item {\\n    flex-wrap: wrap;\\n    gap: 10px;\\n    padding: 10px;\\n  }\\n\\n  .task-item h3 {\\n    font-size: 1rem;\\n  }\\n\\n  .task-item p {\\n    width: 100%;\\n    overflow-wrap: anywhere;\\n  }\\n\\n  .task-priority {\\n    font-size: 11px;\\n  }\\n\\n}\\n\\n\\n/* =========================\\n  SMALL MOBILE (max-width: 380px)\\n========================= */\\n\\n@media (max-width: 380px) {\\n\\n  .header-title {\\n    font-size: 1.2rem;\\n  }\\n\\n  .main-header {\\n    padding: 1rem;\\n  }\\n\\n  .button-nav {\\n    min-width: 75px;\\n    font-size: .8rem;\\n  }\\n\\n  .task-section {\\n    width: 95%;\\n  }\\n\\n  .date-task {\\n    flex-direction: column;\\n  }\\n\\n  .date-task input,\\n  .date-task select {\\n    width: 100%;\\n  }\\n\\n  .task-item {\\n    font-size: .85rem;\\n  }\\n\\n}\\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);
//# sourceURL=[module]
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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MEIsc0JBQXNCLDhCQUE4QiwwQkFBMEIsaUJBQWlCLG9CQUFvQixLQUFLLDBCQUEwQixrQkFBa0IseUJBQXlCLHNCQUFzQixLQUFLLG1CQUFtQixrQkFBa0Isc0JBQXNCLHFCQUFxQix1QkFBdUIsS0FBSyxxQkFBcUIsa0JBQWtCLDBCQUEwQixLQUFLLHFCQUFxQixpQkFBaUIsdUJBQXVCLGlCQUFpQixLQUFLLHVCQUF1QixrQkFBa0IsdUJBQXVCLEtBQUssdUJBQXVCLHdCQUF3QixLQUFLLHVCQUF1QixtQkFBbUIscUJBQXFCLEtBQUsscUJBQXFCLGtCQUFrQixLQUFLLDJCQUEyQixpQkFBaUIseUJBQXlCLEtBQUssYUFBYSxxQkFBcUIsd0JBQXdCLEtBQUsscUJBQXFCLGlCQUFpQix3QkFBd0IsS0FBSyxzQkFBc0Isa0JBQWtCLEtBQUssa0JBQWtCLGtCQUFrQixLQUFLLGtCQUFrQixzQkFBc0IsZ0JBQWdCLG9CQUFvQixLQUFLLHFCQUFxQixzQkFBc0IsS0FBSyxvQkFBb0Isa0JBQWtCLDhCQUE4QixLQUFLLHNCQUFzQixzQkFBc0IsS0FBSyxLQUFLLGtJQUFrSSxxQkFBcUIsd0JBQXdCLEtBQUssb0JBQW9CLG9CQUFvQixLQUFLLG1CQUFtQixzQkFBc0IsdUJBQXVCLEtBQUsscUJBQXFCLGlCQUFpQixLQUFLLGtCQUFrQiw2QkFBNkIsS0FBSyw4Q0FBOEMsa0JBQWtCLEtBQUssa0JBQWtCLHdCQUF3QixLQUFLLEtBQUsscUJBQXFCO0FBQzF5SDtBQUNBLGlFQUFlLHVCQUF1QixFQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL3N0eWxlL3Jlc3BvbnNpdmUuY3NzPzZkYjMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gSW1wb3J0c1xuaW1wb3J0IF9fX0NTU19MT0FERVJfQVBJX1NPVVJDRU1BUF9JTVBPUlRfX18gZnJvbSBcIi4uLy4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvcnVudGltZS9zb3VyY2VNYXBzLmpzXCI7XG5pbXBvcnQgX19fQ1NTX0xPQURFUl9BUElfSU1QT1JUX19fIGZyb20gXCIuLi8uLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvYXBpLmpzXCI7XG52YXIgX19fQ1NTX0xPQURFUl9FWFBPUlRfX18gPSBfX19DU1NfTE9BREVSX0FQSV9JTVBPUlRfX18oX19fQ1NTX0xPQURFUl9BUElfU09VUkNFTUFQX0lNUE9SVF9fXyk7XG4vLyBNb2R1bGVcbl9fX0NTU19MT0FERVJfRVhQT1JUX19fLnB1c2goW21vZHVsZS5pZCwgYC8qID09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgVEFCTEVUIChtYXgtd2lkdGg6IDkwMHB4KVxuPT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xuXG5AbWVkaWEgKG1heC13aWR0aDogOTAwcHgpIHtcblxuICAubWFpbi1jb250ZW50IHtcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDIwMHB4IDFmcjtcbiAgfVxuXG4gIC5tYWluLWhlYWRlciB7XG4gICAgcGFkZGluZzogMnJlbTtcbiAgfVxuXG4gIC5tYWluLWFzaWRlLW5hdiB7XG4gICAgcGFkZGluZzogMXJlbSAuNXJlbTtcbiAgfVxuXG4gIC50YXNrLXNlY3Rpb24ge1xuICAgIHdpZHRoOiA4NSU7XG4gIH1cblxuICAucHJvamVjdC1pdGVtIHtcbiAgICBnYXA6IC41cmVtO1xuICB9XG5cbiAgLmJ1dHRvbi1uYXYge1xuICAgIHdpZHRoOiAxMTBweDtcbiAgfVxuXG59XG5cblxuLyogPT09PT09PT09PT09PT09PT09PT09PT09PVxuICBNT0JJTEUgKG1heC13aWR0aDogNjAwcHgpXG49PT09PT09PT09PT09PT09PT09PT09PT09ICovXG5cbkBtZWRpYSAobWF4LXdpZHRoOiA2MDBweCkge1xuXG4gIC5tYWluLWNvbnRlbnQge1xuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyO1xuICAgIGdyaWQtdGVtcGxhdGUtcm93czogYXV0byBhdXRvIDFmcjtcbiAgfVxuXG4gIC5tYWluLWhlYWRlciB7XG4gICAgZ3JpZC1jb2x1bW46IDE7XG4gICAgcGFkZGluZzogMS41cmVtO1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgfVxuXG4gIC5oZWFkZXItdGl0bGUge1xuICAgIGZvbnQtc2l6ZTogMS41cmVtO1xuICB9XG5cbiAgLm1haW4tYXNpZGUtbmF2IHtcbiAgICBncmlkLWNvbHVtbjogMTtcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAgIGZsZXgtd3JhcDogd3JhcDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGdhcDogLjVyZW07XG4gICAgcGFkZGluZzogMXJlbTtcbiAgfVxuXG4gIC5tYWluLWFzaWRlLW5hdiBoMSB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIG1hcmdpbjogLjVyZW0gMDtcbiAgfVxuXG4gIC5idXR0b24tbmF2IHtcbiAgICB3aWR0aDogYXV0bztcbiAgICBtaW4td2lkdGg6IDkwcHg7XG4gICAgcGFkZGluZzogLjVyZW07XG4gICAgZm9udC1zaXplOiAuOXJlbTtcbiAgfVxuXG4gIC5wcm9qZWN0LWxpc3Qge1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIH1cblxuICAucHJvamVjdC1pdGVtIHtcbiAgICB3aWR0aDogOTAlO1xuICAgIG1heC13aWR0aDogMjUwcHg7XG4gICAgZ2FwOiAuNXJlbTtcbiAgfVxuXG4gIC5wcm9qZWN0LWJ1dHRvbiB7XG4gICAgd2lkdGg6IGF1dG87XG4gICAgdGV4dC1hbGlnbjogbGVmdDtcbiAgfVxuXG4gIC5kZWxldGUtcHJvamVjdCB7XG4gICAgcGFkZGluZzogNXB4IDEwcHg7XG4gIH1cblxuICAuYnV0dG9uLXByb2plY3Qge1xuICAgIHdpZHRoOiAxNTBweDtcbiAgICBwYWRkaW5nOiAuNXJlbTtcbiAgfVxuXG4gIC5wcm9qZWN0LW5hbWUge1xuICAgIHdpZHRoOiAxMDAlO1xuICB9XG5cbiAgLmlucHV0LXByb2plY3QtbmFtZSB7XG4gICAgd2lkdGg6IDkwJTtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIH1cblxuICAubWFpbiB7XG4gICAgZ3JpZC1jb2x1bW46IDE7XG4gICAgbWluLWhlaWdodDogMTAwdmg7XG4gIH1cblxuICAudGFzay1zZWN0aW9uIHtcbiAgICB3aWR0aDogOTAlO1xuICAgIG1hcmdpbjogMnJlbSBhdXRvO1xuICB9XG5cbiAgLnRpdGxlLXNlY3Rpb24ge1xuICAgIHdpZHRoOiAxMDAlO1xuICB9XG5cbiAgLmZvcm0tdGFzayB7XG4gICAgd2lkdGg6IDEwMCU7XG4gIH1cblxuICAudGFzay1pdGVtIHtcbiAgICBmbGV4LXdyYXA6IHdyYXA7XG4gICAgZ2FwOiAxMHB4O1xuICAgIHBhZGRpbmc6IDEwcHg7XG4gIH1cblxuICAudGFzay1pdGVtIGgzIHtcbiAgICBmb250LXNpemU6IDFyZW07XG4gIH1cblxuICAudGFzay1pdGVtIHAge1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIG92ZXJmbG93LXdyYXA6IGFueXdoZXJlO1xuICB9XG5cbiAgLnRhc2stcHJpb3JpdHkge1xuICAgIGZvbnQtc2l6ZTogMTFweDtcbiAgfVxuXG59XG5cblxuLyogPT09PT09PT09PT09PT09PT09PT09PT09PVxuICBTTUFMTCBNT0JJTEUgKG1heC13aWR0aDogMzgwcHgpXG49PT09PT09PT09PT09PT09PT09PT09PT09ICovXG5cbkBtZWRpYSAobWF4LXdpZHRoOiAzODBweCkge1xuXG4gIC5oZWFkZXItdGl0bGUge1xuICAgIGZvbnQtc2l6ZTogMS4ycmVtO1xuICB9XG5cbiAgLm1haW4taGVhZGVyIHtcbiAgICBwYWRkaW5nOiAxcmVtO1xuICB9XG5cbiAgLmJ1dHRvbi1uYXYge1xuICAgIG1pbi13aWR0aDogNzVweDtcbiAgICBmb250LXNpemU6IC44cmVtO1xuICB9XG5cbiAgLnRhc2stc2VjdGlvbiB7XG4gICAgd2lkdGg6IDk1JTtcbiAgfVxuXG4gIC5kYXRlLXRhc2sge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIH1cblxuICAuZGF0ZS10YXNrIGlucHV0LFxuICAuZGF0ZS10YXNrIHNlbGVjdCB7XG4gICAgd2lkdGg6IDEwMCU7XG4gIH1cblxuICAudGFzay1pdGVtIHtcbiAgICBmb250LXNpemU6IC44NXJlbTtcbiAgfVxuXG59XG5gLCBcIlwiLHtcInZlcnNpb25cIjozLFwic291cmNlc1wiOltcIndlYnBhY2s6Ly8uL3NyYy9zdHlsZS9yZXNwb25zaXZlLmNzc1wiXSxcIm5hbWVzXCI6W10sXCJtYXBwaW5nc1wiOlwiQUFBQTs7MkJBRTJCOztBQUUzQjs7RUFFRTtJQUNFLGdDQUFnQztFQUNsQzs7RUFFQTtJQUNFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLG1CQUFtQjtFQUNyQjs7RUFFQTtJQUNFLFVBQVU7RUFDWjs7RUFFQTtJQUNFLFVBQVU7RUFDWjs7RUFFQTtJQUNFLFlBQVk7RUFDZDs7QUFFRjs7O0FBR0E7OzJCQUUyQjs7QUFFM0I7O0VBRUU7SUFDRSwwQkFBMEI7SUFDMUIsaUNBQWlDO0VBQ25DOztFQUVBO0lBQ0UsY0FBYztJQUNkLGVBQWU7SUFDZixrQkFBa0I7RUFDcEI7O0VBRUE7SUFDRSxpQkFBaUI7RUFDbkI7O0VBRUE7SUFDRSxjQUFjO0lBQ2QsbUJBQW1CO0lBQ25CLGVBQWU7SUFDZix1QkFBdUI7SUFDdkIsbUJBQW1CO0lBQ25CLFVBQVU7SUFDVixhQUFhO0VBQ2Y7O0VBRUE7SUFDRSxXQUFXO0lBQ1gsa0JBQWtCO0lBQ2xCLGVBQWU7RUFDakI7O0VBRUE7SUFDRSxXQUFXO0lBQ1gsZUFBZTtJQUNmLGNBQWM7SUFDZCxnQkFBZ0I7RUFDbEI7O0VBRUE7SUFDRSxXQUFXO0lBQ1gsbUJBQW1CO0VBQ3JCOztFQUVBO0lBQ0UsVUFBVTtJQUNWLGdCQUFnQjtJQUNoQixVQUFVO0VBQ1o7O0VBRUE7SUFDRSxXQUFXO0lBQ1gsZ0JBQWdCO0VBQ2xCOztFQUVBO0lBQ0UsaUJBQWlCO0VBQ25COztFQUVBO0lBQ0UsWUFBWTtJQUNaLGNBQWM7RUFDaEI7O0VBRUE7SUFDRSxXQUFXO0VBQ2I7O0VBRUE7SUFDRSxVQUFVO0lBQ1Ysa0JBQWtCO0VBQ3BCOztFQUVBO0lBQ0UsY0FBYztJQUNkLGlCQUFpQjtFQUNuQjs7RUFFQTtJQUNFLFVBQVU7SUFDVixpQkFBaUI7RUFDbkI7O0VBRUE7SUFDRSxXQUFXO0VBQ2I7O0VBRUE7SUFDRSxXQUFXO0VBQ2I7O0VBRUE7SUFDRSxlQUFlO0lBQ2YsU0FBUztJQUNULGFBQWE7RUFDZjs7RUFFQTtJQUNFLGVBQWU7RUFDakI7O0VBRUE7SUFDRSxXQUFXO0lBQ1gsdUJBQXVCO0VBQ3pCOztFQUVBO0lBQ0UsZUFBZTtFQUNqQjs7QUFFRjs7O0FBR0E7OzJCQUUyQjs7QUFFM0I7O0VBRUU7SUFDRSxpQkFBaUI7RUFDbkI7O0VBRUE7SUFDRSxhQUFhO0VBQ2Y7O0VBRUE7SUFDRSxlQUFlO0lBQ2YsZ0JBQWdCO0VBQ2xCOztFQUVBO0lBQ0UsVUFBVTtFQUNaOztFQUVBO0lBQ0Usc0JBQXNCO0VBQ3hCOztFQUVBOztJQUVFLFdBQVc7RUFDYjs7RUFFQTtJQUNFLGlCQUFpQjtFQUNuQjs7QUFFRlwiLFwic291cmNlc0NvbnRlbnRcIjpbXCIvKiA9PT09PT09PT09PT09PT09PT09PT09PT09XFxuICBUQUJMRVQgKG1heC13aWR0aDogOTAwcHgpXFxuPT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xcblxcbkBtZWRpYSAobWF4LXdpZHRoOiA5MDBweCkge1xcblxcbiAgLm1haW4tY29udGVudCB7XFxuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMjAwcHggMWZyO1xcbiAgfVxcblxcbiAgLm1haW4taGVhZGVyIHtcXG4gICAgcGFkZGluZzogMnJlbTtcXG4gIH1cXG5cXG4gIC5tYWluLWFzaWRlLW5hdiB7XFxuICAgIHBhZGRpbmc6IDFyZW0gLjVyZW07XFxuICB9XFxuXFxuICAudGFzay1zZWN0aW9uIHtcXG4gICAgd2lkdGg6IDg1JTtcXG4gIH1cXG5cXG4gIC5wcm9qZWN0LWl0ZW0ge1xcbiAgICBnYXA6IC41cmVtO1xcbiAgfVxcblxcbiAgLmJ1dHRvbi1uYXYge1xcbiAgICB3aWR0aDogMTEwcHg7XFxuICB9XFxuXFxufVxcblxcblxcbi8qID09PT09PT09PT09PT09PT09PT09PT09PT1cXG4gIE1PQklMRSAobWF4LXdpZHRoOiA2MDBweClcXG49PT09PT09PT09PT09PT09PT09PT09PT09ICovXFxuXFxuQG1lZGlhIChtYXgtd2lkdGg6IDYwMHB4KSB7XFxuXFxuICAubWFpbi1jb250ZW50IHtcXG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7XFxuICAgIGdyaWQtdGVtcGxhdGUtcm93czogYXV0byBhdXRvIDFmcjtcXG4gIH1cXG5cXG4gIC5tYWluLWhlYWRlciB7XFxuICAgIGdyaWQtY29sdW1uOiAxO1xcbiAgICBwYWRkaW5nOiAxLjVyZW07XFxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcXG4gIH1cXG5cXG4gIC5oZWFkZXItdGl0bGUge1xcbiAgICBmb250LXNpemU6IDEuNXJlbTtcXG4gIH1cXG5cXG4gIC5tYWluLWFzaWRlLW5hdiB7XFxuICAgIGdyaWQtY29sdW1uOiAxO1xcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xcbiAgICBmbGV4LXdyYXA6IHdyYXA7XFxuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xcbiAgICBnYXA6IC41cmVtO1xcbiAgICBwYWRkaW5nOiAxcmVtO1xcbiAgfVxcblxcbiAgLm1haW4tYXNpZGUtbmF2IGgxIHtcXG4gICAgd2lkdGg6IDEwMCU7XFxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcXG4gICAgbWFyZ2luOiAuNXJlbSAwO1xcbiAgfVxcblxcbiAgLmJ1dHRvbi1uYXYge1xcbiAgICB3aWR0aDogYXV0bztcXG4gICAgbWluLXdpZHRoOiA5MHB4O1xcbiAgICBwYWRkaW5nOiAuNXJlbTtcXG4gICAgZm9udC1zaXplOiAuOXJlbTtcXG4gIH1cXG5cXG4gIC5wcm9qZWN0LWxpc3Qge1xcbiAgICB3aWR0aDogMTAwJTtcXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXG4gIH1cXG5cXG4gIC5wcm9qZWN0LWl0ZW0ge1xcbiAgICB3aWR0aDogOTAlO1xcbiAgICBtYXgtd2lkdGg6IDI1MHB4O1xcbiAgICBnYXA6IC41cmVtO1xcbiAgfVxcblxcbiAgLnByb2plY3QtYnV0dG9uIHtcXG4gICAgd2lkdGg6IGF1dG87XFxuICAgIHRleHQtYWxpZ246IGxlZnQ7XFxuICB9XFxuXFxuICAuZGVsZXRlLXByb2plY3Qge1xcbiAgICBwYWRkaW5nOiA1cHggMTBweDtcXG4gIH1cXG5cXG4gIC5idXR0b24tcHJvamVjdCB7XFxuICAgIHdpZHRoOiAxNTBweDtcXG4gICAgcGFkZGluZzogLjVyZW07XFxuICB9XFxuXFxuICAucHJvamVjdC1uYW1lIHtcXG4gICAgd2lkdGg6IDEwMCU7XFxuICB9XFxuXFxuICAuaW5wdXQtcHJvamVjdC1uYW1lIHtcXG4gICAgd2lkdGg6IDkwJTtcXG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xcbiAgfVxcblxcbiAgLm1haW4ge1xcbiAgICBncmlkLWNvbHVtbjogMTtcXG4gICAgbWluLWhlaWdodDogMTAwdmg7XFxuICB9XFxuXFxuICAudGFzay1zZWN0aW9uIHtcXG4gICAgd2lkdGg6IDkwJTtcXG4gICAgbWFyZ2luOiAycmVtIGF1dG87XFxuICB9XFxuXFxuICAudGl0bGUtc2VjdGlvbiB7XFxuICAgIHdpZHRoOiAxMDAlO1xcbiAgfVxcblxcbiAgLmZvcm0tdGFzayB7XFxuICAgIHdpZHRoOiAxMDAlO1xcbiAgfVxcblxcbiAgLnRhc2staXRlbSB7XFxuICAgIGZsZXgtd3JhcDogd3JhcDtcXG4gICAgZ2FwOiAxMHB4O1xcbiAgICBwYWRkaW5nOiAxMHB4O1xcbiAgfVxcblxcbiAgLnRhc2staXRlbSBoMyB7XFxuICAgIGZvbnQtc2l6ZTogMXJlbTtcXG4gIH1cXG5cXG4gIC50YXNrLWl0ZW0gcCB7XFxuICAgIHdpZHRoOiAxMDAlO1xcbiAgICBvdmVyZmxvdy13cmFwOiBhbnl3aGVyZTtcXG4gIH1cXG5cXG4gIC50YXNrLXByaW9yaXR5IHtcXG4gICAgZm9udC1zaXplOiAxMXB4O1xcbiAgfVxcblxcbn1cXG5cXG5cXG4vKiA9PT09PT09PT09PT09PT09PT09PT09PT09XFxuICBTTUFMTCBNT0JJTEUgKG1heC13aWR0aDogMzgwcHgpXFxuPT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xcblxcbkBtZWRpYSAobWF4LXdpZHRoOiAzODBweCkge1xcblxcbiAgLmhlYWRlci10aXRsZSB7XFxuICAgIGZvbnQtc2l6ZTogMS4ycmVtO1xcbiAgfVxcblxcbiAgLm1haW4taGVhZGVyIHtcXG4gICAgcGFkZGluZzogMXJlbTtcXG4gIH1cXG5cXG4gIC5idXR0b24tbmF2IHtcXG4gICAgbWluLXdpZHRoOiA3NXB4O1xcbiAgICBmb250LXNpemU6IC44cmVtO1xcbiAgfVxcblxcbiAgLnRhc2stc2VjdGlvbiB7XFxuICAgIHdpZHRoOiA5NSU7XFxuICB9XFxuXFxuICAuZGF0ZS10YXNrIHtcXG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcXG4gIH1cXG5cXG4gIC5kYXRlLXRhc2sgaW5wdXQsXFxuICAuZGF0ZS10YXNrIHNlbGVjdCB7XFxuICAgIHdpZHRoOiAxMDAlO1xcbiAgfVxcblxcbiAgLnRhc2staXRlbSB7XFxuICAgIGZvbnQtc2l6ZTogLjg1cmVtO1xcbiAgfVxcblxcbn1cXG5cIl0sXCJzb3VyY2VSb290XCI6XCJcIn1dKTtcbi8vIEV4cG9ydHNcbmV4cG9ydCBkZWZhdWx0IF9fX0NTU19MT0FERVJfRVhQT1JUX19fO1xuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9
//# sourceURL=webpack-internal:///179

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


function deleteProject(projectId) {
    const data = loadData();

    data.projects = data.projects.filter(
        project => project.id !== projectId
    );

    // Remove the project's saved tasks too
    delete data.tasks[projectId];

    saveData(data);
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

  function renderProject(project) {

  const projectItem = document.createElement('div');
  const projectButton = document.createElement('button');
  const deleteButton = document.createElement('button');

  projectItem.classList.add('project-item');

  // Project title button
  projectButton.type = 'button';
  projectButton.classList.add('button-nav', 'project-button');

  projectButton.textContent = project.title;
  projectButton.dataset.page = 'Project';
  projectButton.dataset.projectId = project.id;

  // Delete button
  deleteButton.type = 'button';
  deleteButton.classList.add('delete-project');
  deleteButton.textContent = '×';

  deleteButton.addEventListener('click', () => {

    const confirmDelete = confirm(\`Delete "\${project.title}"?\`);

    if (!confirmDelete) return;

    deleteProject(project.id);

    projectItem.remove();
  });

  projectItem.append(projectButton, deleteButton);

  projectList.append(projectItem);
}

// Display saved projects
const savedData = loadData();

savedData.projects.forEach(project => {
  renderProject(project);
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

renderProject(newProject);


      divProjectName.remove();
      btnAddProject.style.display = 'block';
    });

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUMzQjs7QUFFQTs7QUFFQTtBQUNBO0FBQ0EsTUFBTSxRQUFRO0FBQ2Q7QUFDQSxHQUFHOzs7QUFHSDtBQUNBOztBQUVBLHVCQUF1QixRQUFRO0FBQy9COztBQUVBO0FBQ0E7O0FBRUEscUJBQXFCLFFBQVE7QUFDN0I7QUFDQSxRQUFRLFFBQVE7QUFDaEI7QUFDQSxHQUFHOztBQUVIO0FBQ0E7O0FBRUEsUUFBUSxPQUFPO0FBQ2Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7O0FBRVQ7O0FBRUE7QUFDQTs7QUFFQSxTQUFTO0FBQ1QsS0FBSztBQUNMLEM7O0FDcFFrRDs7QUFFM0M7QUFDUDtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFFBQVEsY0FBYztBQUN0Qjs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsUUFBUSxjQUFjO0FBQ3RCO0FBQ0E7QUFDQTtBQUNBLEdBQUc7O0FBRUg7QUFDQTs7QUFFQSxDOztBQ3RFQTtBQUMwQjs7O0FBRzFCO0FBQ0E7O0FBRUE7QUFDQSxXQUFXLGVBQWU7QUFDZ0I7QUFDYzs7QUFFeEQsUUFBUSw0QkFBNEIsRUFBRSxHQUFHOztBQUV6QyxVQUFVIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5qZWN0U3R5bGVzSW50b1N0eWxlVGFnLmpzPzJkYmEiLCJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0QnlTZWxlY3Rvci5qcz9iMjE0Iiwid2VicGFjazovL3RvZG8tbGlzdC8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luc2VydFN0eWxlRWxlbWVudC5qcz9kZTZjIiwid2VicGFjazovL3RvZG8tbGlzdC8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3NldEF0dHJpYnV0ZXNXaXRob3V0QXR0cmlidXRlcy5qcz9kZGNlIiwid2VicGFjazovL3RvZG8tbGlzdC8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL3N0eWxlRG9tQVBJLmpzP2U0NzkiLCJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVUYWdUcmFuc2Zvcm0uanM/MWRkZSIsIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9zcmMvc3R5bGUvbWFpbi5jc3M/ODMzMSIsIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9zcmMvY29tcG9uZW50cy9sb2NhbC1zdG9yYWdlLmpzP2ZjMzUiLCJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL2NvbXBvbmVudHMvZG9tLmpzPzNlMDgiLCJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL2NvbXBvbmVudHMvdGFza3MtbW9kYWwuanM/NDU4MCIsIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9zcmMvY29tcG9uZW50cy9uYXZpZ2F0aW9uLmpzPzlkNDkiLCJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL2luZGV4LmpzPzZlZTciXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc3RyaWN0XCI7XG5cbnZhciBzdHlsZXNJbkRPTSA9IFtdO1xuZnVuY3Rpb24gZ2V0SW5kZXhCeUlkZW50aWZpZXIoaWRlbnRpZmllcikge1xuICB2YXIgcmVzdWx0ID0gLTE7XG4gIGZvciAodmFyIGkgPSAwOyBpIDwgc3R5bGVzSW5ET00ubGVuZ3RoOyBpKyspIHtcbiAgICBpZiAoc3R5bGVzSW5ET01baV0uaWRlbnRpZmllciA9PT0gaWRlbnRpZmllcikge1xuICAgICAgcmVzdWx0ID0gaTtcbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuICByZXR1cm4gcmVzdWx0O1xufVxuZnVuY3Rpb24gbW9kdWxlc1RvRG9tKGxpc3QsIG9wdGlvbnMpIHtcbiAgdmFyIGlkQ291bnRNYXAgPSB7fTtcbiAgdmFyIGlkZW50aWZpZXJzID0gW107XG4gIGZvciAodmFyIGkgPSAwOyBpIDwgbGlzdC5sZW5ndGg7IGkrKykge1xuICAgIHZhciBpdGVtID0gbGlzdFtpXTtcbiAgICB2YXIgaWQgPSBvcHRpb25zLmJhc2UgPyBpdGVtWzBdICsgb3B0aW9ucy5iYXNlIDogaXRlbVswXTtcbiAgICB2YXIgY291bnQgPSBpZENvdW50TWFwW2lkXSB8fCAwO1xuICAgIHZhciBpZGVudGlmaWVyID0gXCJcIi5jb25jYXQoaWQsIFwiIFwiKS5jb25jYXQoY291bnQpO1xuICAgIGlkQ291bnRNYXBbaWRdID0gY291bnQgKyAxO1xuICAgIHZhciBpbmRleEJ5SWRlbnRpZmllciA9IGdldEluZGV4QnlJZGVudGlmaWVyKGlkZW50aWZpZXIpO1xuICAgIHZhciBvYmogPSB7XG4gICAgICBjc3M6IGl0ZW1bMV0sXG4gICAgICBtZWRpYTogaXRlbVsyXSxcbiAgICAgIHNvdXJjZU1hcDogaXRlbVszXSxcbiAgICAgIHN1cHBvcnRzOiBpdGVtWzRdLFxuICAgICAgbGF5ZXI6IGl0ZW1bNV1cbiAgICB9O1xuICAgIGlmIChpbmRleEJ5SWRlbnRpZmllciAhPT0gLTEpIHtcbiAgICAgIHN0eWxlc0luRE9NW2luZGV4QnlJZGVudGlmaWVyXS5yZWZlcmVuY2VzKys7XG4gICAgICBzdHlsZXNJbkRPTVtpbmRleEJ5SWRlbnRpZmllcl0udXBkYXRlcihvYmopO1xuICAgIH0gZWxzZSB7XG4gICAgICB2YXIgdXBkYXRlciA9IGFkZEVsZW1lbnRTdHlsZShvYmosIG9wdGlvbnMpO1xuICAgICAgb3B0aW9ucy5ieUluZGV4ID0gaTtcbiAgICAgIHN0eWxlc0luRE9NLnNwbGljZShpLCAwLCB7XG4gICAgICAgIGlkZW50aWZpZXI6IGlkZW50aWZpZXIsXG4gICAgICAgIHVwZGF0ZXI6IHVwZGF0ZXIsXG4gICAgICAgIHJlZmVyZW5jZXM6IDFcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZGVudGlmaWVycy5wdXNoKGlkZW50aWZpZXIpO1xuICB9XG4gIHJldHVybiBpZGVudGlmaWVycztcbn1cbmZ1bmN0aW9uIGFkZEVsZW1lbnRTdHlsZShvYmosIG9wdGlvbnMpIHtcbiAgdmFyIGFwaSA9IG9wdGlvbnMuZG9tQVBJKG9wdGlvbnMpO1xuICBhcGkudXBkYXRlKG9iaik7XG4gIHZhciB1cGRhdGVyID0gZnVuY3Rpb24gdXBkYXRlcihuZXdPYmopIHtcbiAgICBpZiAobmV3T2JqKSB7XG4gICAgICBpZiAobmV3T2JqLmNzcyA9PT0gb2JqLmNzcyAmJiBuZXdPYmoubWVkaWEgPT09IG9iai5tZWRpYSAmJiBuZXdPYmouc291cmNlTWFwID09PSBvYmouc291cmNlTWFwICYmIG5ld09iai5zdXBwb3J0cyA9PT0gb2JqLnN1cHBvcnRzICYmIG5ld09iai5sYXllciA9PT0gb2JqLmxheWVyKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGFwaS51cGRhdGUob2JqID0gbmV3T2JqKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYXBpLnJlbW92ZSgpO1xuICAgIH1cbiAgfTtcbiAgcmV0dXJuIHVwZGF0ZXI7XG59XG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChsaXN0LCBvcHRpb25zKSB7XG4gIG9wdGlvbnMgPSBvcHRpb25zIHx8IHt9O1xuICBsaXN0ID0gbGlzdCB8fCBbXTtcbiAgdmFyIGxhc3RJZGVudGlmaWVycyA9IG1vZHVsZXNUb0RvbShsaXN0LCBvcHRpb25zKTtcbiAgcmV0dXJuIGZ1bmN0aW9uIHVwZGF0ZShuZXdMaXN0KSB7XG4gICAgbmV3TGlzdCA9IG5ld0xpc3QgfHwgW107XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBsYXN0SWRlbnRpZmllcnMubGVuZ3RoOyBpKyspIHtcbiAgICAgIHZhciBpZGVudGlmaWVyID0gbGFzdElkZW50aWZpZXJzW2ldO1xuICAgICAgdmFyIGluZGV4ID0gZ2V0SW5kZXhCeUlkZW50aWZpZXIoaWRlbnRpZmllcik7XG4gICAgICBzdHlsZXNJbkRPTVtpbmRleF0ucmVmZXJlbmNlcy0tO1xuICAgIH1cbiAgICB2YXIgbmV3TGFzdElkZW50aWZpZXJzID0gbW9kdWxlc1RvRG9tKG5ld0xpc3QsIG9wdGlvbnMpO1xuICAgIGZvciAodmFyIF9pID0gMDsgX2kgPCBsYXN0SWRlbnRpZmllcnMubGVuZ3RoOyBfaSsrKSB7XG4gICAgICB2YXIgX2lkZW50aWZpZXIgPSBsYXN0SWRlbnRpZmllcnNbX2ldO1xuICAgICAgdmFyIF9pbmRleCA9IGdldEluZGV4QnlJZGVudGlmaWVyKF9pZGVudGlmaWVyKTtcbiAgICAgIGlmIChzdHlsZXNJbkRPTVtfaW5kZXhdLnJlZmVyZW5jZXMgPT09IDApIHtcbiAgICAgICAgc3R5bGVzSW5ET01bX2luZGV4XS51cGRhdGVyKCk7XG4gICAgICAgIHN0eWxlc0luRE9NLnNwbGljZShfaW5kZXgsIDEpO1xuICAgICAgfVxuICAgIH1cbiAgICBsYXN0SWRlbnRpZmllcnMgPSBuZXdMYXN0SWRlbnRpZmllcnM7XG4gIH07XG59OyIsIlwidXNlIHN0cmljdFwiO1xuXG52YXIgbWVtbyA9IHt9O1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGdldFRhcmdldCh0YXJnZXQpIHtcbiAgaWYgKHR5cGVvZiBtZW1vW3RhcmdldF0gPT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICB2YXIgc3R5bGVUYXJnZXQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKHRhcmdldCk7XG5cbiAgICAvLyBTcGVjaWFsIGNhc2UgdG8gcmV0dXJuIGhlYWQgb2YgaWZyYW1lIGluc3RlYWQgb2YgaWZyYW1lIGl0c2VsZlxuICAgIGlmICh3aW5kb3cuSFRNTElGcmFtZUVsZW1lbnQgJiYgc3R5bGVUYXJnZXQgaW5zdGFuY2VvZiB3aW5kb3cuSFRNTElGcmFtZUVsZW1lbnQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIC8vIFRoaXMgd2lsbCB0aHJvdyBhbiBleGNlcHRpb24gaWYgYWNjZXNzIHRvIGlmcmFtZSBpcyBibG9ja2VkXG4gICAgICAgIC8vIGR1ZSB0byBjcm9zcy1vcmlnaW4gcmVzdHJpY3Rpb25zXG4gICAgICAgIHN0eWxlVGFyZ2V0ID0gc3R5bGVUYXJnZXQuY29udGVudERvY3VtZW50LmhlYWQ7XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIC8vIGlzdGFuYnVsIGlnbm9yZSBuZXh0XG4gICAgICAgIHN0eWxlVGFyZ2V0ID0gbnVsbDtcbiAgICAgIH1cbiAgICB9XG4gICAgbWVtb1t0YXJnZXRdID0gc3R5bGVUYXJnZXQ7XG4gIH1cbiAgcmV0dXJuIG1lbW9bdGFyZ2V0XTtcbn1cblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBpbnNlcnRCeVNlbGVjdG9yKGluc2VydCwgc3R5bGUpIHtcbiAgdmFyIHRhcmdldCA9IGdldFRhcmdldChpbnNlcnQpO1xuICBpZiAoIXRhcmdldCkge1xuICAgIHRocm93IG5ldyBFcnJvcihcIkNvdWxkbid0IGZpbmQgYSBzdHlsZSB0YXJnZXQuIFRoaXMgcHJvYmFibHkgbWVhbnMgdGhhdCB0aGUgdmFsdWUgZm9yIHRoZSAnaW5zZXJ0JyBwYXJhbWV0ZXIgaXMgaW52YWxpZC5cIik7XG4gIH1cbiAgdGFyZ2V0LmFwcGVuZENoaWxkKHN0eWxlKTtcbn1cbm1vZHVsZS5leHBvcnRzID0gaW5zZXJ0QnlTZWxlY3RvcjsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBpbnNlcnRTdHlsZUVsZW1lbnQob3B0aW9ucykge1xuICB2YXIgZWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzdHlsZVwiKTtcbiAgb3B0aW9ucy5zZXRBdHRyaWJ1dGVzKGVsZW1lbnQsIG9wdGlvbnMuYXR0cmlidXRlcyk7XG4gIG9wdGlvbnMuaW5zZXJ0KGVsZW1lbnQsIG9wdGlvbnMub3B0aW9ucyk7XG4gIHJldHVybiBlbGVtZW50O1xufVxubW9kdWxlLmV4cG9ydHMgPSBpbnNlcnRTdHlsZUVsZW1lbnQ7IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gc2V0QXR0cmlidXRlc1dpdGhvdXRBdHRyaWJ1dGVzKHN0eWxlRWxlbWVudCkge1xuICB2YXIgbm9uY2UgPSB0eXBlb2YgX193ZWJwYWNrX25vbmNlX18gIT09IFwidW5kZWZpbmVkXCIgPyBfX3dlYnBhY2tfbm9uY2VfXyA6IG51bGw7XG4gIGlmIChub25jZSkge1xuICAgIHN0eWxlRWxlbWVudC5zZXRBdHRyaWJ1dGUoXCJub25jZVwiLCBub25jZSk7XG4gIH1cbn1cbm1vZHVsZS5leHBvcnRzID0gc2V0QXR0cmlidXRlc1dpdGhvdXRBdHRyaWJ1dGVzOyIsIlwidXNlIHN0cmljdFwiO1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGFwcGx5KHN0eWxlRWxlbWVudCwgb3B0aW9ucywgb2JqKSB7XG4gIHZhciBjc3MgPSBcIlwiO1xuICBpZiAob2JqLnN1cHBvcnRzKSB7XG4gICAgY3NzICs9IFwiQHN1cHBvcnRzIChcIi5jb25jYXQob2JqLnN1cHBvcnRzLCBcIikge1wiKTtcbiAgfVxuICBpZiAob2JqLm1lZGlhKSB7XG4gICAgY3NzICs9IFwiQG1lZGlhIFwiLmNvbmNhdChvYmoubWVkaWEsIFwiIHtcIik7XG4gIH1cbiAgdmFyIG5lZWRMYXllciA9IHR5cGVvZiBvYmoubGF5ZXIgIT09IFwidW5kZWZpbmVkXCI7XG4gIGlmIChuZWVkTGF5ZXIpIHtcbiAgICBjc3MgKz0gXCJAbGF5ZXJcIi5jb25jYXQob2JqLmxheWVyLmxlbmd0aCA+IDAgPyBcIiBcIi5jb25jYXQob2JqLmxheWVyKSA6IFwiXCIsIFwiIHtcIik7XG4gIH1cbiAgY3NzICs9IG9iai5jc3M7XG4gIGlmIChuZWVkTGF5ZXIpIHtcbiAgICBjc3MgKz0gXCJ9XCI7XG4gIH1cbiAgaWYgKG9iai5tZWRpYSkge1xuICAgIGNzcyArPSBcIn1cIjtcbiAgfVxuICBpZiAob2JqLnN1cHBvcnRzKSB7XG4gICAgY3NzICs9IFwifVwiO1xuICB9XG4gIHZhciBzb3VyY2VNYXAgPSBvYmouc291cmNlTWFwO1xuICBpZiAoc291cmNlTWFwICYmIHR5cGVvZiBidG9hICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgY3NzICs9IFwiXFxuLyojIHNvdXJjZU1hcHBpbmdVUkw9ZGF0YTphcHBsaWNhdGlvbi9qc29uO2Jhc2U2NCxcIi5jb25jYXQoYnRvYSh1bmVzY2FwZShlbmNvZGVVUklDb21wb25lbnQoSlNPTi5zdHJpbmdpZnkoc291cmNlTWFwKSkpKSwgXCIgKi9cIik7XG4gIH1cblxuICAvLyBGb3Igb2xkIElFXG4gIC8qIGlzdGFuYnVsIGlnbm9yZSBpZiAgKi9cbiAgb3B0aW9ucy5zdHlsZVRhZ1RyYW5zZm9ybShjc3MsIHN0eWxlRWxlbWVudCwgb3B0aW9ucy5vcHRpb25zKTtcbn1cbmZ1bmN0aW9uIHJlbW92ZVN0eWxlRWxlbWVudChzdHlsZUVsZW1lbnQpIHtcbiAgLy8gaXN0YW5idWwgaWdub3JlIGlmXG4gIGlmIChzdHlsZUVsZW1lbnQucGFyZW50Tm9kZSA9PT0gbnVsbCkge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBzdHlsZUVsZW1lbnQucGFyZW50Tm9kZS5yZW1vdmVDaGlsZChzdHlsZUVsZW1lbnQpO1xufVxuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGRvbUFQSShvcHRpb25zKSB7XG4gIGlmICh0eXBlb2YgZG9jdW1lbnQgPT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICByZXR1cm4ge1xuICAgICAgdXBkYXRlOiBmdW5jdGlvbiB1cGRhdGUoKSB7fSxcbiAgICAgIHJlbW92ZTogZnVuY3Rpb24gcmVtb3ZlKCkge31cbiAgICB9O1xuICB9XG4gIHZhciBzdHlsZUVsZW1lbnQgPSBvcHRpb25zLmluc2VydFN0eWxlRWxlbWVudChvcHRpb25zKTtcbiAgcmV0dXJuIHtcbiAgICB1cGRhdGU6IGZ1bmN0aW9uIHVwZGF0ZShvYmopIHtcbiAgICAgIGFwcGx5KHN0eWxlRWxlbWVudCwgb3B0aW9ucywgb2JqKTtcbiAgICB9LFxuICAgIHJlbW92ZTogZnVuY3Rpb24gcmVtb3ZlKCkge1xuICAgICAgcmVtb3ZlU3R5bGVFbGVtZW50KHN0eWxlRWxlbWVudCk7XG4gICAgfVxuICB9O1xufVxubW9kdWxlLmV4cG9ydHMgPSBkb21BUEk7IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gc3R5bGVUYWdUcmFuc2Zvcm0oY3NzLCBzdHlsZUVsZW1lbnQpIHtcbiAgaWYgKHN0eWxlRWxlbWVudC5zdHlsZVNoZWV0KSB7XG4gICAgc3R5bGVFbGVtZW50LnN0eWxlU2hlZXQuY3NzVGV4dCA9IGNzcztcbiAgfSBlbHNlIHtcbiAgICB3aGlsZSAoc3R5bGVFbGVtZW50LmZpcnN0Q2hpbGQpIHtcbiAgICAgIHN0eWxlRWxlbWVudC5yZW1vdmVDaGlsZChzdHlsZUVsZW1lbnQuZmlyc3RDaGlsZCk7XG4gICAgfVxuICAgIHN0eWxlRWxlbWVudC5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVUZXh0Tm9kZShjc3MpKTtcbiAgfVxufVxubW9kdWxlLmV4cG9ydHMgPSBzdHlsZVRhZ1RyYW5zZm9ybTsiLCJcbiAgICAgIGltcG9ydCBBUEkgZnJvbSBcIiEuLi8uLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbmplY3RTdHlsZXNJbnRvU3R5bGVUYWcuanNcIjtcbiAgICAgIGltcG9ydCBkb21BUEkgZnJvbSBcIiEuLi8uLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZURvbUFQSS5qc1wiO1xuICAgICAgaW1wb3J0IGluc2VydEZuIGZyb20gXCIhLi4vLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0QnlTZWxlY3Rvci5qc1wiO1xuICAgICAgaW1wb3J0IHNldEF0dHJpYnV0ZXMgZnJvbSBcIiEuLi8uLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXMuanNcIjtcbiAgICAgIGltcG9ydCBpbnNlcnRTdHlsZUVsZW1lbnQgZnJvbSBcIiEuLi8uLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRTdHlsZUVsZW1lbnQuanNcIjtcbiAgICAgIGltcG9ydCBzdHlsZVRhZ1RyYW5zZm9ybUZuIGZyb20gXCIhLi4vLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVUYWdUcmFuc2Zvcm0uanNcIjtcbiAgICAgIGltcG9ydCBjb250ZW50LCAqIGFzIG5hbWVkRXhwb3J0IGZyb20gXCIhIS4uLy4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4vbWFpbi5jc3NcIjtcbiAgICAgIFxuICAgICAgXG5cbnZhciBvcHRpb25zID0ge307XG5cbm9wdGlvbnMuc3R5bGVUYWdUcmFuc2Zvcm0gPSBzdHlsZVRhZ1RyYW5zZm9ybUZuO1xub3B0aW9ucy5zZXRBdHRyaWJ1dGVzID0gc2V0QXR0cmlidXRlcztcbm9wdGlvbnMuaW5zZXJ0ID0gaW5zZXJ0Rm4uYmluZChudWxsLCBcImhlYWRcIik7XG5vcHRpb25zLmRvbUFQSSA9IGRvbUFQSTtcbm9wdGlvbnMuaW5zZXJ0U3R5bGVFbGVtZW50ID0gaW5zZXJ0U3R5bGVFbGVtZW50O1xuXG52YXIgdXBkYXRlID0gQVBJKGNvbnRlbnQsIG9wdGlvbnMpO1xuXG5cblxuZXhwb3J0ICogZnJvbSBcIiEhLi4vLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9janMuanMhLi9tYWluLmNzc1wiO1xuICAgICAgIGV4cG9ydCBkZWZhdWx0IGNvbnRlbnQgJiYgY29udGVudC5sb2NhbHMgPyBjb250ZW50LmxvY2FscyA6IHVuZGVmaW5lZDtcbiIsImNvbnN0IFNUT1JBR0VfS0VZID0gJ3RvZG8tbGlzdC1kYXRhJztcblxuZXhwb3J0IGZ1bmN0aW9uIGxvYWREYXRhKCl7XG4gICAgY29uc3QgZGF0YSA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKFNUT1JBR0VfS0VZKTtcblxuICAgIHJldHVybiBkYXRhID8gSlNPTi5wYXJzZShkYXRhKSA6IHtcbiAgICAgICAgcHJvamVjdHM6IFtdLFxuICAgICAgICB0YXNrczoge1xuICAgICAgICAgICAgaW5ib3g6IFtdXG4gICAgICAgIH1cbiAgICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2F2ZURhdGEoZGF0YSl7XG4gICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oU1RPUkFHRV9LRVksIEpTT04uc3RyaW5naWZ5KGRhdGEpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkZFByb2plY3QocHJvamVjdCl7XG4gICAgY29uc3QgZGF0YSA9IGxvYWREYXRhKCk7XG5cbiAgICBkYXRhLnByb2plY3RzLnB1c2gocHJvamVjdCk7XG5cbiAgICBzYXZlRGF0YShkYXRhKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkZFRhc2sobGlzdElkLCB0YXNrKXtcbiAgICBjb25zdCBkYXRhID0gbG9hZERhdGEoKTtcblxuICAgIGlmICghZGF0YS50YXNrc1tsaXN0SWRdKSB7XG4gICAgICAgIGRhdGEudGFza3NbbGlzdElkXSA9IFtdO1xuICAgIH1cblxuICAgIGRhdGEudGFza3NbbGlzdElkXS5wdXNoKHRhc2spO1xuXG4gICAgc2F2ZURhdGEoZGF0YSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRUYXNrcyhsaXN0SWQpe1xuICAgIGNvbnN0IGRhdGEgPSBsb2FkRGF0YSgpO1xuXG4gICAgcmV0dXJuIGRhdGEudGFza3NbbGlzdElkXSB8fCBbXTtcbn1cblxuXG5leHBvcnQgZnVuY3Rpb24gZGVsZXRlUHJvamVjdChwcm9qZWN0SWQpIHtcbiAgICBjb25zdCBkYXRhID0gbG9hZERhdGEoKTtcblxuICAgIGRhdGEucHJvamVjdHMgPSBkYXRhLnByb2plY3RzLmZpbHRlcihcbiAgICAgICAgcHJvamVjdCA9PiBwcm9qZWN0LmlkICE9PSBwcm9qZWN0SWRcbiAgICApO1xuXG4gICAgLy8gUmVtb3ZlIHRoZSBwcm9qZWN0J3Mgc2F2ZWQgdGFza3MgdG9vXG4gICAgZGVsZXRlIGRhdGEudGFza3NbcHJvamVjdElkXTtcblxuICAgIHNhdmVEYXRhKGRhdGEpO1xufSIsImltcG9ydCB7IGxvYWREYXRhLCBhZGRQcm9qZWN0LCBkZWxldGVQcm9qZWN0IH0gZnJvbSAnLi9sb2NhbC1zdG9yYWdlLmpzJztcblxuZXhwb3J0IGZ1bmN0aW9uIGRvbSgpIHtcbiAgY29uc3QgbWFpbkNvbnRlbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWFpbi1jb250ZW50Jyk7XG5cbiAgY29uc3QgbWFpbkhlYWRlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2hlYWRlcicpO1xuICBjb25zdCBoZWFkZXJUaXRsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2gxJyk7XG5cbiAgY29uc3QgbWFpbkFzaWRlTmF2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYXNpZGUnKTtcbiAgY29uc3QgdGl0bGVQcm9qZWN0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaDEnKTtcbiAgY29uc3QgYnRuQWRkUHJvamVjdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuXG4gIGNvbnN0IHByb2plY3RMaXN0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG5cbiAgY29uc3QgYnV0dG9uc05hdiA9IFtcbiAgICB7IG5hbWU6ICdJbmJveCcgfSxcbiAgICB7IG5hbWU6ICdUb2RheScgfSxcbiAgICB7IG5hbWU6ICdUaGlzIFdlZWsnIH1cbiAgXTtcblxuICBjb25zdCBtYWluID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnbWFpbicpO1xuICBjb25zdCB0YXNrU2VjdGlvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NlY3Rpb24nKTtcblxuICBtYWluSGVhZGVyLmNsYXNzTGlzdC5hZGQoJ21haW4taGVhZGVyJyk7XG4gIG1haW5IZWFkZXIuYXBwZW5kKGhlYWRlclRpdGxlKTtcblxuICBoZWFkZXJUaXRsZS5jbGFzc0xpc3QuYWRkKCdoZWFkZXItdGl0bGUnKTtcbiAgaGVhZGVyVGl0bGUudGV4dENvbnRlbnQgPSAnVG9kbyBMaXN0IGZvciBldmVyeSB0YXNrJztcblxuICBtYWluQXNpZGVOYXYuY2xhc3NMaXN0LmFkZCgnbWFpbi1hc2lkZS1uYXYnKTtcblxuICBidXR0b25zTmF2LmZvckVhY2goaXRlbSA9PiB7XG4gICAgY29uc3QgYnV0dG9uTmF2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG5cbiAgICBidXR0b25OYXYudHlwZSA9ICdidXR0b24nO1xuICAgIGJ1dHRvbk5hdi5jbGFzc0xpc3QuYWRkKCdidXR0b24tbmF2Jyk7XG4gICAgYnV0dG9uTmF2LnRleHRDb250ZW50ID0gaXRlbS5uYW1lO1xuICAgIGJ1dHRvbk5hdi5kYXRhc2V0LnBhZ2UgPSBpdGVtLm5hbWU7XG5cbiAgICBtYWluQXNpZGVOYXYuYXBwZW5kKGJ1dHRvbk5hdik7XG4gIH0pO1xuXG4gIHRpdGxlUHJvamVjdC50ZXh0Q29udGVudCA9ICdQcm9qZWN0IExpc3QnO1xuXG4gIHByb2plY3RMaXN0LmNsYXNzTGlzdC5hZGQoJ3Byb2plY3QtbGlzdCcpO1xuXG4gIGZ1bmN0aW9uIHJlbmRlclByb2plY3QocHJvamVjdCkge1xuXG4gIGNvbnN0IHByb2plY3RJdGVtID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gIGNvbnN0IHByb2plY3RCdXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgY29uc3QgZGVsZXRlQnV0dG9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG5cbiAgcHJvamVjdEl0ZW0uY2xhc3NMaXN0LmFkZCgncHJvamVjdC1pdGVtJyk7XG5cbiAgLy8gUHJvamVjdCB0aXRsZSBidXR0b25cbiAgcHJvamVjdEJ1dHRvbi50eXBlID0gJ2J1dHRvbic7XG4gIHByb2plY3RCdXR0b24uY2xhc3NMaXN0LmFkZCgnYnV0dG9uLW5hdicsICdwcm9qZWN0LWJ1dHRvbicpO1xuXG4gIHByb2plY3RCdXR0b24udGV4dENvbnRlbnQgPSBwcm9qZWN0LnRpdGxlO1xuICBwcm9qZWN0QnV0dG9uLmRhdGFzZXQucGFnZSA9ICdQcm9qZWN0JztcbiAgcHJvamVjdEJ1dHRvbi5kYXRhc2V0LnByb2plY3RJZCA9IHByb2plY3QuaWQ7XG5cbiAgLy8gRGVsZXRlIGJ1dHRvblxuICBkZWxldGVCdXR0b24udHlwZSA9ICdidXR0b24nO1xuICBkZWxldGVCdXR0b24uY2xhc3NMaXN0LmFkZCgnZGVsZXRlLXByb2plY3QnKTtcbiAgZGVsZXRlQnV0dG9uLnRleHRDb250ZW50ID0gJ8OXJztcblxuICBkZWxldGVCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG5cbiAgICBjb25zdCBjb25maXJtRGVsZXRlID0gY29uZmlybShgRGVsZXRlIFwiJHtwcm9qZWN0LnRpdGxlfVwiP2ApO1xuXG4gICAgaWYgKCFjb25maXJtRGVsZXRlKSByZXR1cm47XG5cbiAgICBkZWxldGVQcm9qZWN0KHByb2plY3QuaWQpO1xuXG4gICAgcHJvamVjdEl0ZW0ucmVtb3ZlKCk7XG4gIH0pO1xuXG4gIHByb2plY3RJdGVtLmFwcGVuZChwcm9qZWN0QnV0dG9uLCBkZWxldGVCdXR0b24pO1xuXG4gIHByb2plY3RMaXN0LmFwcGVuZChwcm9qZWN0SXRlbSk7XG59XG5cbi8vIERpc3BsYXkgc2F2ZWQgcHJvamVjdHNcbmNvbnN0IHNhdmVkRGF0YSA9IGxvYWREYXRhKCk7XG5cbnNhdmVkRGF0YS5wcm9qZWN0cy5mb3JFYWNoKHByb2plY3QgPT4ge1xuICByZW5kZXJQcm9qZWN0KHByb2plY3QpO1xufSk7XG5cblxuXG4gIGJ0bkFkZFByb2plY3QudHlwZSA9ICdidXR0b24nO1xuICBidG5BZGRQcm9qZWN0LnRleHRDb250ZW50ID0gJysgQWRkIGEgcHJvamVjdCc7XG4gIGJ0bkFkZFByb2plY3QuY2xhc3NMaXN0LmFkZCgnYnV0dG9uLXByb2plY3QnKTtcblxuICBidG5BZGRQcm9qZWN0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuXG4gICAgYnRuQWRkUHJvamVjdC5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuXG4gICAgY29uc3QgZGl2UHJvamVjdE5hbWUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBjb25zdCBpbnB1dFByb2plY3ROYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtcbiAgICBjb25zdCBwcm9qZWN0QWRkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgY29uc3QgcHJvamVjdENhbmNlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuXG4gICAgZGl2UHJvamVjdE5hbWUuY2xhc3NMaXN0LmFkZCgncHJvamVjdC1uYW1lJyk7XG4gICAgaW5wdXRQcm9qZWN0TmFtZS5jbGFzc0xpc3QuYWRkKCdpbnB1dC1wcm9qZWN0LW5hbWUnKTtcblxuICAgIHByb2plY3RBZGQuY2xhc3NMaXN0LmFkZCgncHJvamVjdC1hZGQnKTtcbiAgICBwcm9qZWN0Q2FuY2VsLmNsYXNzTGlzdC5hZGQoJ3Byb2plY3QtY2FuY2VsJyk7XG5cbiAgICBpbnB1dFByb2plY3ROYW1lLnBsYWNlaG9sZGVyID0gJ0lucHV0IHByb2plY3QgdGl0bGUnO1xuXG4gICAgcHJvamVjdEFkZC50ZXh0Q29udGVudCA9ICdBZGQnO1xuICAgIHByb2plY3RDYW5jZWwudGV4dENvbnRlbnQgPSAnQ2FuY2VsJztcblxuICAgIHByb2plY3RBZGQudHlwZSA9ICdidXR0b24nO1xuICAgIHByb2plY3RDYW5jZWwudHlwZSA9ICdidXR0b24nO1xuXG4gICAgZGl2UHJvamVjdE5hbWUuYXBwZW5kKFxuICAgICAgaW5wdXRQcm9qZWN0TmFtZSxcbiAgICAgIHByb2plY3RBZGQsXG4gICAgICBwcm9qZWN0Q2FuY2VsXG4gICAgKTtcblxuICAgIG1haW5Bc2lkZU5hdi5hcHBlbmQoZGl2UHJvamVjdE5hbWUpO1xuXG4gICAgXG4gICAgcHJvamVjdEFkZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcblxuICAgICAgY29uc3QgcHJvamVjdFRpdGxlID0gaW5wdXRQcm9qZWN0TmFtZS52YWx1ZS50cmltKCk7XG5cbiAgICAgIGlmKCFwcm9qZWN0VGl0bGUpe1xuICAgICAgICBhbGVydCgnUGxlYXNlIGVudGVyIGEgcHJvamVjdCB0aXRsZSEnKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBuZXdQcm9qZWN0ID0ge1xuICAgICAgICBpZDogY3J5cHRvLnJhbmRvbVVVSUQoKSxcbiAgICAgICAgdGl0bGU6IHByb2plY3RUaXRsZVxuICAgICAgfTtcblxuICAgICAgYWRkUHJvamVjdChuZXdQcm9qZWN0KTtcblxucmVuZGVyUHJvamVjdChuZXdQcm9qZWN0KTtcblxuXG4gICAgICBkaXZQcm9qZWN0TmFtZS5yZW1vdmUoKTtcbiAgICAgIGJ0bkFkZFByb2plY3Quc3R5bGUuZGlzcGxheSA9ICdibG9jayc7XG4gICAgfSk7XG5cbiAgICBwcm9qZWN0Q2FuY2VsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZGl2UHJvamVjdE5hbWUucmVtb3ZlKCk7XG4gICAgICBidG5BZGRQcm9qZWN0LnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xuICAgIH0pO1xuXG4gIH0pO1xuXG4gIG1haW5Bc2lkZU5hdi5hcHBlbmQodGl0bGVQcm9qZWN0LCBwcm9qZWN0TGlzdCwgYnRuQWRkUHJvamVjdCk7XG5cbiAgbWFpbi5hcHBlbmQodGFza1NlY3Rpb24pO1xuXG4gIG1haW4uY2xhc3NMaXN0LmFkZCgnbWFpbicpO1xuICB0YXNrU2VjdGlvbi5jbGFzc0xpc3QuYWRkKCd0YXNrLXNlY3Rpb24nKTtcblxuICBtYWluQ29udGVudC5hcHBlbmQobWFpbkhlYWRlciwgbWFpbkFzaWRlTmF2LCBtYWluKTtcblxuICByZXR1cm4ge1xuICAgIG1haW5Bc2lkZU5hdixcbiAgICB0YXNrU2VjdGlvblxuICB9O1xufVxuIiwiaW1wb3J0IHsgYWRkVGFzaywgZ2V0VGFza3MsIGxvYWREYXRhLCBzYXZlRGF0YSB9IGZyb20gJy4vbG9jYWwtc3RvcmFnZS5qcyc7XG5cblxuZnVuY3Rpb24gZGlzcGxheVRhc2sodGFzaywgdGFza0xpc3QpIHtcblxuICBcblxuICAgIGNvbnN0IHRhc2tJdGVtID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgdGFza0l0ZW0uY2xhc3NMaXN0LmFkZCgndGFzay1pdGVtJyk7XG5cbiAgICBjb25zdCBjaGVja2JveCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2lucHV0Jyk7XG4gICAgY2hlY2tib3gudHlwZSA9ICdjaGVja2JveCc7XG4gICAgY2hlY2tib3guY2xhc3NMaXN0LmFkZCgndGFzay1jb21wbGV0ZScpO1xuICAgIGNoZWNrYm94LmNoZWNrZWQgPSB0YXNrLmNvbXBsZXRlZCB8fCBmYWxzZTtcblxuICAgIGNvbnN0IHRpdGxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaDMnKTtcbiAgICB0aXRsZS50ZXh0Q29udGVudCA9IHRhc2sudGl0bGU7XG5cbiAgICBjb25zdCBkZXNjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgncCcpO1xuICAgIGRlc2MudGV4dENvbnRlbnQgPSB0YXNrLmRlc2NyaXB0aW9uO1xuXG4gICAgY29uc3QgZHVlRGF0ZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NtYWxsJyk7XG4gICAgZHVlRGF0ZS50ZXh0Q29udGVudCA9IHRhc2suZGF0ZSA/IGBEdWU6ICR7dGFzay5kYXRlfWAgOiAnJztcblxuICAgIGNvbnN0IHByaW9yaXR5ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgIHByaW9yaXR5LnRleHRDb250ZW50ID0gdGFzay5wcmlvcml0eS50b1VwcGVyQ2FzZSgpO1xuXG4gICAgY29uc3QgY29sb3JzID0ge1xuICAgICAgICBsb3c6ICcjMDBiODJiZGEnLFxuICAgICAgICBtZWRpdW06ICcjZmZhOTA4YzYnLFxuICAgICAgICBoaWdoOiAnI2QzMDAxMmNiJ1xuICAgIH07XG5cbiAgICBwcmlvcml0eS5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPSBjb2xvcnNbdGFzay5wcmlvcml0eV07XG4gICAgcHJpb3JpdHkuY2xhc3NMaXN0LmFkZCgndGFzay1wcmlvcml0eScpO1xuXG4gICAgICBjb25zdCBkZWxldGVCdXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGRlbGV0ZUJ1dHRvbi50ZXh0Q29udGVudCA9ICfDlyc7XG4gICAgICBkZWxldGVCdXR0b24udHlwZSA9ICdidXR0b24nO1xuICAgICAgZGVsZXRlQnV0dG9uLmNsYXNzTGlzdC5hZGQoJ2RlbGV0ZS10YXNrJyk7XG5cbiAgICAgIGRlbGV0ZUJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBsb2FkRGF0YSgpO1xuICAgICAgY29uc3QgbGlzdElkID0gdGFza0xpc3QuZGF0YXNldC5saXN0SWQ7XG5cbiAgICAgIGNvbnN0IHNhdmVkVGFza3MgPSBkYXRhLnRhc2tzW2xpc3RJZF07XG4gICAgICBjb25zdCBpbmRleCA9IEFycmF5LmZyb20odGFza0xpc3QuY2hpbGRyZW4pLmluZGV4T2YodGFza0l0ZW0pO1xuXG4gICAgICBzYXZlZFRhc2tzLnNwbGljZShpbmRleCwgMSk7XG5cbiAgICAgIHNhdmVEYXRhKGRhdGEpO1xuICAgICAgdGFza0l0ZW0ucmVtb3ZlKCk7XG4gIH0pO1xuXG5cbiAgICBpZiAoY2hlY2tib3guY2hlY2tlZCkge1xuICAgICAgICB0YXNrSXRlbS5jbGFzc0xpc3QuYWRkKCdjb21wbGV0ZWQnKTtcbiAgICB9XG5cbiAgICBjaGVja2JveC5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCAoKSA9PiB7XG4gICAgICAgIHRhc2tJdGVtLmNsYXNzTGlzdC50b2dnbGUoJ2NvbXBsZXRlZCcsIGNoZWNrYm94LmNoZWNrZWQpO1xuXG4gICAgICAgIGNvbnN0IHNhdmVkVGFza3MgPSBnZXRUYXNrcyh0YXNrTGlzdC5kYXRhc2V0Lmxpc3RJZCk7XG4gICAgICAgIGNvbnN0IGluZGV4ID0gQXJyYXkuZnJvbSh0YXNrTGlzdC5jaGlsZHJlbikuaW5kZXhPZih0YXNrSXRlbSk7XG5cbiAgICAgICAgaWYgKHNhdmVkVGFza3NbaW5kZXhdKSB7XG4gICAgICAgICAgICBzYXZlZFRhc2tzW2luZGV4XS5jb21wbGV0ZWQgPSBjaGVja2JveC5jaGVja2VkO1xuXG4gICAgICAgICAgICAvLyBVcGRhdGUgc2F2ZWQgdGFzayBkYXRhXG4gICAgICAgICAgICBjb25zdCBkYXRhID0gbG9hZERhdGEoKTtcbiAgICAgICAgICAgIGRhdGEudGFza3NbdGFza0xpc3QuZGF0YXNldC5saXN0SWRdID0gc2F2ZWRUYXNrcztcbiAgICAgICAgICAgIHNhdmVEYXRhKGRhdGEpO1xuICAgICAgICB9XG4gICAgfSk7XG5cbiAgICB0YXNrSXRlbS5hcHBlbmQoY2hlY2tib3gsIHRpdGxlLCBkZXNjLCBkdWVEYXRlLCBwcmlvcml0eSwgZGVsZXRlQnV0dG9uKTtcblxuICAgIHRhc2tMaXN0LmFwcGVuZCh0YXNrSXRlbSk7XG59XG5cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVRhc2tGb3JtKGJ0bkFkZFRhc2tJbmJveCwgdGFza0xpc3QsIHRhc2tTZWN0aW9uLCBsaXN0SWQgPSAnaW5ib3gnKXtcblxuICAgIHRhc2tMaXN0LmRhdGFzZXQubGlzdElkID0gbGlzdElkO1xuXG4gICAgZ2V0VGFza3MobGlzdElkKS5mb3JFYWNoKHRhc2sgPT4ge1xuICAgICAgZGlzcGxheVRhc2sodGFzaywgdGFza0xpc3QpO1xuICAgIH0pO1xuXG4gICAgYnRuQWRkVGFza0luYm94LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGV2ZW50KSA9PiB7XG5cbiAgICBidG5BZGRUYXNrSW5ib3guc3R5bGUuZGlzcGxheSA9ICdub25lJztcblxuXG4gICAgICBjb25zdCBmb3JtID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZm9ybScpO1xuICAgICAgY29uc3QgYnRuVGFza05hbWUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdpbnB1dCcpO1xuICAgICAgY29uc3QgZGVzY3JpcHRpb24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCd0ZXh0YXJlYScpO1xuXG4gICAgICBjb25zdCBkaXZEYXRlVGFzayA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY29uc3QgZGF0ZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2lucHV0Jyk7XG5cbiAgICAgIGNvbnN0IGJ0bkFkZENhbmNlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY29uc3QgYnRuQWRkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBjb25zdCBidG5DYW5jZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIFxuICAgICAgY29uc3QgdGFza0x2bCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NlbGVjdCcpO1xuICAgICAgY29uc3Qgb3B0aW9ucyA9IFtcbiAgICAgICAgJ0Nob29zZSBsZXZlbCB0YXNrJyxcbiAgICAgICAgJ0xvdycsICdNZWRpdW0nLCAnSGlnaCdcbiAgICAgIF07XG5cbiAgICAgIGZvcm0uY2xhc3NMaXN0LmFkZCgnZm9ybS10YXNrJyk7XG5cbiAgICAgIGJ0blRhc2tOYW1lLmNsYXNzTGlzdC5hZGQoJ2J0bi10YXNrLW5hbWUnKTtcbiAgICAgIGRlc2NyaXB0aW9uLmNsYXNzTGlzdC5hZGQoJ2Rlc2NyaXB0aW9uJyk7XG4gICAgICBkaXZEYXRlVGFzay5jbGFzc0xpc3QuYWRkKCdkYXRlLXRhc2snKTtcblxuICAgICAgYnRuVGFza05hbWUucGxhY2Vob2xkZXIgPSAnVGFzayBOYW1lJztcbiAgICAgIGRlc2NyaXB0aW9uLnBsYWNlaG9sZGVyID0gJ0Rlc2NyaXB0aW9uIChvcHRpb25hbCknO1xuICAgICAgZGF0ZS50eXBlID0gJ2RhdGUnO1xuXG4gICAgICBjb25zdCBjb2xvcnMgPXtcbiAgICAgICAgbG93OiAnIzAwYjgyYmRhJyxcbiAgICAgICAgbWVkaXVtOiAnI2ZmYTkwOGM2JyxcbiAgICAgICAgaGlnaDogJyNkMzAwMTJjYidcbiAgICAgIH07XG5cbiAgICAgIG9wdGlvbnMuZm9yRWFjaCgob3B0aW9uLCBpbmRleCkgPT4ge1xuICAgICAgICBjb25zdCBvcHRpb25FbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnb3B0aW9uJyk7XG5cbiAgICAgICAgb3B0aW9uRWxlbWVudC50ZXh0Q29udGVudCA9IG9wdGlvbjtcbiAgICAgICAgb3B0aW9uRWxlbWVudC52YWx1ZSA9IGluZGV4ID09PSAwID8gJycgOiBvcHRpb24udG9Mb3dlckNhc2UoKTtcblxuICAgICAgICBpZihpbmRleCA9PT0gMCl7XG4gICAgICAgICAgb3B0aW9uRWxlbWVudC5kaXNhYmxlZCA9IHRydWU7XG4gICAgICAgICAgb3B0aW9uRWxlbWVudC5zZWxlY3RlZCA9IHRydWU7XG4gICAgICAgIH1cblxuICAgICAgICBpZihvcHRpb25FbGVtZW50LnZhbHVlKXtcbiAgICAgICAgICBvcHRpb25FbGVtZW50LnN0eWxlLmJhY2tncm91bmRDb2xvciA9IGNvbG9yc1tvcHRpb25FbGVtZW50LnZhbHVlXTtcbiAgICAgICAgfVxuXG4gICAgICB0YXNrTHZsLmFwcGVuZENoaWxkKG9wdGlvbkVsZW1lbnQpO1xuICAgIH0pO1xuXG4gICAgdGFza0x2bC5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCAoKSA9PiB7XG4gICAgICB0YXNrTHZsLnN0eWxlLmJhY2tncm91bmRDb2xvciA9IGNvbG9yc1t0YXNrTHZsLnZhbHVlXSB8fCAnJztcbiAgICB9KTtcblxuICAgICAgYnRuQWRkQ2FuY2VsLmNsYXNzTGlzdC5hZGQoJ2J0bi1hZGQtY2FuY2VsJyk7XG5cbiAgICAgIGJ0bkFkZC50ZXh0Q29udGVudCA9ICdBZGQnO1xuICAgICAgYnRuQWRkLmNsYXNzTGlzdC5hZGQoJ2J0bi1hZGQnKTtcbiAgICAgIFxuICAgICAgYnRuQ2FuY2VsLnRleHRDb250ZW50ID0gJ0NhbmNlbCc7XG4gICAgICBidG5DYW5jZWwuY2xhc3NMaXN0LmFkZCgnYnRuLWNhbmNlbCcpO1xuXG4gICAgICBmb3JtLmFwcGVuZChidG5UYXNrTmFtZSwgZGVzY3JpcHRpb24sIGRpdkRhdGVUYXNrLCBidG5BZGRDYW5jZWwpO1xuICAgICAgZGl2RGF0ZVRhc2suYXBwZW5kKGRhdGUsIHRhc2tMdmwpO1xuICAgICAgYnRuQWRkQ2FuY2VsLmFwcGVuZChidG5BZGQsIGJ0bkNhbmNlbCk7XG5cbiAgICAgIGJ0bkNhbmNlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChldmVudCkgPT4ge1xuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgICAgIGZvcm0ucmVtb3ZlKCk7XG4gICAgICAgIGJ0bkFkZFRhc2tJbmJveC5zdHlsZS5kaXNwbGF5ID0gJ2Jsb2NrJztcbiAgICAgIH0pO1xuICAgICAgXG4gICAgICB0YXNrU2VjdGlvbi5hcHBlbmRDaGlsZChmb3JtKTtcblxuICAgICAgYnRuQWRkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGV2ZW50KSA9PiB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgICAgIGNvbnN0IHRhc2tUaXRsZSA9IGJ0blRhc2tOYW1lLnZhbHVlLnRyaW0oKTtcbiAgICAgICAgY29uc3QgdGFza0Rlc2NyaXB0aW9uID0gZGVzY3JpcHRpb24udmFsdWUudHJpbSgpO1xuICAgICAgICBjb25zdCB0YXNrRGF0ZSA9IGRhdGUudmFsdWU7XG4gICAgICAgIGNvbnN0IHRhc2tQcmlvcml0eSA9IHRhc2tMdmwudmFsdWU7XG5cbiAgICAgICAgaWYoIXRhc2tUaXRsZSl7XG4gICAgICAgICAgYWxlcnQoJ1BsZWFzZSBlbnRlciBhIHRhc2sgbmFtZSEnKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZighdGFza1ByaW9yaXR5KXtcbiAgICAgICAgICBhbGVydCgnUGxlYXNlIGNob29zZSBhIHRhc2sgcHJpb3JpdHkhJyk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgICBjb25zdCB0YXNrSXRlbSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICAgIHRhc2tJdGVtLmNsYXNzTGlzdC5hZGQoJ3Rhc2staXRlbScpO1xuICAgICAgICAgIFxuICAgICAgICAgIGNvbnN0IGNoZWNrYm94ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtcbiAgICAgICAgICBjaGVja2JveC50eXBlID0gJ2NoZWNrYm94JztcbiAgICAgICAgICBjaGVja2JveC5jbGFzc0xpc3QuYWRkKCd0YXNrLWNvbXBsZXRlJyk7XG5cbiAgICAgICAgICBjb25zdCB0aXRsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2gzJyk7XG4gICAgICAgICAgdGl0bGUudGV4dENvbnRlbnQgPSB0YXNrVGl0bGU7XG5cbiAgICAgICAgICBjb25zdCBkZXNjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgncCcpO1xuICAgICAgICAgIGRlc2MudGV4dENvbnRlbnQgPSB0YXNrRGVzY3JpcHRpb247XG5cbiAgICAgICAgICBjb25zdCBkdWVEYXRlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc21hbGwnKTtcbiAgICAgICAgICBkdWVEYXRlLnRleHRDb250ZW50ID0gdGFza0RhdGUgPyBgRHVlOiAke3Rhc2tEYXRlfWAgOiAnJztcblxuICAgICAgICAgIGNvbnN0IHByaW9yaXR5ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICAgIHByaW9yaXR5LnRleHRDb250ZW50ID0gdGFza1ByaW9yaXR5LnRvVXBwZXJDYXNlKCk7XG4gICAgICAgICAgcHJpb3JpdHkuc3R5bGUuYmFja2dyb3VuZENvbG9yID0gY29sb3JzW3Rhc2tQcmlvcml0eV07XG4gICAgICAgICAgcHJpb3JpdHkuY2xhc3NMaXN0LmFkZCgndGFzay1wcmlvcml0eScpO1xuXG4gICAgICAgICAgY29uc3QgZGVsZXRlQnV0dG9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgICAgZGVsZXRlQnV0dG9uLnRleHRDb250ZW50ID0gJ8OXJztcbiAgICAgICAgICBkZWxldGVCdXR0b24udHlwZSA9ICdidXR0b24nO1xuICAgICAgICAgIGRlbGV0ZUJ1dHRvbi5jbGFzc0xpc3QuYWRkKCdkZWxldGUtdGFzaycpO1xuXG4gICAgICBkZWxldGVCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gbG9hZERhdGEoKTtcbiAgICAgIGNvbnN0IHNhdmVkVGFza3MgPSBkYXRhLnRhc2tzW2xpc3RJZF07XG5cbiAgICAgIGNvbnN0IGluZGV4ID0gQXJyYXkuZnJvbSh0YXNrTGlzdC5jaGlsZHJlbikuaW5kZXhPZih0YXNrSXRlbSk7XG5cbiAgICAgIHNhdmVkVGFza3Muc3BsaWNlKGluZGV4LCAxKTtcbiAgICAgIGFsZXJ0KCdTdXJlIHRvIGRlbGV0ZSBpdD8nKTtcbiAgICAgIHNhdmVEYXRhKGRhdGEpO1xuICAgICAgdGFza0l0ZW0ucmVtb3ZlKCk7XG4gIH0pO1xuXG5cbiAgICAgICAgY2hlY2tib3guYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKCkgPT4ge1xuICAgIHRhc2tJdGVtLmNsYXNzTGlzdC50b2dnbGUoJ2NvbXBsZXRlZCcsIGNoZWNrYm94LmNoZWNrZWQpO1xuXG4gICAgY29uc3Qgc2F2ZWRUYXNrcyA9IGdldFRhc2tzKGxpc3RJZCk7XG4gICAgY29uc3QgaW5kZXggPSBBcnJheS5mcm9tKHRhc2tMaXN0LmNoaWxkcmVuKS5pbmRleE9mKHRhc2tJdGVtKTtcblxuICAgIGlmIChzYXZlZFRhc2tzW2luZGV4XSkge1xuICAgICAgICBzYXZlZFRhc2tzW2luZGV4XS5jb21wbGV0ZWQgPSBjaGVja2JveC5jaGVja2VkO1xuXG4gICAgICAgIGNvbnN0IGRhdGEgPSBsb2FkRGF0YSgpO1xuICAgICAgICBkYXRhLnRhc2tzW2xpc3RJZF0gPSBzYXZlZFRhc2tzO1xuICAgICAgICBzYXZlRGF0YShkYXRhKTtcbiAgICB9XG4gIH0pO1xuXG4gICAgICBcbiAgICAgICAgICB0YXNrSXRlbS5hcHBlbmQoY2hlY2tib3gsIHRpdGxlLCBkZXNjLCBkdWVEYXRlLCBwcmlvcml0eSwgZGVsZXRlQnV0dG9uKTtcblxuICAgICAgICBhZGRUYXNrKGxpc3RJZCwge1xuICAgICAgICAgIHRpdGxlOiB0YXNrVGl0bGUsXG4gICAgICAgICAgZGVzY3JpcHRpb246IHRhc2tEZXNjcmlwdGlvbixcbiAgICAgICAgICBkYXRlOiB0YXNrRGF0ZSxcbiAgICAgICAgICBwcmlvcml0eTogdGFza1ByaW9yaXR5LFxuICAgICAgICAgIGNvbXBsZXRlZDogZmFsc2VcbiAgICAgICAgfSk7XG5cbiAgICAgICAgICB0YXNrTGlzdC5hcHBlbmQodGFza0l0ZW0pO1xuXG4gICAgICAgICAgZm9ybS5yZW1vdmUoKTtcbiAgICAgICAgICBidG5BZGRUYXNrSW5ib3guc3R5bGUuZGlzcGxheSA9ICdibG9jayc7XG5cbiAgICAgICAgfSk7XG4gICAgfSk7XG59IiwiaW1wb3J0IHsgY3JlYXRlVGFza0Zvcm0gfSBmcm9tICcuL3Rhc2tzLW1vZGFsLmpzJztcblxuZXhwb3J0IGZ1bmN0aW9uIG5hdmlnYXRpb24obWFpbkFzaWRlTmF2LCB0YXNrU2VjdGlvbil7XG4gIFxuICBtYWluQXNpZGVOYXYuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZXZlbnQpID0+IHtcblxuICAgIGNvbnN0IGJ1dHRvbiA9IGV2ZW50LnRhcmdldC5jbG9zZXN0KCcuYnV0dG9uLW5hdicpO1xuICAgICAgaWYoIWJ1dHRvbilcbiAgICAgICAgICByZXR1cm47XG4gICAgICBjb25zdCBwYWdlID0gYnV0dG9uLmRhdGFzZXQucGFnZTtcbiAgICAgIGNvbnN0IGhlYWRpbmcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdoMScpO1xuICAgICAgdGFza1NlY3Rpb24uaW5uZXJIVE1MID0gJyc7XG5cbiAgICAgIHN3aXRjaChwYWdlKXtcbiAgICAgICAgY2FzZSAnSW5ib3gnOlxuICAgICAgICBjb25zdCBidG5BZGRUYXNrSW5ib3ggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuQWRkVGFza0luYm94LnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgXG4gICAgICAgIGhlYWRpbmcuY2xhc3NMaXN0LmFkZCgndGl0bGUtc2VjdGlvbicpO1xuICAgICAgICBoZWFkaW5nLnRleHRDb250ZW50ID0gcGFnZTtcbiAgICAgICAgXG4gICAgICAgIGJ0bkFkZFRhc2tJbmJveC5jbGFzc0xpc3QuYWRkKCdidG4tYWRkLXRhc2snKTtcbiAgICAgICAgYnRuQWRkVGFza0luYm94LnRleHRDb250ZW50ID0gJ0FERCBUQVNLJztcbiAgICAgICAgXG4gICAgICAgIGNvbnN0IHRhc2tMaXN0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIHRhc2tMaXN0LmNsYXNzTGlzdC5hZGQoJ3Rhc2stbGlzdCcpO1xuICAgICAgICBcbiAgICAgICAgdGFza1NlY3Rpb24uYXBwZW5kKGhlYWRpbmcsIGJ0bkFkZFRhc2tJbmJveCwgdGFza0xpc3QpO1xuICAgICAgICBcbiAgICAgICAgY3JlYXRlVGFza0Zvcm0oYnRuQWRkVGFza0luYm94LCB0YXNrTGlzdCwgdGFza1NlY3Rpb24pO1xuICAgICAgICBicmVhaztcblxuICAgICAgICBjYXNlICdUb2RheSc6XG4gICAgICAgIGhlYWRpbmcuY2xhc3NMaXN0LmFkZCgndGl0bGUtc2VjdGlvbicpO1xuICAgICAgICBoZWFkaW5nLnRleHRDb250ZW50ID0gcGFnZTtcbiAgICAgICAgdGFza1NlY3Rpb24uYXBwZW5kKGhlYWRpbmcpO1xuICAgICAgICBicmVhaztcblxuICAgICAgICBjYXNlICdUaGlzIFdlZWsnOlxuICAgICAgICBoZWFkaW5nLmNsYXNzTGlzdC5hZGQoJ3RpdGxlLXNlY3Rpb24nKTtcbiAgICAgICAgaGVhZGluZy50ZXh0Q29udGVudCA9IHBhZ2U7XG4gICAgICAgIHRhc2tTZWN0aW9uLmFwcGVuZChoZWFkaW5nKTtcbiAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgY2FzZSAnUHJvamVjdCc6IHtcbiAgICAgICAgY29uc3QgcHJvamVjdElkID0gYnV0dG9uLmRhdGFzZXQucHJvamVjdElkO1xuICAgICAgICBjb25zdCBwcm9qZWN0VGl0bGUgPSBidXR0b24udGV4dENvbnRlbnQ7XG5cbiAgICAgICAgaGVhZGluZy5jbGFzc0xpc3QuYWRkKCd0aXRsZS1zZWN0aW9uJyk7XG4gICAgICAgIGhlYWRpbmcudGV4dENvbnRlbnQgPSBwcm9qZWN0VGl0bGU7XG5cbiAgICAgICAgY29uc3QgYnRuQWRkVGFzayA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICBidG5BZGRUYXNrLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgYnRuQWRkVGFzay5jbGFzc0xpc3QuYWRkKCdidG4tYWRkLXRhc2snKTtcbiAgICAgICAgYnRuQWRkVGFzay50ZXh0Q29udGVudCA9ICdBREQgVEFTSyc7XG5cbiAgICAgICAgY29uc3QgdGFza0xpc3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgdGFza0xpc3QuY2xhc3NMaXN0LmFkZCgndGFzay1saXN0Jyk7XG5cbiAgICAgICAgdGFza1NlY3Rpb24uYXBwZW5kKGhlYWRpbmcsIGJ0bkFkZFRhc2ssIHRhc2tMaXN0KTtcbiAgICAgICAgXG4gICAgICAgIGNyZWF0ZVRhc2tGb3JtKGJ0bkFkZFRhc2ssIHRhc2tMaXN0LCB0YXNrU2VjdGlvbiwgcHJvamVjdElkKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuICB9KTtcblxuICBjb25zdCBpbmJveEJ1dHRvbiA9IG1haW5Bc2lkZU5hdi5xdWVyeVNlbGVjdG9yKCdbZGF0YS1wYWdlPVwiSW5ib3hcIl0nKTtcbiAgaW5ib3hCdXR0b24uY2xpY2soKTtcblxufSIsIi8vICAgICAgQ1NTXG5pbXBvcnQgJy4vc3R5bGUvbWFpbi5jc3MnO1xuXG5cbi8vICAgICAgSFRNTFxuLy9pbXBvcnQgbmFtZWZpbGVIVE1MIGZyb20gJy4vcGFnZXMvbmF2YmFyLmh0bWwnO1xuXG4vLyAgICAgIEpTXG4vL2ltcG9ydCB7IGNyZWF0ZU5hdkJhciB9IGZyb20gJy4vY29tcG9uZW50cy9uYXZiYXIuanMnO1xuaW1wb3J0IHsgZG9tIH0gZnJvbSAnLi9jb21wb25lbnRzL2RvbS5qcyc7XG5pbXBvcnQgeyBuYXZpZ2F0aW9uIH0gZnJvbSAnLi9jb21wb25lbnRzL25hdmlnYXRpb24uanMnO1xuXG5jb25zdCB7IG1haW5Bc2lkZU5hdiwgdGFza1NlY3Rpb24gfSA9IGRvbSgpO1xuXG5uYXZpZ2F0aW9uKG1haW5Bc2lkZU5hdiwgdGFza1NlY3Rpb24pOyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==
//# sourceURL=webpack-internal:///969

}`)}},__webpack_module_cache__={};function __webpack_require__(n){var t=__webpack_module_cache__[n];if(t!==undefined)return t.exports;var c=__webpack_module_cache__[n]={id:n,exports:{}};return __webpack_modules__[n](c,c.exports,__webpack_require__),c.exports}__webpack_require__.n=n=>{var a=n&&n.__esModule?()=>n.default:()=>n;return __webpack_require__.d(a,{a}),a},__webpack_require__.cw=n=>{var t;return()=>{if(n){var c=n;n=0,t={exports:{}},c.call(t.exports,t,t.exports)}return t.exports}},__webpack_require__.d=(n,t)=>{if(Array.isArray(t)){for(var c=0;c<t.length;){var e=t[c++],B=t[c++],Q={enumerable:!0,[B?"get":"value"]:B||t[c++]};__webpack_require__.o(n,e)||Object.defineProperty(n,e,Q)}}else for(var e in t)__webpack_require__.o(t,e)&&!__webpack_require__.o(n,e)&&Object.defineProperty(n,e,{enumerable:!0,get:t[e]})},__webpack_require__.o=(n,t)=>Object.prototype.hasOwnProperty.call(n,t),__webpack_require__.nc=undefined;let __webpack_exports__=__webpack_require__(969)})();