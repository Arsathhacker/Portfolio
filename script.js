const projectDetails = {
  nid: {
    title: 'Philippines National ID (NID) Printing Project',
    role: 'IT Operations Analyst Trainee – Madras Security Printers (MSP) | Apr 2026 – Nov 2026',
    bullets: [
      'Supported production applications, including CPMS and Print UI.',
      'Troubleshot application and card-printing issues, including OCR checks and camera adjustments.',
      'Assisted and trained NPO operators in application usage and printer troubleshooting.',
      'Configured IP addresses and connected PCs, printers, switches, and routers.',
      'Deployed PCs, printers, and applications across multiple project locations.',
      'Coordinated with PSA and NPO teams to resolve technical issues.',
      'Monitored daily printing progress and prepared operational reports.'
    ]
  },
  soc: {
    title: 'SOC Lab – Attack Simulation & SIEM Monitoring',
    role: 'Cybersecurity Operations | 100% True Positive Rate Achievement',
    bullets: [
      'Built a multi-VM lab with Kali Linux and Windows systems to simulate brute-force and network scanning.',
      'Forwarded Windows and Linux logs into Splunk, built dashboards, and wrote SPL searches.',
      'Achieved 100% True Positive Rate in SOC simulation exercises.'
    ]
  },
  sec: {
    title: 'Pentesting & Threat Analysis',
    role: 'Offensive & Defensive Cybersecurity',
    bullets: [
      'Performed web application security testing on OWASP Juice Shop using Burp Suite.',
      'Practiced network reconnaissance, vulnerability scanning, and exploitation with Nmap and Metasploit.',
      'Analyzed phishing email headers and IOCs using VirusTotal and MXToolbox.',
      'Completed TryHackMe Pre Security, Cyber Security 101, and Jr Penetration Tester learning paths.'
    ]
  }
};

const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('click', () => {
    const data = projectDetails[card.dataset.project];
    if (!data) return;
    modalBody.innerHTML = `
      <h3 style="font-family: var(--font-display); margin-bottom: 6px; color: var(--neon-cyan);">${data.title}</h3>
      <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 14px;">${data.role}</p>
      <ul style="padding-left: 18px; color: #e2e8f0; font-size: 0.9rem; display: grid; gap: 8px;">
        ${data.bullets.map((b) => `<li>${b}</li>`).join('')}
      </ul>
    `;
    modal.classList.add('open');
  });
});

modalClose.addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('open');
});

const certGroups = {
  python: {
    title: 'Python Certifications',
    items: [
      { name: 'GUVI Python Certification', file: 'Certificates/Python_Certificates/GuviCertification - Python.png' },
      { name: 'Python Programming (PS-PL-MAR2023-0748)', file: 'Certificates/Python_Certificates/PS-PL-MAR2023-0748.jpg' },
      { name: 'Python Full-Stack (PY FULLSTACKPAN)', file: 'Certificates/Python_Certificates/PY FULLSTACKPAN_PFSMC_PART_04_2070.pdf' },
      { name: 'Python Participation (PYTHON-TPYMCPARTI-453)', file: 'Certificates/Python_Certificates/PYTHON-TPYMCPARTI-453.pdf' }
    ]
  },
  microsoft: {
    title: 'Microsoft Certifications',
    items: [
      { name: 'Microsoft Certificate #15', file: 'Certificates/microsoft/Certificate_396758_15_8l694.pdf' },
      { name: 'Microsoft Certificate #16', file: 'Certificates/microsoft/Certificate_396758_16_ei6qg.pdf' },
      { name: 'Microsoft Certificate #17', file: 'Certificates/microsoft/Certificate_396758_17_r62ws.pdf' },
      { name: 'Microsoft Certificate #18', file: 'Certificates/microsoft/Certificate_396758_18_9z3wl.pdf' },
      { name: 'Microsoft Certificate #19', file: 'Certificates/microsoft/Certificate_396758_19_de3uc.pdf' },
      { name: 'Microsoft Certificate #20', file: 'Certificates/microsoft/Certificate_396758_20_qu2ok.pdf' },
      { name: 'Microsoft Certificate #21', file: 'Certificates/microsoft/Certificate_396758_21_nw1mb.pdf' },
      { name: 'Microsoft Certificate #22', file: 'Certificates/microsoft/Certificate_396758_22_8i0ad.pdf' },
      { name: 'Microsoft Certificate #23', file: 'Certificates/microsoft/Certificate_396758_23_2d9b1.pdf' }
    ]
  }
};

const moreCertsCard = document.getElementById('moreCertsCard');
const showLessCertsCard = document.getElementById('showLessCertsCard');
const extraCerts = document.querySelectorAll('.extra-cert');

moreCertsCard.addEventListener('click', () => {
  moreCertsCard.style.display = 'none';
  extraCerts.forEach((el) => {
    el.style.display = el.classList.contains('cert-action-card') ? 'flex' : 'block';
  });
});

showLessCertsCard.addEventListener('click', () => {
  extraCerts.forEach((el) => {
    el.style.display = 'none';
  });
  moreCertsCard.style.display = 'flex';
});

