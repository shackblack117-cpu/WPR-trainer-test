(() => {
  const $ = selector => document.querySelector(selector);
  const weeks = window.WEB_QUIZ || [];
  const esc = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  for (const week of weeks) {
    const option = document.createElement('option');
    option.value = week.week;
    option.textContent = `Tu\u1ea7n ${String(week.week).padStart(2, '0')} \u00b7 ${week.title}`;
    $('#exam-week').append(option);
  }
  const pool = [];
  for (const week of weeks) {
    for (const q of week.mcq || []) pool.push({week:week.week,title:week.title,q:q.q,o:q.o,a:q.a,e:q.e});
    const extra = (window.WEB_EXTRA_MCQ || []).find(entry => entry.week === week.week);
    for (const q of extra?.items || []) pool.push({week:week.week,title:week.title,q:q[0],o:q.slice(1,5),a:q[5],e:q[6]});
  }
  $('#pool-note').textContent = `Ng\u00e2n h\u00e0ng hi\u1ec7n c\u00f3 ${pool.length} c\u00e2u tr\u1eafc nghi\u1ec7m.`;
  let round=[], answers=[], current=0, startedAt=0, timer;
  function shuffle(values){const result=[...values];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]]}return result}
  function showQuestion(){
    const q=round[current];
    $('#q-count').textContent=`C\u00e2u ${current+1} / ${round.length} \u00b7 Tu\u1ea7n ${q.week}: ${q.title}`;
    $('#q-progress').style.width=`${current/round.length*100}%`;
    $('#q-text').textContent=q.q;
    $('#q-options').innerHTML=q.o.map((value,i)=>`<button type="button" data-i="${i}">${String.fromCharCode(65+i)}. ${esc(value)}</button>`).join('');
    $('#next').disabled=true;
    $('#next').textContent=current===round.length-1?'N\u1ed9p b\u00e0i \u2192':'C\u00e2u ti\u1ebfp theo \u2192';
    $('#q-options').onclick=event=>{const button=event.target.closest('button[data-i]');if(!button)return;answers[current]=Number(button.dataset.i);$('#q-options').querySelectorAll('button').forEach(item=>item.classList.toggle('chosen',item===button));$('#next').disabled=false};
  }
  function startRound(){
    const week=$('#exam-week').value;
    const candidates=week==='all'?pool:pool.filter(q=>q.week===Number(week));
    if(!candidates.length)return;
    round=shuffle(candidates).slice(0,Math.min(Number($('#exam-count').value),candidates.length));answers=[];current=0;startedAt=Date.now();
    $('#setup').classList.add('hidden');$('#result').classList.add('hidden');$('#exam').classList.remove('hidden');clearInterval(timer);
    timer=setInterval(()=>{const seconds=Math.floor((Date.now()-startedAt)/1000);$('#q-time').textContent=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`},1000);
    showQuestion();
  }
  function finishRound(){
    clearInterval(timer);
    const correct=round.reduce((total,q,i)=>total+(answers[i]===q.a?1:0),0);
    const percent=Math.round(correct/round.length*100);
    $('#exam').classList.add('hidden');const result=$('#result');result.classList.remove('hidden');
    result.innerHTML=`<section class="result-summary"><div class="exam-label">K\u1ebeT QU\u1ea2 L\u01af\u1ee2T THI</div><div class="result-score">${correct} <span>/ ${round.length}</span></div><p class="exam-lead">\u0110\u00fang ${percent}% \u00b7 Th\u1eddi gian ${$('#q-time').textContent}</p><div class="result-actions"><button class="exam-button" id="retry">L\u00e0m l\u01b0\u1ee3t m\u1edbi (x\u00e1o c\u00e2u)</button><button class="secondary-button" id="home">V\u1ec1 trang ch\u1ee7</button></div></section>
      <div class="review-heading"><div><span class="exam-label">XEM L\u1ea0I B\u00c0I L\u00c0M</span><h2>\u0110\u00e1p \u00e1n v\u00e0 gi\u1ea3i th\u00edch</h2></div><p><span class="legend-correct">\u25cf \u0110\u00e1p \u00e1n \u0111\u00fang</span><span class="legend-wrong">\u25cf L\u1ef1a ch\u1ecdn sai c\u1ee7a b\u1ea1n</span></p></div>
      <div class="result-review-list">${round.map((q,index)=>{
        const selected=answers[index], right=selected===q.a;
        const state=selected==null?'answered-empty':right?'answered-correct':'answered-wrong';
        const status=selected==null?'Ch\u01b0a tr\u1ea3 l\u1eddi':right?'Ch\u00ednh x\u00e1c':'Ch\u01b0a ch\u00ednh x\u00e1c';
        const options=q.o.map((value,i)=>{const answer=i===q.a, chosen=i===selected;const cls=`review-option${answer?' is-correct':''}${chosen&&!answer?' is-wrong':''}`;const badge=answer?`<span class="review-option-badge">\u2713 \u0110\u00e1p \u00e1n \u0111\u00fang${chosen?' \u00b7 B\u1ea1n ch\u1ecdn':''}</span>`:chosen?'<span class="review-option-badge">\u2715 B\u1ea1n \u0111\u00e3 ch\u1ecdn</span>':'';return `<div class="${cls}"><span class="review-option-letter">${String.fromCharCode(65+i)}.</span><span class="review-option-text">${esc(value)}</span>${badge}</div>`}).join('');
        return `<article class="result-question"><div class="result-question-top"><span class="result-question-number">C\u00e2u ${index+1} <i>\u00b7 Tu\u1ea7n ${q.week} \u00b7 ${esc(q.title)}</i></span><span class="result-status ${state}">${status}</span></div><h3>${esc(q.q)}</h3><div class="review-options">${options}</div><div class="review-explanation"><strong>\u2726 Gi\u1ea3i th\u00edch</strong><p>${esc(q.e||'H\u00e3y \u0111\u1ed1i chi\u1ebfu l\u1ef1a ch\u1ecdn \u0111\u00fang v\u00e0 xem l\u1ea1i n\u1ed9i dung b\u00e0i h\u1ecdc c\u1ee7a tu\u1ea7n n\u00e0y.')}</p></div></article>`;
      }).join('')}</div>`;
    $('#retry').onclick=startRound;$('#home').onclick=()=>location.href='index.html';
  }
  $('#start').onclick=startRound;
  $('#next').onclick=()=>{if(current<round.length-1){current++;showQuestion()}else finishRound()};
})();
