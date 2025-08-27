const form = document.getElementById('checkForm');
const statusEl = document.getElementById('status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const citizenId = document.getElementById('citizenId').value.trim();
  if (!/^\d{13}$/.test(citizenId)) {
    statusEl.textContent = 'กรุณากรอกเลขบัตรประชาชนให้ถูกต้อง';
    return;
  }

  try {
    const res = await fetch('/api/check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ citizenId })
    });
    const data = await res.json();
    if (!res.ok) {
      statusEl.textContent = data.error || 'เกิดข้อผิดพลาด';
      return;
    }
    localStorage.setItem('regData', JSON.stringify(data));
    window.location.href = 'result.html';
  } catch (err) {
    statusEl.textContent = 'ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้';
  }
});
