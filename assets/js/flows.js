(() => {
  const doc = document;
  const showcase = doc.querySelector('.flow-showcase');
  if (!showcase) return;

  const flows = {
    trakr: {
      sideBrand: 'Trakr ERP',
      sideItems: ['Procurement', 'Approval', 'Receiving', 'Finance'],
      steps: [
        {
          label: 'Requisition',
          state: 'Draft',
          tone: 'neutral',
          activeNav: 0,
          title: 'Requisition created',
          desc: 'Operations raises a purchase requisition with cost center, line items, and budget check before it routes for approval.',
          screenType: 'Form + validation',
          uiTitle: 'Trakr ERP / Requisition',
          body: `
            <div class="ui-main-head">
              <div><p class="ui-kicker">PR-0248 / Operations</p><h5>Purchase requisition</h5></div>
              <span class="ui-chip">3 line items</span>
            </div>
            <div class="ui-form">
              <div class="ui-field"><span>Requestor</span><strong>Operations</strong></div>
              <div class="ui-field"><span>Cost center</span><strong>Warehouse</strong></div>
              <div class="ui-field"><span>Budget check</span><strong>Within threshold</strong></div>
              <div class="ui-field"><span>Needed for</span><strong>Batch replenishment</strong></div>
            </div>
            <div class="ui-table">
              <div class="ui-tr ui-th"><span>Item</span><span>Qty</span><span>Check</span><span>State</span></div>
              <div class="ui-tr"><strong>Packaging roll</strong><span>40</span><span class="ui-val">Validated</span><span>Ready</span></div>
              <div class="ui-tr"><strong>Label stock</strong><span>12</span><span class="ui-val">Validated</span><span>Ready</span></div>
              <div class="ui-tr"><strong>Seal tape</strong><span>30</span><span class="ui-val">Validated</span><span>Ready</span></div>
            </div>
            <div class="ui-buttons"><span class="ui-btn is-primary">Submit for approval</span><span class="ui-btn">Save draft</span></div>`
        },
        {
          label: 'Approval',
          state: 'Pending review',
          tone: 'warning',
          activeNav: 1,
          title: 'Multi-level approval matrix',
          desc: 'The request routes by threshold, role, and scope. Every approval and change is written to the audit trail.',
          screenType: 'Approval list + audit',
          uiTitle: 'Trakr ERP / Approval matrix',
          body: `
            <div class="ui-main-head">
              <div><p class="ui-kicker">PR-0248 / Approval chain</p><h5>Review in progress</h5></div>
              <span class="ui-chip">Step 2 of 3</span>
            </div>
            <div class="ui-list">
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>Ops Manager</strong><small>Approved · 09:14</small></div>
              <div class="ui-list-row is-warn"><span class="dot"></span><strong>Finance Lead</strong><small>Pending review</small></div>
              <div class="ui-list-row"><span class="dot"></span><strong>Director</strong><small>Queued next</small></div>
            </div>
            <div class="ui-checks">
              <div class="ui-check"><span>Budget threshold</span><b>Pass</b></div>
              <div class="ui-check"><span>Vendor &amp; cost center</span><b>Pass</b></div>
              <div class="ui-check is-warn"><span>Audit entry</span><b>Awaiting final action</b></div>
            </div>
            <div class="ui-buttons"><span class="ui-btn is-primary">Approve</span><span class="ui-btn">Request changes</span></div>`
        },
        {
          label: 'PO + Receipt',
          state: 'Approved',
          tone: 'info',
          activeNav: 2,
          title: 'PO issued and goods received',
          desc: 'A purchase order goes to the vendor and the warehouse records receipts that feed three-way matching.',
          screenType: 'Detail + receiving',
          uiTitle: 'Trakr ERP / Purchase order',
          body: `
            <div class="ui-main-head">
              <div><p class="ui-kicker">PO-0184 / Receiving</p><h5>Order and receipt</h5></div>
              <span class="ui-chip">3 of 3 lines</span>
            </div>
            <div class="ui-cards">
              <div class="ui-card"><span>Purchase order</span><strong>Issued</strong><small>Vendor confirmed</small></div>
              <div class="ui-card"><span>Goods receipt</span><strong>3 / 3 lines</strong><small>Received at warehouse</small></div>
              <div class="ui-card"><span>Next control</span><strong>3-way match</strong><small>PO ↔ receipt ↔ bill</small></div>
            </div>
            <div class="ui-list">
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>Packaging roll</strong><small>40 / 40 received</small></div>
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>Label stock</strong><small>12 / 12 received</small></div>
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>Seal tape</strong><small>30 / 30 received</small></div>
            </div>
            <div class="ui-buttons"><span class="ui-btn is-primary">Continue to match</span></div>`
        },
        {
          label: '3-way Match',
          state: 'Exception',
          tone: 'error',
          activeNav: 3,
          title: 'Mismatch pauses posting',
          desc: 'PO, receipt, and vendor bill are compared line by line. A quantity variance stops the flow before ledger posting.',
          screenType: 'Comparison + exception',
          uiTitle: 'Trakr ERP / Three-way match',
          body: `
            <div class="ui-main-head">
              <div><p class="ui-kicker">BILL-0119 / Match check</p><h5>Line comparison</h5></div>
              <span class="ui-chip">1 variance</span>
            </div>
            <div class="ui-checks">
              <div class="ui-check"><span>PO ↔ Goods receipt</span><b>Matched</b></div>
              <div class="ui-check is-err"><span>Receipt ↔ Vendor bill · Seal tape qty</span><b>29 vs 30</b></div>
              <div class="ui-check"><span>PO ↔ Vendor bill · Pricing</span><b>Matched</b></div>
            </div>
            <div class="ui-list">
              <div class="ui-list-row is-err"><span class="dot"></span><strong>Seal tape quantity variance</strong><small>Blocked from posting</small></div>
            </div>
            <div class="ui-buttons"><span class="ui-btn is-primary">Resolve exception</span><span class="ui-btn">Open audit trail</span></div>`
        },
        {
          label: 'Posted',
          state: 'Posted',
          tone: 'success',
          activeNav: 3,
          title: 'Vendor bill posted to ledger',
          desc: 'The matched bill posts to the general ledger with AR/AP lifecycle updated and the audit evidence attached.',
          screenType: 'Success + ledger entry',
          uiTitle: 'Trakr ERP / Vendor bill',
          body: `
            <div class="ui-main-head">
              <div><p class="ui-kicker">BILL-0119 / Posted</p><h5>Ledger entry</h5></div>
              <span class="ui-chip">Immutable log</span>
            </div>
            <div class="ui-cards">
              <div class="ui-card"><span>Debit</span><strong>Inventory</strong><small>Matched receipt value</small></div>
              <div class="ui-card"><span>Credit</span><strong>Accounts payable</strong><small>Vendor balance updated</small></div>
              <div class="ui-card"><span>Audit trail</span><strong>Recorded</strong><small>Approval + match history</small></div>
            </div>
            <div class="ui-list">
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>Three-way match passed</strong><small>Exception resolved</small></div>
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>General ledger posted</strong><small>AR/AP lifecycle updated</small></div>
            </div>
            <div class="ui-buttons"><span class="ui-btn is-primary">View journal entry</span></div>`
        }
      ]
    },
    kesia: {
      sideBrand: 'Kesia HIS',
      sideItems: ['Requisition', 'Inventory', 'Pharmacy WH', 'Billing'],
      steps: [
        {
          label: 'Requisition',
          state: 'Draft',
          tone: 'neutral',
          activeNav: 0,
          title: 'Ward raises internal requisition',
          desc: 'Requesting unit lists supplies with priority and expected delivery before the request leaves the ward.',
          screenType: 'Form + validation',
          uiTitle: 'Kesia HIS / Requisition',
          body: `
            <div class="ui-main-head">
              <div><p class="ui-kicker">REQ-0301 / Ward B</p><h5>Internal requisition</h5></div>
              <span class="ui-chip">4 items</span>
            </div>
            <div class="ui-form">
              <div class="ui-field"><span>Requesting unit</span><strong>Ward B</strong></div>
              <div class="ui-field"><span>Priority</span><strong>Routine</strong></div>
              <div class="ui-field"><span>Requested items</span><strong>4 line items</strong></div>
              <div class="ui-field"><span>Expected delivery</span><strong>Next shift</strong></div>
            </div>
            <div class="ui-table">
              <div class="ui-tr ui-th"><span>Item</span><span>Qty</span><span>Unit</span><span>State</span></div>
              <div class="ui-tr"><strong>Infusion set</strong><span>12</span><span class="ui-val">Box</span><span>Draft</span></div>
              <div class="ui-tr"><strong>Syringe 5ml</strong><span>8</span><span class="ui-val">Box</span><span>Draft</span></div>
              <div class="ui-tr"><strong>Gauze pack</strong><span>6</span><span class="ui-val">Pack</span><span>Draft</span></div>
            </div>
            <div class="ui-buttons"><span class="ui-btn is-primary">Submit requisition</span></div>`
        },
        {
          label: 'Stock check',
          state: 'Review',
          tone: 'info',
          activeNav: 1,
          title: 'Inventory availability check',
          desc: 'Stock is checked across the store and pharmacy warehouse before the request is accepted.',
          screenType: 'Inventory review',
          uiTitle: 'Kesia HIS / Inventory check',
          body: `
            <div class="ui-main-head">
              <div><p class="ui-kicker">REQ-0301 / Inventory</p><h5>Availability check</h5></div>
              <span class="ui-chip">8 of 12 available</span>
            </div>
            <div class="ui-cards">
              <div class="ui-card"><span>Requested</span><strong>12 boxes</strong><small>Infusion set</small></div>
              <div class="ui-card"><span>Available</span><strong>8 boxes</strong><small>Main store</small></div>
              <div class="ui-card"><span>Shortage</span><strong>4 boxes</strong><small>Needs transfer</small></div>
            </div>
            <div class="ui-list">
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>Infusion set</strong><small>Partial stock available</small></div>
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>Syringe 5ml</strong><small>Available</small></div>
              <div class="ui-list-row is-warn"><span class="dot"></span><strong>Gauze pack</strong><small>Shortage flagged</small></div>
            </div>
            <div class="ui-buttons"><span class="ui-btn is-primary">Create transfer</span></div>`
        },
        {
          label: 'Fulfillment',
          state: 'Shortage',
          tone: 'warning',
          activeNav: 2,
          title: 'Pharmacy warehouse fulfillment',
          desc: 'Available stock is picked and transferred while the shortage is flagged for the next supply cycle.',
          screenType: 'Picklist + exception',
          uiTitle: 'Kesia HIS / Pharmacy warehouse',
          body: `
            <div class="ui-main-head">
              <div><p class="ui-kicker">PICK-0442 / Pharmacy WH</p><h5>Picklist</h5></div>
              <span class="ui-chip">1 shortage</span>
            </div>
            <div class="ui-list">
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>Infusion set</strong><small>8 boxes picked · transfer created</small></div>
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>Syringe 5ml</strong><small>8 boxes picked</small></div>
              <div class="ui-list-row is-warn"><span class="dot"></span><strong>Gauze pack</strong><small>Shortage 4 boxes · flagged</small></div>
            </div>
            <div class="ui-buttons"><span class="ui-btn is-primary">Approve transfer</span><span class="ui-btn">Adjust request</span></div>`
        },
        {
          label: 'Hand-off',
          state: 'Fulfilled',
          tone: 'success',
          activeNav: 2,
          title: 'Hand-off completed',
          desc: 'The requisition closes when items are issued, removing the manual back-office hand-off between departments.',
          screenType: 'Progress + completion',
          uiTitle: 'Kesia HIS / Requisition status',
          body: `
            <div class="ui-main-head">
              <div><p class="ui-kicker">REQ-0301 / Fulfillment</p><h5>Hand-off timeline</h5></div>
              <span class="ui-chip">3 stages done</span>
            </div>
            <div class="ui-list">
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>Request submitted</strong><small>Ward B</small></div>
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>Stock validated</strong><small>Inventory</small></div>
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>Items issued</strong><small>Pharmacy warehouse</small></div>
            </div>
            <div class="ui-checks">
              <div class="ui-check"><span>Manual hand-off</span><b>Removed</b></div>
              <div class="ui-check"><span>Status history</span><b>Traceable</b></div>
            </div>
            <div class="ui-buttons"><span class="ui-btn is-primary">Send to billing</span></div>`
        },
        {
          label: 'Billing',
          state: 'Billed',
          tone: 'success',
          activeNav: 3,
          title: 'Billing and audit trail',
          desc: 'The billing module picks up completed lines and every status change remains traceable for UAT and audit.',
          screenType: 'Summary + audit trail',
          uiTitle: 'Kesia HIS / Billing',
          body: `
            <div class="ui-main-head">
              <div><p class="ui-kicker">REQ-0301 / Billing hand-off</p><h5>Completed request</h5></div>
              <span class="ui-chip">Audit ready</span>
            </div>
            <div class="ui-cards">
              <div class="ui-card"><span>Lines billed</span><strong>4 / 4</strong><small>Completed lines</small></div>
              <div class="ui-card"><span>Shortage note</span><strong>Attached</strong><small>Back-order trail</small></div>
              <div class="ui-card"><span>Department hand-off</span><strong>Automated</strong><small>No manual re-entry</small></div>
            </div>
            <div class="ui-list">
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>Billing record created</strong><small>Completed</small></div>
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>Status history retained</strong><small>Draft → Review → Shortage → Fulfilled → Billed</small></div>
            </div>
            <div class="ui-buttons"><span class="ui-btn is-primary">View audit trail</span></div>`
        }
      ]
    },
    bri: {
      sideBrand: 'BRI Design',
      sideItems: ['Tokens', 'Components', 'SwiftUI', 'Audit'],
      steps: [
        {
          label: 'Tokens',
          state: 'Synced',
          tone: 'info',
          activeNav: 0,
          title: 'Figma design tokens',
          desc: 'Color, type, spacing, and radius are defined once at the source of truth before any component is built.',
          screenType: 'Token map',
          uiTitle: 'BRI Design System / Tokens',
          body: `
            <div class="ui-main-head">
              <div><p class="ui-kicker">FIGMA / DESIGN TOKENS</p><h5>Token source</h5></div>
              <span class="ui-chip">1 source of truth</span>
            </div>
            <div class="ui-token-list">
              <div class="ui-token"><i style="background:#0963DB"></i><b>color/brand/primary</b><span>#0963DB</span></div>
              <div class="ui-token"><i style="background:#B3C739"></i><b>color/accent/lime</b><span>#B3C739</span></div>
              <div class="ui-token"><i style="background:#001E42"></i><b>color/text/primary</b><span>#001E42</span></div>
              <div class="ui-token"><i style="background:#DCDCDC"></i><b>color/surface/border</b><span>#DCDCDC</span></div>
            </div>
            <div class="ui-checks">
              <div class="ui-check"><span>Naming convention</span><b>Semantic</b></div>
              <div class="ui-check"><span>Handoff format</span><b>Figma + code tokens</b></div>
            </div>`
        },
        {
          label: 'States',
          state: 'Specified',
          tone: 'info',
          activeNav: 1,
          title: 'Primary button state board',
          desc: 'Every interactive state is documented before developer handoff, including disabled and loading behavior.',
          screenType: 'Component state board',
          uiTitle: 'BRI Design System / Button states',
          body: `
            <div class="ui-main-head">
              <div><p class="ui-kicker">COMPONENT / PRIMARY BUTTON</p><h5>Interactive states</h5></div>
              <span class="ui-chip">6 states</span>
            </div>
            <div class="ui-state-buttons">
              <span class="ui-state-pill is-primary">Default</span>
              <span class="ui-state-pill is-hover">Hover</span>
              <span class="ui-state-pill is-pressed">Pressed</span>
              <span class="ui-state-pill is-disabled">Disabled</span>
              <span class="ui-state-pill is-loading">Loading</span>
              <span class="ui-state-pill">Focus</span>
            </div>
            <div class="ui-checks">
              <div class="ui-check"><span>Contrast check</span><b>Pass</b></div>
              <div class="ui-check"><span>Touch target</span><b>44px min</b></div>
              <div class="ui-check"><span>Loading copy</span><b>Defined</b></div>
            </div>`
        },
        {
          label: 'SwiftUI',
          state: '1:1 parity',
          tone: 'success',
          activeNav: 2,
          title: 'Same tokens in production SwiftUI',
          desc: 'The iOS component reads the same token names and values, keeping design and production code aligned.',
          screenType: 'Code + component preview',
          uiTitle: 'BRI Design System / SwiftUI',
          body: `
            <div class="ui-main-head">
              <div><p class="ui-kicker">PRODUCTION / SWIFTUI</p><h5>Token-backed component</h5></div>
              <span class="ui-chip">Parity check</span>
            </div>
            <div class="ui-code"><span class="c-key">struct</span> <span class="c-acc">PrimaryButton</span>: View {
  <span class="c-key">var</span> label: String
  <span class="c-key">var</span> body: some View {
    Text(label)
      .padding(.horizontal, <span class="c-acc">Spacing.md</span>)
      .background(Color.<span class="c-acc">brandPrimary</span>)
  }
}</div>
            <div class="ui-state-buttons"><span class="ui-state-pill is-primary">Continue</span></div>
            <div class="ui-checks">
              <div class="ui-check"><span>Figma token</span><b>Matched</b></div>
              <div class="ui-check"><span>SwiftUI value</span><b>Matched</b></div>
            </div>`
        },
        {
          label: 'Released',
          state: 'Approved',
          tone: 'success',
          activeNav: 3,
          title: 'Handoff and visual audit',
          desc: 'Design and engineering review states together, catching drift before enterprise mobile deployment.',
          screenType: 'Audit checklist',
          uiTitle: 'BRI Design System / Release audit',
          body: `
            <div class="ui-main-head">
              <div><p class="ui-kicker">RELEASE / VISUAL AUDIT</p><h5>Ready for handoff</h5></div>
              <span class="ui-chip">4 checks passed</span>
            </div>
            <div class="ui-checks">
              <div class="ui-check"><span>Design token parity</span><b>Pass</b></div>
              <div class="ui-check"><span>Component states covered</span><b>Pass</b></div>
              <div class="ui-check"><span>Accessibility labels</span><b>Pass</b></div>
              <div class="ui-check"><span>1:1 visual diff</span><b>Pass</b></div>
            </div>
            <div class="ui-list">
              <div class="ui-list-row is-ok"><span class="dot"></span><strong>UI implementation debt avoided</strong><small>Shared component standards</small></div>
            </div>
            <div class="ui-buttons"><span class="ui-btn is-primary">Approve release</span></div>`
        }
      ]
    }
  };

  const tabs = Array.from(showcase.querySelectorAll('.flow-tab'));
  const panels = Array.from(showcase.querySelectorAll('.flow-panel'));

  function renderStep(panel, flowKey, stepIndex) {
    const flow = flows[flowKey];
    const step = flow.steps[stepIndex];
    if (!step) return;

    const stepsHost = panel.querySelector('[data-flow-steps]');
    if (!stepsHost.dataset.ready) {
      stepsHost.innerHTML = flow.steps.map((item, index) => `
        <li><button class="flow-step" type="button" data-step="${index}" aria-pressed="false">
          <span class="step-index">0${index + 1}</span>${item.label}
        </button></li>`).join('');
      stepsHost.dataset.ready = 'true';
      stepsHost.querySelectorAll('.flow-step').forEach((button) => {
        button.addEventListener('click', () => renderStep(panel, flowKey, Number(button.dataset.step)));
      });
    }

    stepsHost.querySelectorAll('.flow-step').forEach((button, index) => {
      const active = index === stepIndex;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const status = panel.querySelector('[data-ui-status]');
    status.textContent = step.state;
    status.dataset.tone = step.tone;

    panel.querySelector('[data-ui-title]').textContent = step.uiTitle;
    panel.querySelector('[data-ui-body]').innerHTML = `
      <aside class="ui-side" aria-hidden="true">
        <span class="ui-side-brand">${flow.sideBrand}</span>
        ${flow.sideItems.map((item, index) => `<i class="${index === step.activeNav ? 'is-active' : ''}">${item}</i>`).join('')}
      </aside>
      <div class="ui-main">${step.body}</div>`;

    panel.querySelector('[data-inspector-state]').textContent = step.state;
    panel.querySelector('[data-inspector-title]').textContent = step.title;
    panel.querySelector('[data-inspector-desc]').textContent = step.desc;
    panel.querySelector('[data-inspector-screen]').textContent = step.screenType;

    const rail = panel.querySelector('[data-state-rail]');
    rail.innerHTML = flow.steps.map((item, index) => `
      <button class="state-pill ${index === stepIndex ? 'is-active' : ''}" type="button" data-step="${index}" aria-label="Show state: ${item.state}">${item.state}</button>`).join('');
    rail.querySelectorAll('.state-pill').forEach((button) => {
      button.addEventListener('click', () => renderStep(panel, flowKey, Number(button.dataset.step)));
    });
  }

  function activateFlow(flowKey, focusPanel = false) {
    tabs.forEach((tab) => {
      const active = tab.dataset.flow === flowKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
      if (active && focusPanel) tab.focus();
    });
    panels.forEach((panel) => {
      const active = panel.dataset.flowPanel === flowKey;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
    const panel = panels.find((item) => item.dataset.flowPanel === flowKey);
    if (panel) renderStep(panel, flowKey, 0);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateFlow(tab.dataset.flow));
    tab.addEventListener('keydown', (event) => {
      const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      tabs[next].focus();
      activateFlow(tabs[next].dataset.flow);
    });
  });

  Object.keys(flows).forEach((flowKey) => {
    const panel = panels.find((item) => item.dataset.flowPanel === flowKey);
    if (panel) {
      renderStep(panel, flowKey, 0);
      panel.querySelector('[data-flow-inspector]')?.setAttribute('aria-live', 'polite');
    }
  });
})();
