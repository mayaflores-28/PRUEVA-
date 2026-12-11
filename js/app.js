function showScreen(id, btn) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
}

function confirmPostulation() {
  document.getElementById('msg-postulacion').style.display = 'block';
}

function updateMatch() {
  const checks = document.querySelectorAll('#seg1 input[type="checkbox"]:checked').length;
  document.getElementById('match-score').textContent = `✓ ${70 + checks * 10}% Compatible`;
}

function toggleLargeText() {
  document.body.classList.toggle('large-text');
}

function toggleHighContrast() {
  document.body.classList.toggle('high-contrast');
}

function showVoiceConfirm() {
  document.getElementById('voice-confirm').style.display = 'block';
}

function hideVoiceConfirm() {
  document.getElementById('voice-confirm').style.display = 'none';
}

function sendVoicePostulation() {
  alert('Postulación enviada por voz con éxito');
  hideVoiceConfirm();
}
