(function(root){
  // Prefix spreadsheet formula markers while preserving ordinary numeric cells.
  const cell=value=>{let text=String(value??'');if(typeof value!=='number'&&/^[\s]*[=+\-@]/.test(text))text="'"+text;return '"'+text.replace(/"/g,'""')+'"';};
  const csv=rows=>'\uFEFF'+rows.map(row=>row.map(cell).join(',')).join('\r\n');
  function namedCSV(people,W){const nums=[...W.questions,...W.funQuestions,...W.socialQuestions].map(q=>q.surveyNumber).sort((a,b)=>a-b);return csv([['닉네임','직군',...nums.map(n=>'Q'+n)],...people.filter(W.validProfile).map(p=>{const a=W.numberedAnswers(p);return [p.name,p.role,...nums.map(n=>a[n])];})]);}
  function teamCSV(report){const rows=[['문항','질문','생활 항목','선택지','선택 수','전체 응답자 수','비율(%)']];for(const q of report.questions){if(q.type==='text')continue;const add=(option,row='')=>rows.push([q.number,q.text,row,option.text,option.count,q.denominator,q.denominator?Math.round(option.count/q.denominator*100):0]);if(q.rows)q.rows.forEach(row=>row.options.forEach(o=>add(o,row.name)));else q.options.forEach(o=>add(o));}return csv(rows);}
  root.WorkmateExports={namedCSV,teamCSV};if(typeof module!=='undefined')module.exports=root.WorkmateExports;
})(typeof window==='undefined'?globalThis:window);
