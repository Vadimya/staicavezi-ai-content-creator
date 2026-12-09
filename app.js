const $ = (id) => document.getElementById(id);

function makePlan() {
  const topic = $('topic').value.trim();
  if (!topic) {
    $('topic').focus();
    $('topic').placeholder = 'Please enter a topic first';
    return;
  }

  const language = $('language').value;
  const tone = $('tone').value;
  const duration = $('duration').value;
  const ro = language === 'Romanian';

  const hook = ro
    ? `Știai că ${topic.toLowerCase()} ascunde o poveste pe care mulți oameni nu o cunosc?`
    : `Did you know that ${topic.toLowerCase()} hides a story most people have never heard?`;

  const beats = ro
    ? [
        `Deschide cu o întrebare scurtă despre „${topic}” și promite un răspuns surprinzător.`,
        `Oferă contextul esențial: unde, când sau de ce este subiectul important.`,
        `Prezintă cel mai interesant fapt și explică-l în cuvinte simple.`,
        `Încheie cu o informație memorabilă sau o întrebare care invită publicul să comenteze.`
      ]
    : [
        `Open with a short question about “${topic}” and promise an unexpected answer.`,
        `Give essential context: where, when, or why the subject matters.`,
        `Reveal the most interesting fact and explain it in simple language.`,
        `Finish with a memorable detail or a question that invites comments.`
      ];

  const visual = ro
    ? `Format vertical 9:16. Stil animat, cinematic și dinamic, cu 5–7 cadre scurte. Folosește prim-planuri, mișcări line de cameră, tranziții clare și elemente vizuale care ilustrează fiecare idee. Ton: ${tone.toLowerCase()}. Personajele nu vorbesc; narațiunea este adăugată separat. Durată țintă: ${duration}.`
    : `Vertical 9:16. Animated, cinematic, dynamic style with 5–7 short shots. Use close-ups, smooth camera movement, clear transitions, and visuals that illustrate each idea. Tone: ${tone.toLowerCase()}. Characters do not speak; narration is added separately. Target length: ${duration}.`;

  const cta = ro
    ? `Tu știai asta? Scrie în comentarii și urmărește StaiCăVezi pentru mai multe povești!`
    : `Did you know this already? Tell us in the comments and follow StaiCăVezi for more stories!`;

  $('hook').textContent = hook;
  $('outline').replaceChildren(...beats.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
  $('visual').textContent = visual;
  $('cta').textContent = cta;
  $('empty').classList.add('hidden');
  $('result').classList.remove('hidden');
  $('copy').disabled = false;
}

function copyPlan() {
  const content = [
    'HOOK', $('hook').textContent,
    'STORY STRUCTURE', ...[...$('outline').children].map((li, i) => `${i + 1}. ${li.textContent}`),
    'VISUAL DIRECTION', $('visual').textContent,
    'CALL TO ACTION', $('cta').textContent
  ].join('\n\n');
  navigator.clipboard.writeText(content).then(() => {
    $('copy').textContent = 'Copied!';
    setTimeout(() => $('copy').textContent = 'Copy plan', 1500);
  });
}

$('generate').addEventListener('click', makePlan);
$('copy').addEventListener('click', copyPlan);
$('topic').addEventListener('keydown', e => { if (e.key === 'Enter') makePlan(); });