document.querySelectorAll('.cert-group-card').forEach((card) => {
  card.addEventListener('click', () => {
    const group = certGroups[card.dataset.certGroup];
    if (!group) return;
    modalBody.innerHTML = `
      <h3 style="font-family: var(--font-display); margin-bottom: 6px; color: var(--neon-cyan);">${group.title}</h3>
      <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 10px;">Click any certificate below to open it in a new tab.</p>
      <div class="cert-popup-list">
        ${group.items.map((item) => `
          <a href="${encodeURI(item.file)}" target="_blank" rel="noopener" class="cert-popup-item">
            <span>${item.name}</span>
            <span style="color: var(--neon-purple);">&#8599;</span>
          </a>
        `).join('')}
      </div>
    `;
    modal.classList.add('open');
  });
});

// Interactive mouse-follow tilt for HUD cards (desktop only, respects reduced motion)
const canHoverTilt =
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canHoverTilt) {
  document.querySelectorAll('.hud-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = (x * 6).toFixed(2);
      const rotateX = (-y * 6).toFixed(2);
      card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// Helper to open any PDF/image certificate or CV inside the popup modal
function openViewerModal(title, url, isPrintable = false) {
  const modalContent = modal.querySelector('.modal-content');
  modalContent.classList.add('cv-modal');
  const isImage = /\.(png|jpe?g|webp)$/i.test(url);
  const isPdf = /\.pdf$/i.test(url);
  const viewerUrl = isPdf ? `${url}#toolbar=0&navpanes=0&view=FitH` : url;
  const viewerHtml = isImage
    ? `<div style="text-align:center; padding: 16px; max-height:80vh; overflow:auto;"><img src="${viewerUrl}" alt="${title}" style="max-width:100%; max-height:74vh; width:auto; height:auto; border-radius:8px; box-shadow: 0 0 28px rgba(34, 211, 238, 0.25);" /></div>`
    : isPrintable
      ? `<iframe id="cvFrame" src="${viewerUrl}" style="width: 100%; height: 82vh; border: 1px solid var(--border-glow); border-radius: 8px; background: #fff;"></iframe>`
      : `<div style="padding: 12px 16px;"><iframe id="cvFrame" src="${viewerUrl}" style="width: 100%; aspect-ratio: 1.414 / 1; max-height: 76vh; border: 1px solid var(--neon-cyan); border-radius: 8px; background: #fff; box-shadow: 0 0 28px rgba(34, 211, 238, 0.25);"></iframe></div>`;

  modalBody.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; padding-right: 28px;">
      <h3 style="font-family: var(--font-display); color: var(--neon-cyan); font-size: 0.95rem;">${title}</h3>
      ${isPrintable ? `<button id="printCvFrameBtn" class="btn btn-primary" style="padding: 8px 16px; font-size: 0.72rem;">PRINT / SAVE PDF &#8595;</button>` : ''}
    </div>
    ${viewerHtml}
  `;
  modal.classList.add('open');

  if (isPrintable) {
    document.getElementById('printCvFrameBtn').addEventListener('click', () => {
      const frame = document.getElementById('cvFrame');
      if (frame && frame.contentWindow) {
        frame.contentWindow.focus();
        frame.contentWindow.print();
      }
    });
  }
}

// Open all certificate links in the popup modal
document.querySelectorAll('.cert-link-card').forEach((card) => {
  card.addEventListener('click', (e) => {
    e.preventDefault();
    const title = card.querySelector('strong')?.textContent || 'Certificate';
    openViewerModal(title, card.getAttribute('href'), false);
  });
});

// Intercept clicks on certificate popup list items (Python / Microsoft)
modalBody.addEventListener('click', (e) => {
  const item = e.target.closest('.cert-popup-item');
  if (!item) return;
  e.preventDefault();
  const title = item.querySelector('span')?.textContent || 'Certificate';
  openViewerModal(title, item.getAttribute('href'), false);
});

document.getElementById('downloadCvBtn').addEventListener('click', () => {
  openViewerModal('SYED ARSATH ALI — CV', 'cv.html', true);
});

modalClose.addEventListener('click', () => {
  modal.classList.remove('open');
  modal.querySelector('.modal-content').classList.remove('cv-modal');
});
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('open');
    modal.querySelector('.modal-content').classList.remove('cv-modal');
  }
});

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx33NT0DlGs6k4dexnkL5UgVw9EXtcDjzpxMFzKMgg-AFO1bS5dgiRK2XnUv5l3AMFw/exec';

document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const statusEl = document.getElementById('formStatus');
  const submitBtn = form.querySelector('button[type="submit"]');

  const payload = {
    type: 'contact',
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    subject: form.subject.value.trim(),
    message: form.message.value.trim()
  };

  submitBtn.disabled = true;
  statusEl.textContent = 'Sending message...';

  try {
    await fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(payload)
    });
    statusEl.textContent = 'Message sent! Syed will get back to you soon.';
    form.reset();
  } catch (err) {
    statusEl.textContent = 'Failed to send. Please email syedarsathali12345@gmail.com directly.';
  } finally {
    submitBtn.disabled = false;
  }
});

document.getElementById('quickPingBtn').addEventListener('click', async () => {
  const input = document.getElementById('quickEmail');
  const email = input.value.trim();
  if (!email) return;

  try {
    await fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ type: 'quick_ping', email })
    });
    alert(`Thanks! Your email (${email}) has been sent to Syed.`);
    input.value = '';
  } catch (err) {
    alert('Could not send right now. Please email syedarsathali12345@gmail.com.');
  }
});
