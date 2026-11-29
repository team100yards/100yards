/* ==========================================================================
   100 Yards Suite — Universal Copyright & Legal Notice Modal
   ========================================================================== */
(function (window, document) {
  'use strict';

  function renderCopyrightModalHtml() {
    return `
      <div class="cms-copyright-backdrop" id="cms-copyright-backdrop" onclick="if(event.target===this) window.closeSuiteCopyrightModal()">
        <div class="cms-copyright-dialog" role="dialog" aria-modal="true" aria-labelledby="cms-copyright-title">
          <div class="cms-copyright-header">
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="cms-copyright-badge-icon">🛡️</div>
              <div>
                <div id="cms-copyright-title" class="cms-copyright-title">COPYRIGHT &amp; LEGAL NOTICE</div>
                <div class="cms-copyright-sub">🛡️ 100 YARDS SUITE - BUILT BY COACHES, FOR COACHES</div>
              </div>
            </div>
            <button type="button" class="cms-copyright-close-btn" onclick="window.closeSuiteCopyrightModal()" aria-label="Close" title="Close dialog">✕</button>
          </div>

          <div class="cms-copyright-body">
            <div class="cms-copyright-hero">
              <div class="cms-copyright-hero-icon">🛡️</div>
              <div>
                <div class="cms-copyright-hero-headline">&copy; 2026 100 Yards. All Rights Reserved.</div>
                <div class="cms-copyright-hero-text">
                  The 100 Yards Suite—including all software applications, proprietary codebases, interactive tactical engines, training programs, user interface designs, and digital assets—is protected by international copyright laws, trade secret legislation, and intellectual property conventions.
                </div>
              </div>
            </div>

            <div class="cms-copyright-sec-title">100 YARDS SUITE — PROTECTED PRODUCTS</div>
            <div class="cms-copyright-modules-grid">
              <div class="cms-copyright-mod-item">
                <span class="mod-icon">🏟️</span>
                <div>
                  <strong>Coach Management System</strong>
                  <span>Squads, tactical video analysis, player tracking &amp; session planning</span>
                </div>
              </div>
              <div class="cms-copyright-mod-item">
                <span class="mod-icon">🏆</span>
                <div>
                  <strong>Event Management System</strong>
                  <span>Tournaments, fixture calendars, live match center &amp; public scoring</span>
                </div>
              </div>
              <div class="cms-copyright-mod-item">
                <span class="mod-icon">⏱️</span>
                <div>
                  <strong>Pitch-Side App</strong>
                  <span>Pre-season conditioning, speed &amp; strength drills, and live training cards</span>
                </div>
              </div>
              <div class="cms-copyright-mod-item">
                <span class="mod-icon">💪</span>
                <div>
                  <strong>TYB (TrackYourBody)</strong>
                  <span>Personal fitness, nutrition &amp; body measurement notebook</span>
                </div>
              </div>
              <div class="cms-copyright-mod-item">
                <span class="mod-icon">🌐</span>
                <div>
                  <strong>100 Yards Web Platform</strong>
                  <span>Community hub, academy resources &amp; official suite portal</span>
                </div>
              </div>
            </div>

            <div class="cms-copyright-sec-title">INTELLECTUAL PROPERTY &amp; USAGE RESTRICTIONS</div>
            <div class="cms-copyright-legal-box">
              <p><strong>1. Ownership:</strong> All copyright, title, patents, trademarks, and intellectual property rights in and to the <strong>100 Yards Suite</strong> and all related applications and copies thereof are owned exclusively by <strong>100 Yards</strong>.</p>
              <p><strong>2. Restrictions:</strong> You may not, directly or indirectly, reverse-engineer, decompile, disassemble, modify, create derivative works of, decrypt, or attempt to extract the source code or algorithms of any application in this suite.</p>
              <p><strong>3. Unauthorized Distribution:</strong> Sublicensing, renting, leasing, distributing, broadcasting, framing, or commercially reselling access to any product or module of the 100 Yards Suite without explicit written license from 100 Yards is strictly prohibited.</p>
              <p><strong>4. Trademarks:</strong> &ldquo;100 Yards&rdquo;, &ldquo;100 Yards Suite&rdquo;, and the 100 Yards emblem are registered or common-law trademarks of <strong>100 Yards</strong>.</p>
            </div>

            <div class="cms-copyright-meta-grid">
              <div class="cms-copyright-meta-item">
                <span class="meta-label">Suite</span>
                <span class="meta-val">100 Yards Suite</span>
              </div>
              <div class="cms-copyright-meta-item">
                <span class="meta-label">Publisher</span>
                <span class="meta-val">100 Yards</span>
              </div>
              <div class="cms-copyright-meta-item">
                <span class="meta-label">Licensing Status</span>
                <span class="meta-val" style="color:#173f35;font-weight:800;">✓ Registered &amp; Protected</span>
              </div>
              <div class="cms-copyright-meta-item">
                <span class="meta-label">Contact &amp; Legal</span>
                <span class="meta-val"><a href="mailto:team100yards@gmail.com" style="color:#173f35;text-decoration:underline;">team100yards@gmail.com</a></span>
              </div>
            </div>
          </div>

          <div class="cms-copyright-footer">
            <div class="cms-copyright-footer-brand">
              &copy; 2026 <strong>100 Yards</strong>. All Rights Reserved.
            </div>
            <button type="button" class="cms-copyright-ok-btn" onclick="window.closeSuiteCopyrightModal()">
              ✓ Close Notice
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function openSuiteCopyrightModal() {
    var modal = document.getElementById('cms-copyright-backdrop');
    if (!modal) {
      document.body.insertAdjacentHTML('beforeend', renderCopyrightModalHtml());
      modal = document.getElementById('cms-copyright-backdrop');
    }
    if (modal) {
      modal.style.display = 'flex';
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeSuiteCopyrightModal() {
    var modal = document.getElementById('cms-copyright-backdrop');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('.app-copyright, .copy-brand, [data-open-copyright], .suite-copyright-trigger, .suite-copyright-brand-link')) {
      if (e.target.closest('a[href^="mailto:"]')) return;
      e.preventDefault();
      openSuiteCopyrightModal();
    }
  });

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeSuiteCopyrightModal();
    }
  });

  window.openSuiteCopyrightModal = openSuiteCopyrightModal;
  window.closeSuiteCopyrightModal = closeSuiteCopyrightModal;
  window.openCopyrightModal = openSuiteCopyrightModal;
  window.closeCopyrightModal = closeSuiteCopyrightModal;
})(window, document);
