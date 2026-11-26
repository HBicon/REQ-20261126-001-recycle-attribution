(() => {
  "use strict";

  const STORAGE_RULES = "req-20261126-recycle-attribution-rules";
  const STORAGE_LOGS = "req-20261126-recycle-attribution-logs";

  const DEFAULT_RULES = [
    {
      id: "R-001",
      name: "闲鱼兜底回收归自营",
      department: "自营",
      trigger: "按渠道",
      value: "闲鱼兜底回收",
      recycleType: "闲鱼兜底回收",
      status: "启用",
      priority: 10,
      operator: "运营同学",
      updatedAt: "2026-11-25 16:20",
      description: "命中闲鱼兜底回收渠道后，将订单归属更新为自营。"
    },
    {
      id: "R-002",
      name: "指定买家手机号归生态",
      department: "生态",
      trigger: "按买家手机号",
      value: "138****0001, 139****0002",
      recycleType: "生态机器人回收",
      status: "启用",
      priority: 40,
      operator: "运营同学",
      updatedAt: "2026-11-24 10:12",
      description: "指定买家成交时，将订单归属更新为生态。"
    },
    {
      id: "R-003",
      name: "生态机器人成交归生态",
      department: "生态",
      trigger: "按机器人类型",
      value: "包销机器人、无人报价机器人、兜底保价一口价机器人",
      recycleType: "生态机器人回收",
      status: "启用",
      priority: 50,
      operator: "系统管理员",
      updatedAt: "2026-11-22 09:30",
      description: "生态业务单元配置的机器人成交时，更新订单归属。"
    },
    {
      id: "R-004",
      name: "保值换新买家中标归生态",
      department: "生态",
      trigger: "保值换新",
      value: "买家中标",
      recycleType: "保值换新",
      status: "启用",
      priority: 20,
      operator: "运营同学",
      updatedAt: "2026-11-20 15:44",
      description: "保值换新回收单按买家中标结果更新归属。"
    },
    {
      id: "R-005",
      name: "买家售后退回归生态",
      department: "生态",
      trigger: "买家售后退款",
      value: "成交后发起售后",
      recycleType: "买家售后退款",
      status: "启用",
      priority: 60,
      operator: "系统管理员",
      updatedAt: "2026-11-18 11:08",
      description: "买家成交后发起售后订单，将归属更新为生态。"
    },
    {
      id: "R-006",
      name: "企业购订单归自营",
      department: "自营",
      trigger: "企业购",
      value: "买家报企业购订单",
      recycleType: "企业购",
      status: "启用",
      priority: 30,
      operator: "运营同学",
      updatedAt: "2026-11-16 14:25",
      description: "企业购订单成交后，将订单归属更新为自营。"
    }
  ];

  const DEFAULT_LOGS = [
    {
      id: "L-006",
      type: "规则变更",
      ruleId: "R-001",
      title: "更新闲鱼兜底回收规则",
      detail: "关联回收类型更新为“闲鱼兜底回收”，最终归属保持为自营。",
      operator: "运营同学",
      time: "2026-11-25 16:20"
    },
    {
      id: "L-005",
      type: "归属扭转",
      ruleId: "R-005",
      title: "订单 OX-20261125-0842 发生归属扭转",
      detail: "买家售后退款命中规则，订单归属由自营更新为生态。",
      operator: "系统",
      time: "2026-11-25 13:06"
    },
    {
      id: "L-004",
      type: "规则发布",
      ruleId: "R-002",
      title: "发布指定买家手机号规则",
      detail: "规则已启用，执行优先级 P40，可参与订单成交匹配。",
      operator: "运营同学",
      time: "2026-11-24 10:12"
    },
    {
      id: "L-003",
      type: "规则变更",
      ruleId: "R-003",
      title: "调整生态机器人规则",
      detail: "机器人范围更新为包销、无人报价、兜底保价一口价机器人。",
      operator: "系统管理员",
      time: "2026-11-22 09:30"
    },
    {
      id: "L-002",
      type: "归属扭转",
      ruleId: "R-004",
      title: "订单 OX-20261121-0517 发生归属扭转",
      detail: "保值换新订单命中买家中标条件，最终归属更新为生态。",
      operator: "系统",
      time: "2026-11-21 17:48"
    },
    {
      id: "L-001",
      type: "规则发布",
      ruleId: "R-006",
      title: "发布企业购订单规则",
      detail: "企业购订单归自营规则已启用，执行优先级 P30。",
      operator: "运营同学",
      time: "2026-11-16 14:25"
    }
  ];

  const PAGE_META = {
    flow: { title: "业务流程", group: "工作台" },
    rules: { title: "归属规则", group: "配置" },
    records: { title: "变更记录", group: "规则与事件" },
    simulator: { title: "规则试算", group: "验证与追溯" }
  };

  const PRIORITY_BY_TRIGGER = {
    按渠道: 10,
    保值换新: 20,
    企业购: 30,
    按买家手机号: 40,
    按机器人类型: 50,
    买家售后退款: 60,
    买家售前取消: 70
  };

  const TRIGGER_DESCRIPTIONS = {
    按渠道: "成交渠道匹配后，将订单归属更新为配置部门。",
    按买家手机号: "指定买家手机号成交时，直接更新订单归属部门。",
    按机器人类型: "指定机器人成交时更新归属，支持选择多个机器人。",
    保值换新: "回收订单类型为保值换新，按买家是否中标判断最终归属。",
    企业购: "买家报企业购订单成交时，更新最终归属部门。",
    买家售后退款: "买家成交后发起售后订单，按规则更新归属。",
    买家售前取消: "买家成交后取消中标，订单不属于任一买家时更新归属。"
  };

  const state = {
    rules: readStored(STORAGE_RULES, DEFAULT_RULES),
    logs: readStored(STORAGE_LOGS, DEFAULT_LOGS),
    editingId: null,
    filters: {
      search: "",
      department: "",
      trigger: "",
      status: ""
    },
    branchFilter: "all",
    selectedFlowNode: "order"
  };

  const elements = {
    ruleBody: document.getElementById("rule-table-body"),
    ruleEmpty: document.getElementById("rule-empty"),
    resultCount: document.getElementById("rule-result-count"),
    activeCount: document.getElementById("stat-active"),
    menuCount: document.getElementById("menu-rule-count"),
    ruleSearch: document.getElementById("rule-search"),
    ruleDepartment: document.getElementById("rule-department"),
    ruleTrigger: document.getElementById("rule-trigger"),
    ruleStatus: document.getElementById("rule-status"),
    ruleDialog: document.getElementById("rule-dialog"),
    ruleDialogTitle: document.getElementById("rule-dialog-title"),
    ruleForm: document.getElementById("rule-form"),
    formModeLabel: document.getElementById("form-mode-label"),
    detailDialog: document.getElementById("detail-dialog"),
    detailTitle: document.getElementById("detail-dialog-title"),
    detailEyebrow: document.getElementById("detail-dialog-eyebrow"),
    detailSubtitle: document.getElementById("detail-dialog-subtitle"),
    detailBody: document.getElementById("detail-dialog-body"),
    toastRegion: document.getElementById("toast-region"),
    flowInspectorTitle: document.getElementById("flow-inspector-title"),
    flowInspectorDescription: document.getElementById("flow-inspector-description"),
    flowInspectorRules: document.getElementById("flow-inspector-rules")
  };

  function readStored(key, fallback) {
    try {
      const value = window.localStorage.getItem(key);
      if (!value) return structuredClone(fallback);
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : structuredClone(fallback);
    } catch (error) {
      return structuredClone(fallback);
    }
  }

  function writeStored(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // The prototype still works when storage is unavailable.
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function nowText() {
    return new Intl.DateTimeFormat("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    })
      .format(new Date())
      .replaceAll("/", "-");
  }

  function createId(prefix) {
    return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
  }

  function ownerClass(department) {
    return department === "生态" ? "is-ecology" : "is-self";
  }

  function getFilteredRules() {
    const search = state.filters.search.trim().toLowerCase();
    return [...state.rules]
      .filter((rule) => {
        if (state.filters.department && rule.department !== state.filters.department) return false;
        if (state.filters.trigger && rule.trigger !== state.filters.trigger) return false;
        if (state.filters.status && rule.status !== state.filters.status) return false;
        if (!search) return true;
        return [rule.name, rule.value, rule.recycleType, rule.trigger, rule.operator]
          .join(" ")
          .toLowerCase()
          .includes(search);
      })
      .sort((a, b) => a.priority - b.priority || a.name.localeCompare(b.name, "zh-CN"));
  }

  function renderRules() {
    const rules = getFilteredRules();
    const active = state.rules.filter((rule) => rule.status === "启用").length;
    elements.activeCount.textContent = String(active);
    elements.menuCount.textContent = String(active);
    elements.resultCount.textContent = `共 ${rules.length} 条规则`;
    elements.ruleEmpty.hidden = rules.length > 0;

    elements.ruleBody.innerHTML = rules
      .map(
        (rule) => `
          <tr>
            <td>
              <div class="rule-name-cell">
                <strong>${escapeHtml(rule.name)}</strong>
                <small>${escapeHtml(rule.id)} · P${escapeHtml(rule.priority)}</small>
              </div>
            </td>
            <td><span class="owner-badge ${ownerClass(rule.department)}">${escapeHtml(rule.department)}</span></td>
            <td><span class="condition-badge">${escapeHtml(rule.trigger)}</span></td>
            <td>${escapeHtml(rule.value || "按订单事件自动判断")}</td>
            <td>${escapeHtml(rule.recycleType)}</td>
            <td>
              <span class="status-badge ${rule.status === "启用" ? "is-active" : "is-inactive"}">${escapeHtml(rule.status)}</span>
            </td>
            <td>
              <div class="operator-cell">
                <strong>${escapeHtml(rule.operator)}</strong>
                <span>${escapeHtml(rule.updatedAt)}</span>
              </div>
            </td>
            <td>
              <div class="table-actions">
                <button class="table-link" type="button" data-action="edit" data-id="${escapeHtml(rule.id)}">编辑</button>
                <button class="table-link is-muted" type="button" data-action="log" data-id="${escapeHtml(rule.id)}">日志</button>
                <label class="active-switch" title="${rule.status === "启用" ? "停用规则" : "启用规则"}">
                  <span class="sr-only">切换 ${escapeHtml(rule.name)} 状态</span>
                  <input type="checkbox" data-action="toggle" data-id="${escapeHtml(rule.id)}" ${rule.status === "启用" ? "checked" : ""} />
                  <i aria-hidden="true"></i>
                </label>
              </div>
            </td>
          </tr>
        `
      )
      .join("");
  }

  function applyFilters() {
    state.filters = {
      search: elements.ruleSearch.value,
      department: elements.ruleDepartment.value,
      trigger: elements.ruleTrigger.value,
      status: elements.ruleStatus.value
    };
    renderRules();
  }

  function resetFilters() {
    elements.ruleSearch.value = "";
    elements.ruleDepartment.value = "";
    elements.ruleTrigger.value = "";
    elements.ruleStatus.value = "";
    applyFilters();
  }

  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast${type === "error" ? " is-error" : ""}`;
    toast.setAttribute("role", "status");
    toast.textContent = String(message);
    elements.toastRegion.appendChild(toast);
    window.setTimeout(() => {
      toast.classList.add("is-leaving");
      window.setTimeout(() => toast.remove(), 200);
    }, 3000);
  }

  function openDialog(dialog) {
    if (!dialog || dialog.open) return;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function closeDialog(dialog) {
    if (!dialog?.open) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  function setConditionVisibility(trigger) {
    document.querySelectorAll("[data-condition]").forEach((section) => {
      if (section.dataset.condition === "fixed") {
        section.hidden = !["保值换新", "企业购", "买家售后退款", "买家售前取消"].includes(trigger);
      } else {
        section.hidden = section.dataset.condition !== trigger;
      }
    });
    const fixed = document.getElementById("fixed-condition-copy");
    if (fixed) fixed.textContent = TRIGGER_DESCRIPTIONS[trigger] || "";
    document.getElementById("form-priority").value =
      `P${PRIORITY_BY_TRIGGER[trigger] || 90} · ${trigger}`;
  }

  function resetRuleForm() {
    elements.ruleForm.reset();
    document.getElementById("form-enabled").checked = true;
    document.getElementById("form-channel").value = "";
    document.getElementById("form-phone").value = "";
    document.querySelectorAll('input[name="robot"]').forEach((input) => {
      input.checked = false;
    });
    document.querySelector('input[name="department"][value="生态"]').checked = true;
    setConditionVisibility("按渠道");
  }

  function openRuleDialog(ruleId = null) {
    state.editingId = ruleId;
    resetRuleForm();
    const rule = ruleId ? state.rules.find((item) => item.id === ruleId) : null;

    if (rule) {
      elements.ruleDialogTitle.textContent = "编辑订单归属";
      elements.formModeLabel.textContent = `编辑 ${rule.id}`;
      document.getElementById("form-rule-name").value = rule.name;
      document.querySelector(`input[name="department"][value="${rule.department}"]`).checked = true;
      document.getElementById("form-trigger").value = rule.trigger;
      document.getElementById("form-recycle-type").value = rule.recycleType;
      document.getElementById("form-enabled").checked = rule.status === "启用";
      document.getElementById("form-description").value = rule.description || "";
      setConditionVisibility(rule.trigger);

      if (rule.trigger === "按渠道") {
        document.getElementById("form-channel").value = rule.value;
      } else if (rule.trigger === "按买家手机号") {
        document.getElementById("form-phone").value = rule.value;
      } else if (rule.trigger === "按机器人类型") {
        const selected = new Set(rule.value.split("、"));
        document.querySelectorAll('input[name="robot"]').forEach((input) => {
          input.checked = selected.has(input.value);
        });
      }
    } else {
      elements.ruleDialogTitle.textContent = "配置订单归属";
      elements.formModeLabel.textContent = "新增规则";
    }

    openDialog(elements.ruleDialog);
    window.requestAnimationFrame(() => document.getElementById("form-rule-name").focus());
  }

  function getConditionValue(trigger) {
    if (trigger === "按渠道") return document.getElementById("form-channel").value.trim();
    if (trigger === "按买家手机号") return document.getElementById("form-phone").value.trim();
    if (trigger === "按机器人类型") {
      return Array.from(document.querySelectorAll('input[name="robot"]:checked'))
        .map((input) => input.value)
        .join("、");
    }
    return {
      保值换新: "买家中标",
      企业购: "买家报企业购订单",
      买家售后退款: "成交后发起售后",
      买家售前取消: "买家取消中标"
    }[trigger] || "按订单事件自动判断";
  }

  function saveRule(event) {
    event.preventDefault();
    const name = document.getElementById("form-rule-name").value.trim();
    const department = document.querySelector('input[name="department"]:checked').value;
    const trigger = document.getElementById("form-trigger").value;
    const recycleType = document.getElementById("form-recycle-type").value;
    const value = getConditionValue(trigger);

    if (!name || !department || !trigger || !recycleType) {
      showToast("请填写规则名称、归属部门、触发条件和关联回收类型", "error");
      return;
    }

    if (!value) {
      showToast(
        trigger === "按机器人类型" ? "请至少选择一个机器人" : "请补充触发值",
        "error"
      );
      return;
    }

    const existing = state.editingId
      ? state.rules.find((rule) => rule.id === state.editingId)
      : null;
    const timestamp = nowText();
    const rule = {
      id: existing?.id || createId("R"),
      name,
      department,
      trigger,
      value,
      recycleType,
      status: document.getElementById("form-enabled").checked ? "启用" : "停用",
      priority: PRIORITY_BY_TRIGGER[trigger] || 90,
      operator: "运营管理员",
      updatedAt: timestamp,
      description: document.getElementById("form-description").value.trim()
    };

    if (existing) {
      state.rules = state.rules.map((item) => (item.id === rule.id ? rule : item));
    } else {
      state.rules.unshift(rule);
    }

    state.logs.unshift({
      id: createId("L"),
      type: existing ? "规则变更" : "规则发布",
      ruleId: rule.id,
      title: `${existing ? "更新" : "新建"}规则“${rule.name}”`,
      detail: `最终归属为${rule.department}，触发条件为${rule.trigger}，关联回收类型为${rule.recycleType}。`,
      operator: "运营管理员",
      time: timestamp
    });

    writeStored(STORAGE_RULES, state.rules);
    writeStored(STORAGE_LOGS, state.logs);
    closeDialog(elements.ruleDialog);
    renderRules();
    renderRecords();
    showToast(existing ? "规则已更新并生效" : "新规则已保存并生效");
  }

  function toggleRule(ruleId, checkbox) {
    const rule = state.rules.find((item) => item.id === ruleId);
    if (!rule) return;
    rule.status = checkbox.checked ? "启用" : "停用";
    rule.updatedAt = nowText();
    rule.operator = "运营管理员";
    state.logs.unshift({
      id: createId("L"),
      type: "规则变更",
      ruleId: rule.id,
      title: `${rule.status === "启用" ? "启用" : "停用"}规则“${rule.name}”`,
      detail: rule.status === "启用"
        ? "规则已恢复参与订单成交匹配。"
        : "规则已停止参与新增订单匹配，历史记录保留。",
      operator: "运营管理员",
      time: rule.updatedAt
    });
    writeStored(STORAGE_RULES, state.rules);
    writeStored(STORAGE_LOGS, state.logs);
    renderRules();
    renderRecords();
    showToast(`规则已${rule.status === "启用" ? "启用" : "停用"}`);
  }

  function confirmAction({ title, message, confirmText = "确认", tone = "default" }) {
    return new Promise((resolve) => {
      elements.detailEyebrow.textContent = tone === "danger" ? "IRREVERSIBLE ACTION" : "CONFIRM ACTION";
      elements.detailTitle.textContent = title;
      elements.detailSubtitle.textContent = message;
      elements.detailBody.innerHTML = `
        <div class="confirm-copy">
          <span class="confirm-icon ${tone === "danger" ? "is-danger" : ""}" aria-hidden="true">${tone === "danger" ? "!" : "i"}</span>
          <p>${escapeHtml(message)}</p>
        </div>
        <div class="confirm-actions">
          <button class="button" type="button" data-confirm-cancel>取消</button>
          <button class="button ${tone === "danger" ? "button-danger" : "button-primary"}" type="button" data-confirm-ok>${escapeHtml(confirmText)}</button>
        </div>
      `;

      let settled = false;
      const finish = (result) => {
        if (settled) return;
        settled = true;
        closeDialog(elements.detailDialog);
        resolve(result);
      };

      elements.detailBody.querySelector("[data-confirm-ok]").addEventListener("click", () => finish(true), { once: true });
      elements.detailBody.querySelector("[data-confirm-cancel]").addEventListener("click", () => finish(false), { once: true });
      elements.detailDialog.addEventListener("close", () => finish(false), { once: true });
      openDialog(elements.detailDialog);
      window.requestAnimationFrame(() => elements.detailBody.querySelector("[data-confirm-ok]").focus());
    });
  }

  async function clearDemoData() {
    const confirmed = await confirmAction({
      title: "重置演示数据",
      message: "将清除当前浏览器中新增或修改的规则与操作记录，并恢复初始脱敏演示数据。",
      confirmText: "恢复初始数据",
      tone: "danger"
    });
    if (!confirmed) return;
    try {
      window.localStorage.removeItem(STORAGE_RULES);
      window.localStorage.removeItem(STORAGE_LOGS);
    } catch (error) {
      // Reset still applies to the in-memory data if storage is unavailable.
    }
    state.rules = structuredClone(DEFAULT_RULES);
    state.logs = structuredClone(DEFAULT_LOGS);
    state.filters = { search: "", department: "", trigger: "", status: "" };
    elements.ruleSearch.value = "";
    elements.ruleDepartment.value = "";
    elements.ruleTrigger.value = "";
    elements.ruleStatus.value = "";
    renderRules();
    renderRecords();
    showToast("已恢复初始脱敏演示数据");
  }

  function auditListHtml(logs) {
    return `
      <ol class="audit-list">
        ${logs
          .map(
            (log) => `
              <li>
                <span class="audit-marker" aria-hidden="true"></span>
                <div class="audit-entry">
                  <strong>${escapeHtml(log.title)}</strong>
                  <p>${escapeHtml(log.detail)}</p>
                  <small>${escapeHtml(log.type)} · ${escapeHtml(log.operator)} · ${escapeHtml(log.time)}</small>
                </div>
              </li>
            `
          )
          .join("")}
      </ol>
    `;
  }

  function showRuleLog(ruleId) {
    const rule = state.rules.find((item) => item.id === ruleId);
    if (!rule) return;
    const logs = state.logs.filter((log) => log.ruleId === ruleId);
    elements.detailEyebrow.textContent = "RULE AUDIT TRAIL";
    elements.detailTitle.textContent = `${rule.name} · 变更记录`;
    elements.detailSubtitle.textContent = `${rule.id} · 当前${rule.status} · P${rule.priority}`;
    elements.detailBody.innerHTML = logs.length
      ? auditListHtml(logs)
      : '<div class="empty-state" style="min-height:220px"><strong>暂无独立变更记录</strong><span>该规则尚未在当前演示会话中发生修改。</span></div>';
    openDialog(elements.detailDialog);
  }

  function openHelpDialog() {
    elements.detailEyebrow.textContent = "QUICK GUIDE";
    elements.detailTitle.textContent = "交互操作说明";
    elements.detailSubtitle.textContent = "原型中的修改会保存在当前浏览器。";
    elements.detailBody.innerHTML = `
      <ol class="help-list">
        <li><span>01</span><div><strong>查看业务路径</strong><p>在“业务流程”中切换买家成交和自营扭转分支，点击节点可查看说明与关联规则。</p></div></li>
        <li><span>02</span><div><strong>配置归属规则</strong><p>进入“归属规则”，新建或编辑规则；触发条件会动态显示需要填写的触发值。</p></div></li>
        <li><span>03</span><div><strong>验证规则优先级</strong><p>在“规则试算”中模拟订单事件，系统会按渠道、保值换新、企业购等优先级计算。</p></div></li>
        <li><span>04</span><div><strong>追溯变更</strong><p>保存、启停规则会生成日志，可在规则行内或“变更记录”页面查看。</p></div></li>
      </ol>
      <div class="help-reset">
        <div><strong>恢复初始状态</strong><p>清除当前浏览器里的演示修改，不影响其他评审设备。</p></div>
        <button class="button button-danger-quiet" id="reset-demo-data" type="button">重置数据</button>
      </div>
    `;
    elements.detailBody.querySelector("#reset-demo-data").addEventListener("click", clearDemoData);
    openDialog(elements.detailDialog);
  }

  function navigate(pageName) {
    const pageKey = PAGE_META[pageName] ? pageName : "flow";
    if (window.location.hash !== `#${pageKey}`) {
      window.location.hash = pageKey;
    } else {
      applyPage(pageKey);
    }
    window.AdminShell?.closeMenu();
  }

  function applyPage(pageName) {
    const pageKey = PAGE_META[pageName] ? pageName : "flow";
    document.querySelectorAll("[data-page]").forEach((page) => {
      const active = page.dataset.page === pageKey;
      page.classList.toggle("is-active", active);
      page.hidden = !active;
    });

    document.querySelectorAll(".nav-item").forEach((item) => {
      const active = item.dataset.nav === pageKey;
      item.classList.toggle("is-active", active);
      if (active) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });

    const meta = PAGE_META[pageKey];
    document.getElementById("admin-header-title").textContent = meta.title;
    document.getElementById("breadcrumb-group").textContent = meta.group;
    document.getElementById("breadcrumb-current").textContent = meta.title;
    document.title = `${meta.title}｜回收单归属规则`;
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderRecords() {
    const filter = document.getElementById("record-type")?.value || "";
    const logs = [...state.logs]
      .filter((log) => !filter || log.type === filter)
      .sort((a, b) => b.time.localeCompare(a.time, "zh-CN"));
    const timeline = document.getElementById("record-timeline");
    if (!timeline) return;

    if (!logs.length) {
      timeline.innerHTML = `
        <div class="empty-state" style="min-height:420px">
          <div class="empty-icon" aria-hidden="true">⌕</div>
          <strong>没有匹配的变更记录</strong>
          <span>切换事件类型后重试。</span>
        </div>
      `;
      return;
    }

    timeline.innerHTML = logs
      .map((log) => {
        const iconClass = log.type === "归属扭转"
          ? "is-event"
          : log.type === "规则发布"
            ? "is-release"
            : "";
        const icon = log.type === "归属扭转" ? "扭" : log.type === "规则发布" ? "发" : "改";
        return `
          <article class="timeline-item">
            <span class="timeline-icon ${iconClass}" aria-hidden="true">${icon}</span>
            <div class="timeline-content">
              <strong>${escapeHtml(log.title)}</strong>
              <p>${escapeHtml(log.detail)}</p>
              <span class="timeline-operator">${escapeHtml(log.type)} · ${escapeHtml(log.operator)}</span>
            </div>
            <time class="timeline-time">${escapeHtml(log.time)}</time>
          </article>
        `;
      })
      .join("");
  }

  function csvEscape(value) {
    return `"${String(value ?? "").replaceAll('"', '""')}"`;
  }

  function downloadCsv(filename, rows) {
    const csv = `\uFEFF${rows.map((row) => row.map(csvEscape).join(",")).join("\r\n")}`;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  function exportRules() {
    const rules = getFilteredRules();
    const rows = [
      ["规则编号", "规则名称", "最终归属", "触发条件", "触发值", "关联回收类型", "状态", "优先级", "操作人", "更新时间"],
      ...rules.map((rule) => [
        rule.id,
        rule.name,
        rule.department,
        rule.trigger,
        rule.value,
        rule.recycleType,
        rule.status,
        `P${rule.priority}`,
        rule.operator,
        rule.updatedAt
      ])
    ];
    downloadCsv("回收单归属规则-脱敏演示.csv", rows);
    showToast(`已导出 ${rules.length} 条规则`);
  }

  function exportRecords() {
    const rows = [
      ["记录编号", "事件类型", "标题", "详情", "操作人", "时间"],
      ...state.logs.map((log) => [log.id, log.type, log.title, log.detail, log.operator, log.time])
    ];
    downloadCsv("回收单归属变更记录-脱敏演示.csv", rows);
    showToast("变更记录已导出");
  }

  function setBranchFilter(filter) {
    state.branchFilter = filter;
    document.querySelectorAll("[data-branch-filter]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.branchFilter === filter);
    });
    document.querySelectorAll("[data-branch]").forEach((branch) => {
      const branchName = branch.dataset.branch;
      branch.classList.toggle("is-dimmed", filter !== "all" && filter !== branchName);
      branch.classList.toggle("is-focused", filter === branchName);
    });
  }

  function selectFlowNode(node) {
    if (!node) return;
    document.querySelectorAll("[data-flow-node]").forEach((item) => {
      item.classList.toggle("is-selected", item === node);
    });
    state.selectedFlowNode = node.dataset.flowNode;
    elements.flowInspectorTitle.textContent = node.dataset.nodeTitle || "节点说明";
    elements.flowInspectorDescription.textContent = node.dataset.nodeDescription || "";
    elements.flowInspectorRules.textContent = node.dataset.nodeRules || "无";
  }

  function buildTrace(context, matchedRule) {
    const logical = computeLogicalRules(context);
    const definitions = [
      { trigger: "按渠道", priority: 10, active: Boolean(context.channel), detail: context.channel || "未指定渠道" },
      { trigger: "保值换新", priority: 20, active: context.orderType === "tradein", detail: context.orderType === "tradein" ? "订单类型命中" : "未触发" },
      { trigger: "企业购", priority: 30, active: context.orderType === "enterprise", detail: context.orderType === "enterprise" ? "订单类型命中" : "未触发" },
      { trigger: "按买家手机号", priority: 40, active: context.phoneHit, detail: context.phoneHit ? "手机号命中" : "未触发" },
      { trigger: "按机器人类型", priority: 50, active: Boolean(context.robot), detail: context.robot || "未指定机器人" },
      { trigger: "买家售后退款", priority: 60, active: context.orderType === "aftersale", detail: context.orderType === "aftersale" ? "售后事件命中" : "未触发" },
      { trigger: "买家售前取消", priority: 70, active: context.orderType === "cancel", detail: context.orderType === "cancel" ? "取消事件命中" : "未触发" }
    ];

    return definitions.map((item) => {
      const rule = logical.find((entry) => entry.trigger === item.trigger);
      const hit = matchedRule?.id === rule?.id;
      const status = hit
        ? "最高命中"
        : rule
          ? "已执行"
          : item.active
            ? "无启用规则"
            : "未触发";
      return `
        <li class="${hit ? "is-hit" : ""}">
          <span>${hit ? "✓" : "·"}</span>
          <div><b>${escapeHtml(item.trigger)}</b> · ${escapeHtml(item.detail)}</div>
          <em>P${item.priority} ${status}</em>
        </li>
      `;
    }).join("");
  }

  function computeLogicalRules(context) {
    return state.rules
      .filter((rule) => rule.status === "启用")
      .filter((rule) => {
        if (rule.trigger === "按渠道") {
          return Boolean(context.channel) &&
            (rule.value === context.channel || rule.value.split(/[、,，]/).map((item) => item.trim()).includes(context.channel));
        }
        if (rule.trigger === "保值换新") return context.orderType === "tradein";
        if (rule.trigger === "企业购") return context.orderType === "enterprise";
        if (rule.trigger === "按买家手机号") return context.phoneHit;
        if (rule.trigger === "按机器人类型") {
          return Boolean(context.robot) && rule.value.split(/[、,，]/).map((item) => item.trim()).includes(context.robot);
        }
        if (rule.trigger === "买家售后退款") return context.orderType === "aftersale";
        if (rule.trigger === "买家售前取消") return context.orderType === "cancel";
        return false;
      })
      .sort((a, b) => a.priority - b.priority || a.id.localeCompare(b.id));
  }

  function runSimulation(event) {
    event.preventDefault();
    const context = {
      buyer: document.getElementById("sim-buyer").value,
      orderType: document.getElementById("sim-order-type").value,
      channel: document.getElementById("sim-channel").value,
      robot: document.getElementById("sim-robot").value,
      phoneHit: document.getElementById("sim-phone-hit").checked
    };
    if (context.orderType === "cancel" && context.buyer !== "buyer") {
      showToast("买家售前取消仅适用于买家中标后的场景", "error");
      document.getElementById("sim-buyer").value = "buyer";
      context.buyer = "buyer";
    }

    const initialOwner = context.buyer === "buyer" ? "生态" : "自营";
    const matched = computeLogicalRules(context)[0] || null;
    const finalOwner = matched ? matched.department : initialOwner;
    const changed = finalOwner !== initialOwner;

    document.getElementById("simulator-empty").hidden = true;
    document.getElementById("simulator-result").hidden = false;

    const status = document.getElementById("sim-result-status");
    status.textContent = matched ? (changed ? "命中规则 · 归属已扭转" : "命中规则 · 归属保持") : "未命中扭转规则";
    status.classList.toggle("is-neutral", !matched);
    document.getElementById("sim-result-code").textContent =
      `SIM-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${String(Math.floor(Math.random() * 900) + 100)}`;
    document.getElementById("sim-initial-owner").textContent = initialOwner;
    document.getElementById("sim-final-owner").textContent = finalOwner;
    document.getElementById("sim-change-label").textContent = changed ? "发生 1 次扭转" : "归属未改变";

    const finalBox = document.querySelector(".owner-box.is-final");
    finalBox.classList.toggle("is-self", finalOwner === "自营");
    finalBox.classList.toggle("is-ecology", finalOwner === "生态");

    document.getElementById("sim-priority-badge").textContent = matched ? `P${matched.priority}` : "—";
    document.getElementById("sim-rule-name").textContent = matched ? matched.name : "未命中归属扭转规则";
    document.getElementById("sim-rule-reason").textContent = matched
      ? `订单满足“${matched.trigger}”条件，命中当前优先级最高的启用规则。`
      : "当前事件没有匹配启用规则，订单保持按成交标记生成的初始归属。";
    document.getElementById("sim-recycle-type").textContent = matched ? matched.recycleType : "沿用原始回收类型";
    document.getElementById("sim-trace-list").innerHTML = buildTrace(context, matched);
    document.querySelector(".result-panel").scrollIntoView({ block: "nearest", behavior: "smooth" });
    showToast(matched ? `试算完成：最终归属${finalOwner}` : `试算完成：保持${initialOwner}归属`);
  }

  function bindEvents() {
    window.addEventListener("hashchange", () => {
      applyPage(window.location.hash.replace(/^#/, "") || "flow");
    });

    document.querySelectorAll('a[data-nav]').forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        navigate(link.dataset.nav);
      });
    });

    document.getElementById("apply-filter").addEventListener("click", applyFilters);
    document.getElementById("reset-filter").addEventListener("click", resetFilters);
    elements.ruleSearch.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        applyFilters();
      }
    });

    document.getElementById("refresh-rules").addEventListener("click", () => {
      renderRules();
      showToast("规则列表已刷新");
    });

    elements.ruleBody.addEventListener("click", (event) => {
      const actionElement = event.target.closest("[data-action]");
      if (!actionElement || actionElement.dataset.action === "toggle") return;
      const { action, id } = actionElement.dataset;
      if (action === "edit") openRuleDialog(id);
      if (action === "log") showRuleLog(id);
    });

    elements.ruleBody.addEventListener("change", (event) => {
      const input = event.target.closest('[data-action="toggle"]');
      if (input) toggleRule(input.dataset.id, input);
    });

    document.querySelector("[data-empty-reset]")?.addEventListener("click", resetFilters);
    document.getElementById("rules-create").addEventListener("click", () => openRuleDialog());
    document.getElementById("header-create-rule").addEventListener("click", () => openRuleDialog());
    document.getElementById("flow-create-rule").addEventListener("click", () => openRuleDialog());
    document.getElementById("export-rules").addEventListener("click", exportRules);
    document.getElementById("records-export").addEventListener("click", exportRecords);
    document.getElementById("open-help").addEventListener("click", openHelpDialog);

    document.getElementById("form-trigger").addEventListener("change", (event) => {
      setConditionVisibility(event.target.value);
    });
    elements.ruleForm.addEventListener("submit", saveRule);

    document.querySelectorAll("[data-close-dialog]").forEach((button) => {
      button.addEventListener("click", () => closeDialog(button.closest("dialog")));
    });
    [elements.ruleDialog, elements.detailDialog].forEach((dialog) => {
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) closeDialog(dialog);
      });
    });

    document.querySelectorAll("[data-branch-filter]").forEach((button) => {
      button.addEventListener("click", () => setBranchFilter(button.dataset.branchFilter));
    });
    document.getElementById("flow-canvas").addEventListener("click", (event) => {
      const node = event.target.closest("[data-flow-node]");
      if (node) selectFlowNode(node);
    });

    document.getElementById("flow-open-rules").addEventListener("click", () => navigate("rules"));
    document.getElementById("rules-view-flow").addEventListener("click", () => navigate("flow"));
    document.getElementById("note-open-flow").addEventListener("click", () => navigate("flow"));
    document.getElementById("flow-try-rule").addEventListener("click", () => navigate("simulator"));
    document.getElementById("inspector-try").addEventListener("click", () => navigate("simulator"));
    document.getElementById("simulator-open-rules").addEventListener("click", () => navigate("rules"));

    document.getElementById("record-type").addEventListener("change", renderRecords);
    document.getElementById("simulator-form").addEventListener("submit", runSimulation);
    document.getElementById("simulator-form").addEventListener("reset", () => {
      window.setTimeout(() => {
        document.getElementById("simulator-empty").hidden = false;
        document.getElementById("simulator-result").hidden = true;
      }, 0);
    });
  }

  function init() {
    renderRules();
    renderRecords();
    bindEvents();
    setConditionVisibility("按渠道");
    setBranchFilter("all");
    const initialPage = window.location.hash.replace(/^#/, "") || "flow";
    applyPage(initialPage);
    if (!window.location.hash) window.history.replaceState(null, "", "#flow");
  }

  init();
})();
