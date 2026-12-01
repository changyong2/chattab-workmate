(function(root){
  const scenarios=root.WorkmateScenarios||(typeof module!=='undefined'?require('./survey-data.js'):null);
  const roles=[{id:'dev',name:'개발'},{id:'design',name:'디자인'},{id:'pm',name:'PO/PM'}];
  function questionFor(question,role,seed=0){const adapted={...question,...(scenarios[role]||scenarios.pm)[question.id]};return {...adapted,options:root.WorkmateAnswers.orderedOptions(adapted,seed),context:''};}
  const api={roles,questionFor};root.WorkmateRoles=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
