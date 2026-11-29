(() => {
  const $ = selector => document.querySelector(selector);
  const themeButton = $('#theme-toggle');
  const savedTheme = localStorage.getItem('webExamTheme') || 'light';
  document.documentElement.dataset.theme = savedTheme;
  themeButton.textContent = savedTheme === 'dark' ? '☀️ Sáng' : '🌙 Tối';
  themeButton.onclick = () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem('webExamTheme', nextTheme);
    themeButton.textContent = nextTheme === 'dark' ? '☀️ Sáng' : '🌙 Tối';
  };  const weeks = window.WEB_QUIZ || [];
  const esc = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  for (const week of weeks) {
    const option = document.createElement('option'); option.value = week.week;
    option.textContent = `Tu\u1ea7n ${String(week.week).padStart(2,'0')} \u00b7 ${week.title}`;
    $('#exam-week').append(option);
  }
  const mcqPool=[], shortPool=[], essayPool=[];
  for (const week of weeks) {
    for (const q of week.mcq || []) mcqPool.push({type:'mcq',week:week.week,title:week.title,q:q.q,o:q.o,a:q.a,e:q.e});
    const extra=(window.WEB_EXTRA_MCQ||[]).find(item=>item.week===week.week);
    for (const q of extra?.items||[]) mcqPool.push({type:'mcq',week:week.week,title:week.title,q:q[0],o:q.slice(1,5),a:q[5],e:q[6]});
    for (const q of week.short||[]) shortPool.push({type:'short',week:week.week,title:week.title,q:q.q,a:q.a});
    for (const q of week.essay||[]) essayPool.push({type:'essay',week:week.week,title:week.title,q:q.q,a:q.model,rubric:q.rubric||[]});
  }
  const poolNote=()=>$('#pool-note').textContent=`Ng\u00e2n h\u00e0ng: ${mcqPool.length} tr\u1eafc nghi\u1ec7m, ${shortPool.length} short answer, ${essayPool.length} t\u1ef1 lu\u1eadn.`;
  poolNote();
  let round=[],answers=[],current=0,startedAt=0,timer;
  const mode=$('#exam-mode'), countSelect=$('#exam-count');
  function updateCounts(){
    const values=mode.value==='mixed'?[['50','50 c\u00e2u \u00b7 30 tr\u1eafc nghi\u1ec7m, 12 short answer, 8 t\u1ef1 lu\u1eadn'],['60','60 c\u00e2u \u00b7 36 tr\u1eafc nghi\u1ec7m, 14 short answer, 10 t\u1ef1 lu\u1eadn']]:[['20','20 c\u00e2u \u00b7 kho\u1ea3ng 15 ph\u00fat'],['50','50 c\u00e2u \u00b7 kho\u1ea3ng 35 ph\u00fat'],['100','100 c\u00e2u \u00b7 kho\u1ea3ng 70 ph\u00fat'],['120','To\u00e0n b\u1ed9 ng\u00e2n h\u00e0ng hi\u1ec7n c\u00f3']];
    countSelect.innerHTML=values.map(([value,label])=>`<option value="${value}">${label}</option>`).join('');
    $('#scope-control').classList.toggle('hidden',mode.value==='mixed');
  }
  mode.onchange=updateCounts;updateCounts();
  function shuffle(values){const result=[...values];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]]}return result}
  function renderQuestion(){
    const q=round[current];$('#q-count').textContent=`C\u00e2u ${current+1} / ${round.length} \u00b7 ${q.type==='mcq'?'Tr\u1eafc nghi\u1ec7m':q.type==='short'?'Short answer':'T\u1ef1 lu\u1eadn'} \u00b7 Tu\u1ea7n ${q.week}: ${q.title}`;
    $('#q-progress').style.width=`${current/round.length*100}%`;
    $('#q-text').textContent=q.q;
    if(q.type==='mcq'){
      $('#q-options').innerHTML=q.o.map((value,i)=>`<button type="button" data-i="${i}" class="${answers[current]===i?'chosen':''}">${String.fromCharCode(65+i)}. ${esc(value)}</button>`).join('');
      $('#q-options').classList.remove('hidden');$('#response-input').classList.add('hidden');
    }else{
      $('#q-options').innerHTML='';$('#q-options').classList.add('hidden');$('#response-input').classList.remove('hidden');
      const field=q.type==='short'?$('#short-input'):$('#essay-input');
      $('#short-input').classList.toggle('hidden',q.type!=='short');$('#essay-input').classList.toggle('hidden',q.type!=='essay');
      field.value=answers[current]||'';
    }
    $('#next').disabled=false;$('#next').textContent=current===round.length-1?'N\u1ed9p b\u00e0i \u2192':'C\u00e2u ti\u1ebfp theo \u2192';
  }
  function makeRound(){
    if(mode.value!=='mixed'){
      const week=$('#exam-week').value,candidates=week==='all'?mcqPool:mcqPool.filter(q=>q.week===Number(week));
      return shuffle(candidates).slice(0,Math.min(Number(countSelect.value),candidates.length));
    }
    const n=Number(countSelect.value),quotas=n===50?[30,12,8]:[36,14,10];
    const selected=[...shuffle(mcqPool).slice(0,quotas[0]),...shuffle(shortPool).slice(0,quotas[1]),...shuffle(essayPool).slice(0,quotas[2])];
    return shuffle(selected);
  }
  function startRound(){
    round=makeRound();if(!round.length)return;answers=[];current=0;startedAt=Date.now();
    $('#setup').classList.add('hidden');$('#result').classList.add('hidden');$('#exam').classList.remove('hidden');clearInterval(timer);
    timer=setInterval(()=>{const s=Math.floor((Date.now()-startedAt)/1000);$('#q-time').textContent=`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`},1000);renderQuestion();
  }
  $('#q-options').onclick=event=>{const button=event.target.closest('button[data-i]');if(!button)return;answers[current]=Number(button.dataset.i);$('#q-options').querySelectorAll('button').forEach(item=>item.classList.toggle('chosen',item===button))};
  $('#short-input').oninput=event=>answers[current]=event.target.value;
  $('#essay-input').oninput=event=>answers[current]=event.target.value;
  function norm(value){return String(value||'').trim().toLowerCase().replace(/\s+/g,'').replace(/[.,;:!?]/g,'')}
  function finishRound(){
    clearInterval(timer);
    const auto=round.filter(q=>q.type!=='essay');
    const correct=auto.reduce((total,q,index)=>{const i=round.indexOf(q),answer=answers[i];return total+(q.type==='mcq'?answer===q.a:norm(answer)===norm(q.a)?1:0)},0);
    $('#exam').classList.add('hidden');const result=$('#result');result.classList.remove('hidden');
    const essays=round.filter(q=>q.type==='essay').length;
    result.innerHTML=`<section class="result-summary"><div class="exam-label">K\u1ebeT QU\u1ea2 L\u01af\u1ee2T THI</div><div class="result-score">${correct} <span>/ ${auto.length}</span></div><p class="exam-lead">\u0110i\u1ec3m tr\u1eafc nghi\u1ec7m + short answer \u00b7 ${essays?`${essays} c\u00e2u t\u1ef1 lu\u1eadn t\u1ef1 \u0111\u1ed1i chi\u1ebfu rubric \u00b7 `:``}Th\u1eddi gian ${$('#q-time').textContent}</p><div class="result-actions"><button class="exam-button" id="retry">L\u00e0m l\u01b0\u1ee3t m\u1edbi</button><button class="secondary-button" id="home">V\u1ec1 trang ch\u1ee7</button></div></section><div class="review-heading"><div><span class="exam-label">XEM L\u1ea0I B\u00c0I L\u00c0M</span><h2>\u0110\u00e1p \u00e1n v\u00e0 gi\u1ea3i th\u00edch</h2></div><p><span class="legend-correct">\u25cf \u0110\u00e1p \u00e1n \u0111\u00fang</span><span class="legend-wrong">\u25cf L\u1ef1a ch\u1ecdn sai</span></p></div><div class="result-review-list">${round.map((q,index)=>{
      const answer=answers[index];let body='',state='answered-empty',status='Ch\u01b0a tr\u1ea3 l\u1eddi',explanation='';
      if(q.type==='mcq'){
        const right=answer===q.a;state=right?'answered-correct':answer==null?'answered-empty':'answered-wrong';status=right?'Ch\u00ednh x\u00e1c':answer==null?'Ch\u01b0a tr\u1ea3 l\u1eddi':'Ch\u01b0a ch\u00ednh x\u00e1c';
        body=`<div class="review-options">${q.o.map((value,i)=>`<div class="review-option${i===q.a?' is-correct':''}${i===answer&&i!==q.a?' is-wrong':''}"><span class="review-option-letter">${String.fromCharCode(65+i)}.</span><span class="review-option-text">${esc(value)}</span>${i===q.a?'<span class="review-option-badge">✓ Đáp án đúng</span>':i===answer?'<span class="review-option-badge">✕ Bạn đã chọn</span>':''}</div>`).join('')}</div>`;explanation=q.e||'';
      }else if(q.type==='short'){
        const right=norm(answer)===norm(q.a);state=right?'answered-correct':answer?'answered-wrong':'answered-empty';status=right?'Ch\u00ednh x\u00e1c':answer?'Ch\u01b0a ch\u00ednh x\u00e1c':'Ch\u01b0a tr\u1ea3 l\u1eddi';
        const modelAnswer=String(q.a ?? q.answer ?? 'Chưa có đáp án mẫu');
        body=`<div class="review-explanation ${right?'answer-correct':answer?'answer-wrong':''}"><strong>${answer?'Câu trả lời của bạn':'Bỏ trống'}</strong><p>${esc(answer||'—')}</p><div class="short-answer-key"><span>ĐÁP ÁN MẪU · SHORT ANSWER</span><strong>${esc(modelAnswer)}</strong></div></div>`;
      }else{
        state='answered-empty';status='T\u1ef1 \u0111\u00e1nh gi\u00e1';
        body=`<div class="review-explanation"><strong>B\u00e0i l\u00e0m c\u1ee7a b\u1ea1n</strong><pre>${esc(answer||'Ch\u01b0a tr\u1ea3 l\u1eddi')}</pre><details><summary>\u0110\u00e1p \u00e1n m\u1eabu v\u00e0 rubric</summary><pre>${esc(q.a)}</pre><ul>${q.rubric.map(item=>`<li>${esc(item)}</li>`).join('')}</ul></details></div>`;
      }
      if(q.type==='mcq')body+=`<div class="review-explanation"><strong>\u2726 Gi\u1ea3i th\u00edch</strong><p>${esc(explanation||'Xem l\u1ea1i n\u1ed9i dung lecture t\u01b0\u01a1ng \u1ee9ng.')}</p></div>`;
      return `<article class="result-question"><div class="result-question-top"><span class="result-question-number">C\u00e2u ${index+1} \u00b7 ${q.type==='mcq'?'Tr\u1eafc nghi\u1ec7m':q.type==='short'?'Short answer':'T\u1ef1 lu\u1eadn'} \u00b7 Tu\u1ea7n ${q.week}: ${esc(q.title)}</span><span class="result-status ${state}">${status}</span></div><h3>${esc(q.q)}</h3>${body}</article>`;
    }).join('')}</div>`;
    $('#retry').onclick=startRound;$('#home').onclick=()=>location.href='index.html';
  }
  $('#start').onclick=startRound;
  $('#next').onclick=()=>{if(current<round.length-1){current++;renderQuestion()}else finishRound()};
})();
