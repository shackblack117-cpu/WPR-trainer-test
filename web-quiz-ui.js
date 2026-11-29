(() => {
  const data = window.WEB_QUIZ || [];
  let type = 'all';
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const weekSelect = $('#week-select');

  data.forEach(week => {
    const option = document.createElement('option');
    option.value = week.week;
    option.textContent = `Tuần ${String(week.week).padStart(2, '0')} · ${week.title}`;
    weekSelect.append(option);
  });

  function render() {
    const selectedWeeks = weekSelect.value === 'all'
      ? data
      : data.filter(week => week.week === Number(weekSelect.value));

    $('#web-content').innerHTML = selectedWeeks.map(week => {
      const mcq = week.mcq || [];
      const short = week.short || [];
      const essay = week.essay || [];
      const showMcq = type === 'all' || type === 'mcq';
      const showShort = type === 'all' || type === 'short';
      const showEssay = type === 'all' || type === 'essay';

      return `<section class="web-week">
        <div class="web-week-head"><span class="week-number">${String(week.week).padStart(2, '0')}</span><h2>Tuần ${week.week} · ${esc(week.title)}</h2><small>${mcq.length} trắc nghiệm · ${short.length} short answer · ${essay.length} tự luận</small></div>
        ${showMcq ? mcq.map((question, index) => `<article class="web-question"><h3>${index + 1}. ${esc(question.q)}</h3><div class="web-options">${question.o.map((option, optionIndex) => `<button class="web-option" data-answer="${optionIndex}" data-correct="${question.a}" data-explain="${esc(question.e)}">${String.fromCharCode(65 + optionIndex)}. ${esc(option)}</button>`).join('')}</div><div class="web-explain hidden"></div></article>`).join('') : ''}
        ${showShort ? short.map((question, index) => `<article class="web-question"><h3>${index + 1}. ${esc(question.q)}</h3><div class="short-answer-box" data-model="${esc(question.a)}"><input type="text" maxlength="64" aria-label="Nhập câu trả lời short answer bằng 2–3 từ" placeholder="Nhập đáp án bằng 2–3 từ..."><small class="short-match-hint">Trả lời ngắn gọn bằng 2–3 từ.</small><button type="button" class="short-check">Kiểm tra đáp án</button><div class="short-feedback" role="status" aria-live="polite"></div></div></article>`).join('') : ''}
        ${showEssay ? essay.map((question, index) => `<article class="web-question essay-question"><h3>${index + 1}. ${esc(question.q)}</h3><div class="essay-answer-box"><textarea rows="6" aria-label="Nhập bài tự luận" placeholder="Viết lời giải, giải thích hoặc code của bạn..."></textarea><small class="short-match-hint">Tự viết bài trước, sau đó mở đáp án mẫu và tiêu chí để tự đối chiếu.</small><details class="essay-sample"><summary>Xem đáp án mẫu và tiêu chí</summary><pre>${esc(question.model)}</pre><ul>${question.rubric.map(point => `<li>${esc(point)}</li>`).join('')}</ul></details></div></article>`).join('') : ''}
      </section>`;
    }).join('');

    document.querySelectorAll('.web-option').forEach(button => {
      button.onclick = () => {
        const group = button.closest('.web-options');
        if (group.dataset.done) return;
        group.dataset.done = '1';
        const isCorrect = Number(button.dataset.answer) === Number(button.dataset.correct);
        group.querySelectorAll('.web-option').forEach(option => {
          if (Number(option.dataset.answer) === Number(option.dataset.correct)) option.classList.add('correct');
        });
        if (!isCorrect) button.classList.add('wrong');
        const explanation = button.closest('.web-question').querySelector('.web-explain');
        explanation.textContent = button.dataset.explain;
        explanation.classList.remove('hidden');
      };
    });
  }

  $('#web-content').onclick = event => {
    const button = event.target.closest('.short-check');
    if (!button) return;
    const box = button.closest('.short-answer-box');
    const field = box.querySelector('input');
    const feedback = box.querySelector('.short-feedback');
    const answer = box.dataset.model;
    if (!field.value.trim()) {
      feedback.textContent = 'Hãy nhập câu trả lời trước khi kiểm tra.';
      feedback.className = 'short-feedback needs-answer';
      return;
    }
    const words = field.value.trim().split(/\s+/).filter(Boolean).length;
    if (words < 2 || words > 3) {
      feedback.textContent = 'Câu trả lời cần 2–3 từ. Đáp án mẫu: ' + answer;
      feedback.className = 'short-feedback answer-wrong';
      return;
    }
    const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');
    const isCorrect = normalize(field.value) === normalize(answer);
    feedback.textContent = isCorrect ? 'Khớp với đáp án mẫu.' : 'Chưa khớp. Đáp án mẫu: ' + answer;
    feedback.className = isCorrect ? 'short-feedback answer-correct' : 'short-feedback answer-wrong';
  };

  document.querySelectorAll('[data-type]').forEach(button => {
    button.onclick = () => {
      type = button.dataset.type;
      document.querySelectorAll('[data-type]').forEach(item => item.classList.toggle('selected', item === button));
      render();
    };
  });
  weekSelect.onchange = render;
  render();
})();
