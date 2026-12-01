window.__ModuleLoader__.load({id:`dsh-plugin-skills-mcp`,factory:require=>{
var module={exports:{}};var exports=module.exports;
var style=document.createElement('style');style.setAttribute('data-dsh-plugin','dsh-plugin-skills-mcp');style.textContent="/* src/client/panel.module.css */\n.panel_tab {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  min-width: 0;\n}\n.panel_toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n.panel_search {\n  flex: 1 1 200px;\n  min-width: 0;\n  max-width: 360px;\n}\n.panel_actions {\n  display: flex;\n  flex: none;\n  align-items: center;\n  gap: 8px;\n  margin-inline-start: auto;\n}\n.panel_toolbarButton {\n  height: 32px;\n  padding-inline: 12px;\n  font-size: 13px;\n  line-height: 20px;\n  border-radius: var(--dsw-radius-md);\n}\n.panel_scopeButton {\n  flex: none;\n  height: 32px;\n  padding-inline: 8px;\n  font-size: 13px;\n  line-height: 20px;\n  color: var(--dsw-alias-label-secondary);\n}\n.panel_cards {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.panel_card {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  min-width: 0;\n  margin: 0 -8px;\n  padding: 8px;\n  border-radius: var(--dsw-radius-xl);\n}\n@media (hover: hover) {\n  .panel_card:hover {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.panel_card:active {\n  background: var(--dsw-alias-interactive-bg-active);\n}\n.panel_icon {\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  justify-content: center;\n  width: 48px;\n  height: 48px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-lg);\n  color: var(--dsw-alias-label-secondary);\n}\n.panel_main {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.panel_titleRow {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n.panel_cardOpen {\n  max-width: 100%;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  font-size: 14px;\n  line-height: 20px;\n  font-weight: 500;\n  text-align: start;\n  cursor: pointer;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.panel_cardOpen::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  border-radius: var(--dsw-radius-xl);\n}\n.panel_cardOpen:focus-visible {\n  outline: none;\n}\n.panel_cardOpen:focus-visible::after {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n.panel_description {\n  display: -webkit-box;\n  overflow: hidden;\n  font-size: 13px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n  overflow-wrap: anywhere;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 1;\n}\n.panel_meta {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.panel_metaText {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.panel_cardEnd {\n  position: relative;\n  z-index: 1;\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  gap: 8px;\n}\n.panel_toggleProgress {\n  display: inline-flex;\n  align-items: center;\n}\n.panel_visuallyHidden {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\n.panel_empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 64px 0;\n  text-align: center;\n}\n.panel_emptyTitle {\n  margin: 8px 0 0;\n  font-size: 14px;\n  line-height: 20px;\n  font-weight: 500;\n}\n.panel_emptyText {\n  max-width: 420px;\n  margin: 0;\n  font-size: 13px;\n  line-height: 20px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.panel_empty > button {\n  margin-top: 8px;\n}\n.panel_skeletonFill {\n  background: var(--dsw-alias-bg-skeleton);\n  animation: panel_dsh-managed-skeleton 2s cubic-bezier(0.36, 0, 0.64, 1) infinite;\n}\n.panel_icon.panel_skeletonFill {\n  border-color: transparent;\n}\n.panel_skeletonBar {\n  display: block;\n  height: 12px;\n  margin: 4px 0;\n  border-radius: var(--dsw-radius-xs);\n}\n.panel_skeletonTitle {\n  width: min(144px, 60%);\n}\n.panel_skeletonDescription {\n  width: min(280px, 85%);\n}\n.panel_skeletonMeta {\n  width: min(96px, 40%);\n}\n@keyframes panel_dsh-managed-skeleton {\n  0% {\n    opacity: 1;\n  }\n  40% {\n    opacity: 0.6;\n  }\n  80%, 100% {\n    opacity: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .panel_skeletonFill {\n    animation: none;\n  }\n}\n.panel_detail {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  min-width: 0;\n}\n.panel_crumb {\n  display: inline-flex;\n  align-self: flex-start;\n  align-items: center;\n  gap: 6px;\n  padding: 0;\n  border: 0;\n  background: none;\n  color: var(--dsw-alias-label-tertiary);\n  font: inherit;\n  font-size: 12.5px;\n  cursor: pointer;\n}\n@media (hover: hover) {\n  .panel_crumb:hover {\n    color: var(--dsw-alias-label-primary);\n  }\n}\n.panel_crumb:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n.panel_crumbIcon {\n  transform: rotate(90deg);\n}\n.panel_detailHead {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  min-width: 0;\n}\n.panel_detailMain {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-width: 0;\n  margin-top: 4px;\n}\n.panel_detailTitleRow {\n  display: flex;\n  flex: 1;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n.panel_detailTitle {\n  margin: 0;\n  font-size: 20px;\n  line-height: 28px;\n  font-weight: 500;\n  overflow-wrap: anywhere;\n}\n.panel_detailActions {\n  display: flex;\n  flex: 1 1 auto;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  margin-inline-start: auto;\n  justify-content: flex-end;\n}\n.panel_detailDescription {\n  margin: 0;\n  font-size: 14px;\n  line-height: 22px;\n  color: var(--dsw-alias-label-secondary);\n  overflow-wrap: anywhere;\n}\n.panel_detailName {\n  margin: 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n  overflow-wrap: anywhere;\n}\n.panel_detailName code {\n  font-family: var(--ds-font-family-code);\n}\n.panel_detailSections {\n  display: flex;\n  flex-direction: column;\n  gap: 32px;\n  margin-top: 16px;\n}\n.panel_detailSection {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  min-width: 0;\n}\n.panel_sectionHead {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n}\n.panel_sectionTitle {\n  margin: 0;\n  font-size: 14px;\n  line-height: 20px;\n  font-weight: 500;\n}\n.panel_sectionCount {\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-secondary);\n}\n.panel_sectionTools {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-inline-start: auto;\n  min-width: 0;\n}\n.panel_sectionSearch {\n  width: 200px;\n  max-width: 100%;\n}\n.panel_facts {\n  margin: 0;\n}\n.panel_facts div {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  min-height: 44px;\n  padding: 8px 2px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n}\n.panel_facts dt {\n  flex: none;\n  font-size: 13px;\n  line-height: 20px;\n  color: var(--dsw-alias-label-secondary);\n}\n.panel_facts dd {\n  min-width: 0;\n  margin: 0;\n  font-size: 13px;\n  line-height: 20px;\n  text-align: end;\n  overflow-wrap: anywhere;\n}\n.panel_facts code,\n.panel_previewRow code {\n  padding: 2px 6px;\n  border-radius: 4px;\n  background: var(--dsw-alias-bg-module-platform);\n  box-decoration-break: clone;\n  font-family: var(--ds-font-family-code);\n  font-size: 12px;\n}\n.panel_notice {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin: 0;\n  padding: 10px 12px;\n  border-radius: var(--dsw-radius-md);\n  background: var(--dsw-alias-state-warn-tertiary);\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-secondary);\n}\n.panel_notice > svg {\n  flex: none;\n  margin-top: 2px;\n  color: var(--dsw-alias-state-warn-primary);\n}\n.panel_noticeText {\n  min-width: 0;\n}\n.panel_error {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0;\n  font-size: 13px;\n  line-height: 20px;\n  color: var(--dsw-alias-state-error-primary);\n}\n.panel_failure {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.panel_danger {\n  color: var(--dsw-alias-state-error-primary);\n  --dsh-button-outline-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent);\n  --dsw-alias-interactive-bg-hover: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);\n}\n.panel_fields {\n  display: grid;\n  gap: 12px;\n  max-width: 640px;\n}\n.panel_transportField {\n  justify-self: start;\n  min-width: 240px;\n  max-width: 100%;\n}\n.panel_field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n.panel_fieldLabel {\n  font-size: 13px;\n  line-height: 20px;\n  font-weight: 500;\n}\n.panel_fieldHint {\n  margin: 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.panel_field > input,\n.panel_field > textarea {\n  box-sizing: border-box;\n  width: 100%;\n  min-width: 0;\n  margin: 0;\n  padding: 7px 10px;\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-md);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 13px;\n  line-height: 20px;\n}\n.panel_field > textarea {\n  resize: vertical;\n}\n.panel_field > input:focus-visible,\n.panel_field > textarea:focus-visible {\n  border-color: var(--dsw-alias-state-business-primary);\n  outline: none;\n}\n.panel_field > input[readonly] {\n  color: var(--dsw-alias-label-secondary);\n  background: var(--dsw-alias-bg-layer-2);\n}\n.panel_commandRow {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  align-items: end;\n  gap: 6px;\n}\n.panel_commandRow > .panel_field {\n  min-width: 0;\n}\n.panel_formNote {\n  margin: 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.panel_toolList {\n  display: flex;\n  flex-direction: column;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.panel_toolRow {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 9px 2px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n  overflow-wrap: anywhere;\n}\n.panel_toolRow code {\n  font-family: var(--ds-font-family-code);\n  font-size: 13px;\n}\n.panel_toolRow small {\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: pre-line;\n}\n.panel_toolEmpty {\n  margin: 0;\n  padding: 12px 2px;\n  font-size: 13px;\n  line-height: 20px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.panel_dialog {\n  width: min(520px, calc(100vw - 32px));\n}\n.panel_dialogBody {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  min-width: 0;\n}\n.panel_dropZone {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 14px;\n  border: 1px dashed var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md);\n  font-size: 13px;\n  line-height: 20px;\n  color: var(--dsw-alias-label-secondary);\n}\n.panel_dropZone[data-active=true] {\n  border-color: var(--dsw-alias-brand-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.panel_dropZoneActions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.panel_previewList {\n  display: flex;\n  flex-direction: column;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.panel_previewRow {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 0;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n}\n.panel_previewMain {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.panel_previewMain strong {\n  font-size: 13px;\n  line-height: 20px;\n  font-weight: 500;\n  overflow-wrap: anywhere;\n}\n.panel_previewMain small {\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n  overflow-wrap: anywhere;\n}\n.panel_previewMeta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 2px 8px;\n}\n.panel_menuText {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  white-space: normal;\n}\n.panel_menuText small {\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-secondary);\n}\n@media (max-width: 560px) {\n  .panel_toolbar {\n    align-items: stretch;\n  }\n  .panel_search {\n    flex-basis: 100%;\n    max-width: none;\n  }\n  .panel_actions {\n    flex-basis: 100%;\n    margin-inline-start: 0;\n    justify-content: flex-end;\n  }\n  .panel_detailActions {\n    width: 100%;\n    margin-inline-start: 0;\n    justify-content: flex-start;\n  }\n  .panel_sectionSearch {\n    width: 100%;\n  }\n  .panel_commandRow {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .panel_commandRow > button {\n    justify-self: start;\n  }\n}\n@media (pointer: coarse) {\n  .panel_field > input,\n  .panel_field > textarea {\n    font-size: 16px;\n  }\n}\n";document.head.append(style);
(function(require,module,exports){
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.ts
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(index_exports);

// src/client/ManagedSkillsTab.tsx
var import_react = require("react");
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/panel.module.css
var panel_default = {
  tab: "panel_tab",
  toolbar: "panel_toolbar",
  search: "panel_search",
  actions: "panel_actions",
  toolbarButton: "panel_toolbarButton",
  scopeButton: "panel_scopeButton",
  cards: "panel_cards",
  card: "panel_card",
  icon: "panel_icon",
  main: "panel_main",
  titleRow: "panel_titleRow",
  cardOpen: "panel_cardOpen",
  description: "panel_description",
  meta: "panel_meta",
  metaText: "panel_metaText",
  cardEnd: "panel_cardEnd",
  toggleProgress: "panel_toggleProgress",
  visuallyHidden: "panel_visuallyHidden",
  empty: "panel_empty",
  emptyTitle: "panel_emptyTitle",
  emptyText: "panel_emptyText",
  skeletonFill: "panel_skeletonFill",
  "dsh-managed-skeleton": "panel_dsh-managed-skeleton",
  skeletonBar: "panel_skeletonBar",
  skeletonTitle: "panel_skeletonTitle",
  skeletonDescription: "panel_skeletonDescription",
  skeletonMeta: "panel_skeletonMeta",
  detail: "panel_detail",
  crumb: "panel_crumb",
  crumbIcon: "panel_crumbIcon",
  detailHead: "panel_detailHead",
  detailMain: "panel_detailMain",
  detailTitleRow: "panel_detailTitleRow",
  detailTitle: "panel_detailTitle",
  detailActions: "panel_detailActions",
  detailDescription: "panel_detailDescription",
  detailName: "panel_detailName",
  detailSections: "panel_detailSections",
  detailSection: "panel_detailSection",
  sectionHead: "panel_sectionHead",
  sectionTitle: "panel_sectionTitle",
  sectionCount: "panel_sectionCount",
  sectionTools: "panel_sectionTools",
  sectionSearch: "panel_sectionSearch",
  facts: "panel_facts",
  previewRow: "panel_previewRow",
  notice: "panel_notice",
  noticeText: "panel_noticeText",
  error: "panel_error",
  failure: "panel_failure",
  danger: "panel_danger",
  fields: "panel_fields",
  transportField: "panel_transportField",
  field: "panel_field",
  fieldLabel: "panel_fieldLabel",
  fieldHint: "panel_fieldHint",
  commandRow: "panel_commandRow",
  formNote: "panel_formNote",
  toolList: "panel_toolList",
  toolRow: "panel_toolRow",
  toolEmpty: "panel_toolEmpty",
  dialog: "panel_dialog",
  dialogBody: "panel_dialogBody",
  dropZone: "panel_dropZone",
  dropZoneActions: "panel_dropZoneActions",
  previewList: "panel_previewList",
  previewMain: "panel_previewMain",
  previewMeta: "panel_previewMeta",
  menuText: "panel_menuText"
};

// src/client/ManagedSkillsTab.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function ManagedSkillsTab({ t, start, projectPath, launchWorkspacePath, openSkillFile, useWorkspaces }) {
  const workspaces = useWorkspaces((snapshot) => snapshot.items);
  const workspace = workspaces.find((item) => item.path.replaceAll("\\", "/").toLowerCase() === (launchWorkspacePath ?? projectPath)?.replaceAll("\\", "/").toLowerCase());
  const [scope, setScope] = (0, import_react.useState)("global");
  const [query, setQuery] = (0, import_react.useState)("");
  const [skills, setSkills] = (0, import_react.useState)();
  const [listFailed, setListFailed] = (0, import_react.useState)(false);
  const [selected, setSelected] = (0, import_react.useState)();
  const [detail, setDetail] = (0, import_react.useState)();
  const [detailFailed, setDetailFailed] = (0, import_react.useState)(false);
  const [actionError, setActionError] = (0, import_react.useState)();
  const [copied, setCopied] = (0, import_react.useState)(false);
  const [refresh, setRefresh] = (0, import_react.useState)(0);
  const [menu, setMenu] = (0, import_react.useState)(false);
  const [scopeMenu, setScopeMenu] = (0, import_react.useState)(false);
  const detailRequest = (0, import_react.useRef)();
  const activeScope = projectPath === null ? "global" : scope;
  const cwd = activeScope === "project" ? projectPath ?? "" : "";
  const projectName = projectPath?.split(/[/\\]/).filter(Boolean).pop() ?? t("project");
  const labels = (0, import_dsh_client_ui_primitives.useDetailDocumentLabels)({
    title: t("instructions"),
    loading: t("loadingDetail"),
    retry: t("retry"),
    copy: t("copy"),
    copied: t("copied"),
    codeBlock: t("codeBlock"),
    wrap: t("wrap"),
    unwrap: t("unwrap"),
    footnotes: t("footnotes")
  });
  (0, import_react.useEffect)(() => {
    const controller = new AbortController();
    const url = "api/skills-mcp.skills?" + new URLSearchParams({ cwd, scope: activeScope });
    setListFailed(false);
    void fetch(url, { signal: controller.signal }).then(async (response) => {
      if (!response.ok) throw new Error("skill-catalog");
      const items = await response.json();
      if (!controller.signal.aborted) setSkills(items.filter((skill) => skill.source.startsWith("project-") === (activeScope === "project")));
    }).catch(() => {
      if (!controller.signal.aborted) setListFailed(true);
    });
    return () => {
      controller.abort();
      detailRequest.current?.abort();
    };
  }, [cwd, activeScope, refresh]);
  const open = (skill) => {
    detailRequest.current?.abort();
    const controller = new AbortController();
    detailRequest.current = controller;
    setSelected(skill);
    setDetail(void 0);
    setDetailFailed(false);
    setActionError(void 0);
    setCopied(false);
    void fetch("api/skills-mcp.skills?" + new URLSearchParams({ cwd, scope: activeScope, name: skill.name }), { signal: controller.signal }).then(async (response) => {
      if (!response.ok) throw new Error("skill-detail");
      const result = await response.json();
      if (!controller.signal.aborted) setDetail(result);
    }).catch(() => {
      if (!controller.signal.aborted) setDetailFailed(true);
    });
  };
  const retryDetail = () => {
    if (selected === void 0) return;
    open(selected);
  };
  const close = () => {
    detailRequest.current?.abort();
    setMenu(false);
    setSelected(void 0);
    setDetail(void 0);
    setDetailFailed(false);
    setCopied(false);
    setActionError(void 0);
  };
  const changeScope = (next) => {
    if (next === activeScope) return;
    close();
    setSkills(void 0);
    setRefresh(refresh + 1);
    setScope(next);
  };
  const reload = () => {
    setListFailed(false);
    setSkills(void 0);
    setRefresh(refresh + 1);
  };
  const workspaceId = workspace?.workspaceId;
  const matches = (skills ?? []).filter((skill) => (skill.name + " " + skill.description).toLowerCase().includes(query.trim().toLowerCase()));
  const sourceTag = (source) => source === "bundled" ? t("system") : source.startsWith("project-") ? t("project") : t("personal");
  const topic = detail ?? selected;
  const documentState = detailFailed ? (0, import_dsh_client_ui_primitives.detailDocumentState)({ status: "error", message: t("detailFailed") }) : (0, import_dsh_client_ui_primitives.detailDocumentState)(detail === void 0 ? void 0 : { status: "ready", markdown: detail.content === "" ? void 0 : detail.content });
  const search = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_dsh_client_ui_primitives.Input,
    {
      className: panel_default.search,
      type: "search",
      "aria-label": t("search"),
      placeholder: t("search"),
      value: query,
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconSearchOutlineRegular, { size: 14 }),
      onChange: (event) => {
        setQuery(event.currentTarget.value);
      }
    }
  );
  const scopeControl = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_dsh_client_ui_primitives.Menu,
    {
      open: scopeMenu,
      onClose: () => {
        setScopeMenu(false);
      },
      portal: true,
      autoFocus: true,
      selectedId: activeScope,
      items: [
        { id: "global", label: t("global") },
        ...projectPath === null ? [] : [{ id: "project", label: projectName }]
      ],
      onSelect: (id) => {
        setScopeMenu(false);
        changeScope(id);
      },
      anchor: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        import_dsh_client_ui_primitives.Button,
        {
          variant: "ghost",
          size: "sm",
          className: panel_default.scopeButton,
          "aria-haspopup": "menu",
          "aria-expanded": scopeMenu,
          "aria-label": t("workspace"),
          onClick: () => {
            setScopeMenu(!scopeMenu);
          },
          children: [
            activeScope === "global" ? t("global") : projectName,
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconChevronDownOutlineRegular, { size: 12, "aria-hidden": "true" })
          ]
        }
      )
    }
  );
  if (topic !== void 0) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: panel_default.tab, "data-managed-tab": "skills", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: panel_default.detail, "data-skill-detail": topic.name, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: panel_default.crumb, onClick: close, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconChevronDownOutlineRegular, { className: panel_default.crumbIcon, "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("back") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: panel_default.detailHead, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: panel_default.icon, "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconSkillOutlineRegular, { size: 22 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: panel_default.detailActions, children: [
          detail === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            import_dsh_client_ui_primitives.Menu,
            {
              open: menu,
              align: "end",
              portal: true,
              autoFocus: true,
              onClose: () => {
                setMenu(false);
              },
              anchor: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                import_dsh_client_ui_primitives.Button,
                {
                  variant: "outline",
                  size: "sm",
                  icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconEllipsisOutlineRegular, { size: 14 }),
                  "aria-haspopup": "menu",
                  "aria-expanded": menu,
                  "aria-label": t("more"),
                  onClick: () => {
                    setMenu(!menu);
                  }
                }
              ),
              items: [
                ...detail.path !== void 0 && openSkillFile !== void 0 ? [{ id: "open", label: t("open") }, { id: "reveal", label: t("reveal") }] : [],
                { id: "copy", label: t("copyMarkdown") }
              ],
              onSelect: (id) => {
                setMenu(false);
                setActionError(void 0);
                setCopied(false);
                if (id === "copy") {
                  if (navigator.clipboard === void 0) {
                    setActionError("copyFailed");
                    return;
                  }
                  void navigator.clipboard.writeText(detail.content ?? "").then(() => {
                    setCopied(true);
                  }, () => {
                    setActionError("copyFailed");
                  });
                } else if (detail.path !== void 0) {
                  void openSkillFile?.(detail.path, id === "reveal").catch(() => {
                    setActionError("openFailed");
                  });
                }
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            import_dsh_client_ui_primitives.Button,
            {
              variant: "primary",
              size: "sm",
              disabled: activeScope === "project" && workspaceId === void 0,
              onClick: () => {
                start(topic.name, workspaceId);
              },
              children: t("use")
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: panel_default.detailMain, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: panel_default.detailTitleRow, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: panel_default.detailTitle, children: topic.name }),
          activeScope === "global" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Tag, { tone: "neutral", children: sourceTag(topic.source) }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: panel_default.detailDescription, children: topic.description }),
        actionError === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: panel_default.error, role: "alert", children: t(actionError) }),
        copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: panel_default.formNote, role: "status", children: t("copied") }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: panel_default.detailSections, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: panel_default.detailSection, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: panel_default.sectionHead, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: panel_default.sectionTitle, children: t("instructions") }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.DetailDocument, { state: documentState, labels, onRetry: retryDetail })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: panel_default.detailSection, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: panel_default.sectionHead, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: panel_default.sectionTitle, children: t("source") }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", { className: panel_default.facts, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: t("scope") }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: t(activeScope === "project" ? "project" : "global") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: t("source") }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: sourceTag(topic.source) })
            ] }),
            topic.path === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: t("location") }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: topic.path }) })
            ] })
          ] })
        ] })
      ] })
    ] }) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: panel_default.tab, "data-managed-tab": "skills", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: panel_default.toolbar, children: [
      scopeControl,
      search,
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: panel_default.actions, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          import_dsh_client_ui_primitives.Button,
          {
            variant: "outline",
            size: "sm",
            className: panel_default.toolbarButton,
            icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconRefreshOutlineRegular, { size: 13 }),
            disabled: skills === void 0 && !listFailed,
            onClick: reload,
            children: t("refresh")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          import_dsh_client_ui_primitives.Button,
          {
            variant: "primary",
            size: "sm",
            className: panel_default.toolbarButton,
            icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconPlusOutlineRegular, { size: 13 }),
            disabled: activeScope === "project" && workspaceId === void 0,
            onClick: () => {
              start("skill-creator", workspaceId);
            },
            children: t("create")
          }
        )
      ] })
    ] }),
    listFailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: panel_default.failure, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: panel_default.error, role: "alert", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconWarningOutlineRegular, { size: 14, "aria-hidden": "true" }),
        t("failed")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "outline", size: "sm", onClick: reload, children: t("retry") })
    ] }) : null,
    skills === void 0 && !listFailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillSkeleton, { label: t("loading") }) : null,
    skills !== void 0 && matches.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: panel_default.cards, children: matches.map((skill) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: panel_default.card, "data-skill": skill.name, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: panel_default.icon, "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconSkillOutlineRegular, { size: 22 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: panel_default.main, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: panel_default.titleRow, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: panel_default.cardOpen, onClick: () => {
            open(skill);
          }, children: skill.name }),
          activeScope === "global" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Tag, { tone: "neutral", children: sourceTag(skill.source) }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: panel_default.description, children: skill.description })
      ] })
    ] }, skill.name)) }) : null,
    skills !== void 0 && matches.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: panel_default.empty, children: query.trim() === "" && skills.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: panel_default.emptyTitle, children: t(activeScope === "project" ? "emptyProject" : "emptyGlobal") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: panel_default.emptyText, children: t(activeScope === "project" ? "emptyProjectHint" : "emptyGlobalHint") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        import_dsh_client_ui_primitives.Button,
        {
          variant: "primary",
          size: "sm",
          disabled: activeScope === "project" && workspaceId === void 0,
          onClick: () => {
            start("skill-creator", workspaceId);
          },
          children: t("create")
        }
      )
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: panel_default.emptyTitle, children: t("noMatch") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "outline", size: "sm", onClick: () => {
        setQuery("");
      }, children: t("clearSearch") })
    ] }) }) : null
  ] });
}
function SkillSkeleton({ label }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: panel_default.cards, role: "status", "aria-label": label, "aria-busy": "true", children: [0, 1, 2].map((index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: panel_default.card, "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `${panel_default.icon} ${panel_default.skeletonFill}` }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: panel_default.main, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `${panel_default.skeletonBar} ${panel_default.skeletonTitle} ${panel_default.skeletonFill}` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `${panel_default.skeletonBar} ${panel_default.skeletonDescription} ${panel_default.skeletonFill}` })
    ] })
  ] }, index)) });
}

// src/client/ManagedMcpTab.tsx
var import_react2 = require("react");
var import_dsh_client_ui_primitives2 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/managed-mcp.ts
var import_dsh_client_store = require("@deepseek-ai/dsh-client-store");
var namespace = "mcp-manager";
var namePattern = /^[a-zA-Z0-9_-]{1,32}$/;
var reserved = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]);
var record = (value) => typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
var strings = (value) => Array.isArray(value) && value.every((item) => typeof item === "string");
var stringMap = (value) => record(value) !== void 0 && Object.values(value).every((item) => typeof item === "string");
var http = (value) => URL.canParse(value) && ["http:", "https:"].includes(new URL(value).protocol);
function isMcpName(value) {
  return namePattern.test(value) && !reserved.has(value);
}
function parseMcpImport(text) {
  let input;
  try {
    input = JSON.parse(text);
  } catch (error) {
    if (error instanceof SyntaxError) return void 0;
    throw error;
  }
  const root = record(input);
  const entries = record(root?.mcpServers ?? root?.servers);
  if (entries === void 0 || Object.keys(entries).length === 0) return void 0;
  const result = [];
  for (const [name2, raw] of Object.entries(entries)) {
    const item = record(raw);
    if (!isMcpName(name2) || item === void 0) return void 0;
    const { command, cwd, args, env, url, headers, type, transport } = item;
    const kind = transport ?? type;
    if (transport !== void 0 && type !== void 0 && transport !== type) return void 0;
    const allowed = typeof command === "string" ? ["command", "cwd", "args", "env"] : ["url", "headers"];
    if (Object.keys(item).some((key) => !allowed.includes(key) && !["enabled", "type", "transport"].includes(key))) return void 0;
    if (typeof command === "string" && command.trim() !== "" && url === void 0 && headers === void 0 && (kind === void 0 || kind === "stdio") && (cwd === void 0 || typeof cwd === "string") && (args === void 0 || strings(args)) && (env === void 0 || stringMap(env))) {
      result.push([name2, {
        transport: "stdio",
        enabled: false,
        command,
        ...cwd === void 0 ? {} : { cwd },
        ...args === void 0 ? {} : { args },
        ...env === void 0 ? {} : { env }
      }]);
    } else if (typeof url === "string" && http(url) && command === void 0 && cwd === void 0 && args === void 0 && env === void 0 && (kind === void 0 || kind === "http" || kind === "streamable-http") && (headers === void 0 || stringMap(headers))) {
      result.push([name2, { transport: "streamable-http", enabled: false, url, ...headers === void 0 ? {} : { headers } }]);
    } else return void 0;
  }
  return result;
}
function createManagedMcp(ctx) {
  const form = ctx.configForms.get(namespace);
  const live = (0, import_dsh_client_store.createSnapshotStore)({ state: "loading", rows: [] });
  ctx.effect(() => {
    const stream = ctx.remote.$stream({
      name: "MCP servers",
      open: (signal) => ctx.remote.mcpManager.watch(signal),
      ended: () => new Error("MCP server stream ended"),
      carrierFailed: () => {
        live.set({ state: "offline", rows: live.getSnapshot().rows });
      }
    });
    const observe = async () => {
      try {
        for await (const item of stream) {
          live.set({ state: "ready", rows: item.value });
          item.accept();
        }
      } catch (error) {
        live.set({ state: "offline", rows: live.getSnapshot().rows });
        ctx.logger.warn("MCP server stream ended: %s", error);
      }
    };
    const observing = observe();
    return async () => {
      await stream.dispose();
      await observing;
    };
  }, "MCP server status");
  return {
    hooks: { mcpStatus: live, mcpConfiguration: form },
    write: async (ops, revision) => {
      const result = await ctx.remote.settings.mutate(namespace, [...ops], revision);
      if (result.ok) {
        ctx.configForms.describe().acceptView(result.value);
        return "saved";
      }
      return result.error.code === "settings/conflict" ? "conflict" : "refused";
    },
    probe: (name2, signal) => ctx.remote.mcpManager.probe(name2, signal),
    isInherited: (base, name2) => Object.hasOwn(record(record(base)?.servers) ?? {}, name2)
  };
}

// src/client/ManagedMcpTab.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function newDraft(name2 = "", entry) {
  const lines = (values) => Object.entries(values ?? {}).map(([key, value]) => key + "=" + value).join("\n");
  return {
    name: name2,
    type: entry?.transport ?? "stdio",
    command: entry?.command ?? "",
    cwd: entry?.cwd ?? "",
    args: entry?.args?.join("\n") ?? "",
    env: lines(entry?.env),
    url: entry?.url ?? "",
    headers: lines(entry?.headers)
  };
}
function mapLines(text) {
  const entries = /* @__PURE__ */ new Map();
  for (const line of text.split(/\r?\n/).filter((line2) => line2.trim() !== "")) {
    const separator = line.indexOf("=");
    const key = line.slice(0, separator).trim();
    if (separator <= 0 || !key || entries.has(key)) return void 0;
    entries.set(key, line.slice(separator + 1));
  }
  return Object.fromEntries(entries);
}
function transportFields(draft) {
  if (draft.type === "stdio") {
    const env = mapLines(draft.env);
    if (!draft.command.trim() || env === void 0) return void 0;
    return { command: draft.command.trim(), cwd: draft.cwd.trim(), args: draft.args === "" ? [] : draft.args.split(/\r?\n/), env };
  }
  const url = draft.url.trim();
  const headers = mapLines(draft.headers);
  if (headers === void 0 || !URL.canParse(url) || !["http:", "https:"].includes(new URL(url).protocol)) return void 0;
  return { url, headers };
}
function TransportIcon({ type }) {
  return type === "stdio" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconCodeOutlineRegular, { size: 22 }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconGlobeOutlineRegular, { size: 22 });
}
var STATE_DOT = {
  "connected": "done",
  "disabled": "idle",
  "connecting": "ongoing",
  "reconnecting": "ongoing",
  "failed": "error",
  "closed": "idle",
  "waiting-credentials": "warning",
  "waiting-authorization": "warning"
};
function stateOf(row, entry, t) {
  if (row === void 0) return { text: t(entry?.enabled === false ? "disabled" : "configured"), dot: "idle", count: void 0 };
  return {
    text: t(row.status.state),
    dot: STATE_DOT[row.status.state],
    count: row.status.state === "connected" ? t("toolCount", { count: String(row.status.toolCount) }) : void 0
  };
}
function endpointOf(entry) {
  return entry === void 0 ? void 0 : entry.transport === "stdio" ? entry.command : entry.url;
}
function StateLabel({ state, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: className === void 0 ? panel_default.meta : `${panel_default.meta} ${className}`, children: [
    state.dot === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.StateDot, { state: state.dot }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: state.text }),
    state.count === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: state.count })
  ] });
}
function ManagedMcpTab({ t, useMcpConfiguration, useMcpStatus, write, probe, isInherited, pickExe }) {
  const settings = useMcpConfiguration((snapshot) => snapshot);
  const live = useMcpStatus((snapshot) => snapshot);
  const [selected, select] = (0, import_react2.useState)();
  const [editor, setEditor] = (0, import_react2.useState)();
  const [importer, setImporter] = (0, import_react2.useState)();
  const [dropActive, setDropActive] = (0, import_react2.useState)(false);
  const fileRead = (0, import_react2.useRef)(0);
  const [confirm, setConfirm] = (0, import_react2.useState)(false);
  const [query, setQuery] = (0, import_react2.useState)("");
  const [toolQuery, setToolQuery] = (0, import_react2.useState)("");
  const [notice, setNotice] = (0, import_react2.useState)();
  const [busy, setBusy] = (0, import_react2.useState)(false);
  const [result, setResult] = (0, import_react2.useState)();
  const pendingProbe = (0, import_react2.useRef)();
  const revision = settings.revision;
  const entries = settings.value?.servers ?? {};
  const writable = settings.writable && revision !== void 0;
  const current = selected === void 0 || !Object.hasOwn(entries, selected) ? void 0 : entries[selected];
  const runtime = live.rows.find((row) => row.name === selected);
  const selectedExists = selected !== void 0 && (runtime !== void 0 || current !== void 0);
  const allNames = [.../* @__PURE__ */ new Set([...Object.keys(entries), ...live.rows.map((row) => row.name)])];
  const matches = allNames.filter((name2) => name2.toLowerCase().includes(query.trim().toLowerCase()));
  const parsed = importer === void 0 || importer.text.trim() === "" ? void 0 : parseMcpImport(importer.text);
  const duplicate = parsed?.some(([name2]) => allNames.includes(name2)) === true;
  const toolFilter = toolQuery.trim().toLowerCase();
  const matchingTools = result?.state === "ready" ? result.tools.filter((tool) => tool.name.toLowerCase().includes(toolFilter) || tool.description?.toLowerCase().includes(toolFilter)) : [];
  const currentState = stateOf(runtime, current, t);
  (0, import_react2.useEffect)(() => () => pendingProbe.current?.abort(), []);
  const clearProbe = () => {
    pendingProbe.current?.abort();
    pendingProbe.current = void 0;
    setResult(void 0);
    setToolQuery("");
  };
  const navigate = (name2) => {
    clearProbe();
    select(name2);
    setNotice(void 0);
  };
  const openImporter = () => {
    if (!writable) return;
    setNotice(void 0);
    setImporter({ revision, text: "" });
  };
  const closeImporter = () => {
    fileRead.current++;
    setDropActive(false);
    setImporter(void 0);
    setNotice(void 0);
  };
  const readImport = async (file) => {
    const request = ++fileRead.current;
    setNotice(void 0);
    try {
      const text = await file.text();
      if (request === fileRead.current) setImporter((current2) => current2 === void 0 ? void 0 : { ...current2, text });
    } catch {
      if (request === fileRead.current) setNotice("fileFailed");
    }
  };
  const beginEdit = (name2, command, type) => {
    if (!writable) return;
    const draft = newDraft(name2, name2 === void 0 ? void 0 : current);
    if (type !== void 0) draft.type = type;
    if (command !== void 0) {
      draft.command = command;
      const proposed = command.split(/[/\\]/).pop()?.replace(/\.exe$/i, "") ?? "";
      if (isMcpName(proposed) && !allNames.includes(proposed)) draft.name = proposed;
    }
    setNotice(void 0);
    setEditor({ revision, draft, ...name2 === void 0 ? {} : { name: name2 } });
  };
  const chooseExe = async (inEditor = false) => {
    const target = editor;
    try {
      const answer = await pickExe?.();
      if (answer?.path !== void 0) {
        const path = answer.path;
        if (inEditor) setEditor((current2) => current2 === target && current2 !== void 0 ? { ...current2, draft: { ...current2.draft, command: path } } : current2);
        else beginEdit(void 0, path);
      } else if (answer?.reason !== "cancelled") {
        if (!inEditor) beginEdit();
        setNotice("pickerFailed");
      }
    } catch {
      if (!inEditor) beginEdit();
      setNotice("pickerFailed");
    }
  };
  const mutate = async (ops, expectedRevision, done) => {
    setBusy(true);
    setNotice(void 0);
    try {
      const result2 = await write(ops, expectedRevision);
      if (result2 === "saved") done();
      else setNotice(result2);
    } catch {
      setNotice("refused");
    } finally {
      setBusy(false);
    }
  };
  const save = (target) => {
    const name2 = target.draft.name.trim();
    const fields = transportFields(target.draft);
    if (!isMcpName(name2) || fields === void 0) {
      setNotice("invalid");
      return;
    }
    if (target.name === void 0 && allNames.includes(name2)) {
      setNotice("duplicate");
      return;
    }
    const path = ["servers", name2];
    const before = newDraft(name2, current);
    const unchanged = (field) => {
      if (field === "command" || field === "cwd" || field === "args" || field === "env" || field === "url" || field === "headers") {
        return before[field] === target.draft[field];
      }
      return false;
    };
    const ops = target.name === void 0 ? [{ op: "set", path, value: { transport: target.draft.type, enabled: false, ...fields } }] : Object.entries(fields).filter(([key]) => !unchanged(key)).map(([key, value]) => ({ op: "set", path: [...path, key], value }));
    if (ops.length === 0) {
      setEditor(void 0);
      return;
    }
    void mutate(ops, target.revision, () => {
      setEditor(void 0);
      clearProbe();
      if (target.name === void 0) select(name2);
    });
  };
  const runProbe = async (name2) => {
    const controller = new AbortController();
    pendingProbe.current?.abort();
    pendingProbe.current = controller;
    setToolQuery("");
    setResult({ state: "pending" });
    try {
      const answer = await probe(name2, controller.signal);
      if (!controller.signal.aborted) setResult(answer.ok && answer.value.ok && answer.value.closeConfirmed && answer.value.cleanupError === void 0 ? { state: "ready", tools: answer.value.tools ?? answer.value.toolNames.map((name3) => ({ name: name3 })), truncated: answer.value.truncated } : { state: "failed" });
    } catch {
      if (!controller.signal.aborted) setResult({ state: "failed" });
    }
  };
  const toggle = (name2, enabled) => {
    if (revision === void 0) return;
    void mutate([{ op: "set", path: ["servers", name2, "enabled"], value: enabled }], revision, clearProbe);
  };
  const search = /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    import_dsh_client_ui_primitives2.Input,
    {
      className: panel_default.search,
      type: "search",
      "aria-label": t("search"),
      placeholder: t("search"),
      value: query,
      icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconSearchOutlineRegular, { size: 14 }),
      onChange: (event) => {
        setQuery(event.currentTarget.value);
      }
    }
  );
  const message = notice === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.error, role: "alert", children: t(notice) });
  const editorPage = (target) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.detail, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: panel_default.crumb, onClick: () => {
      setEditor(void 0);
      setNotice(void 0);
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconChevronDownOutlineRegular, { className: panel_default.crumbIcon, "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t(target.name === void 0 ? "back" : "detailBack") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.detailHead, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.icon, "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconEditOutlineRegular, { size: 22 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.detailActions, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Button, { variant: "outline", size: "sm", disabled: busy, onClick: () => {
          setEditor(void 0);
          setNotice(void 0);
        }, children: t("cancel") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          import_dsh_client_ui_primitives2.Button,
          {
            variant: "primary",
            size: "sm",
            type: "submit",
            form: "dsh-mcp-editor",
            disabled: busy || target.draft.name.trim() === "" || transportFields(target.draft) === void 0,
            children: t("save")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.detailMain, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: panel_default.detailTitle, children: t(target.name === void 0 ? "add" : "edit") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.detailDescription, children: t(target.name === void 0 ? "addHint" : "editHint") })
    ] }),
    message,
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      McpEditor,
      {
        t,
        editor: target,
        setEditor,
        locked: busy || !writable,
        pickExe: pickExe === void 0 ? void 0 : () => {
          void chooseExe(true);
        },
        save: () => {
          save(target);
        }
      },
      target.name ?? "new"
    )
  ] });
  const detailPage = () => {
    const entry = current;
    const endpoint = endpointOf(entry);
    const args = entry?.args ?? [];
    const envNames = Object.keys(entry?.env ?? {});
    const headerNames = Object.keys(entry?.headers ?? {});
    const inherited = selected !== void 0 && isInherited(settings.base, selected);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.detail, "data-mcp-detail": selected, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: panel_default.crumb, onClick: () => {
        navigate();
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconChevronDownOutlineRegular, { className: panel_default.crumbIcon, "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("back") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.detailHead, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.icon, "aria-hidden": "true", children: TransportIcon({ type: entry?.transport ?? "stdio" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.detailActions, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            import_dsh_client_ui_primitives2.Button,
            {
              variant: "outline",
              size: "sm",
              icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconRefreshOutlineRegular, { size: 13 }),
              disabled: busy || live.state !== "ready" || runtime === void 0 || result?.state === "pending",
              onClick: () => {
                void runProbe(selected ?? "");
              },
              children: t("probe")
            }
          ),
          entry !== void 0 && writable ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            import_dsh_client_ui_primitives2.Button,
            {
              variant: "outline",
              size: "sm",
              icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconEditOutlineRegular, { size: 13 }),
              disabled: busy,
              onClick: () => {
                clearProbe();
                beginEdit(selected);
              },
              children: t("edit")
            }
          ) : null,
          entry !== void 0 && writable && !inherited ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            import_dsh_client_ui_primitives2.Button,
            {
              variant: "outline",
              size: "sm",
              className: panel_default.danger,
              icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconTrashOutlineRegular, { size: 13 }),
              disabled: busy,
              onClick: () => {
                setConfirm(true);
              },
              children: t("remove")
            }
          ) : null,
          entry !== void 0 && writable ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            import_dsh_client_ui_primitives2.Switch,
            {
              checked: entry.enabled,
              label: t("enable"),
              disabled: busy || result?.state === "pending",
              onChange: (enabled) => {
                toggle(selected ?? "", enabled);
              }
            }
          ) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.detailMain, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.detailTitleRow, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: panel_default.detailTitle, children: selected }),
          entry === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Tag, { tone: "neutral", children: t(entry.transport === "stdio" ? "stdio" : "http") }),
          entry === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Tag, { tone: "neutral", children: t("sourcePlugin") }) : null
        ] }),
        endpoint === void 0 ? entry === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.detailDescription, children: t("pluginHint") }) : null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.detailDescription, children: endpoint }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateLabel, { state: currentState })
      ] }),
      !writable ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: panel_default.notice, role: "note", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconWarningOutlineRegular, { size: 14, "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.noticeText, children: t("readOnly") })
      ] }) : null,
      entry?.enabled === false ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: panel_default.notice, role: "note", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconWarningOutlineRegular, { size: 14, "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.noticeText, children: t("disabledNotice") })
      ] }) : null,
      message,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.detailSections, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: panel_default.detailSection, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: panel_default.sectionHead, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: panel_default.sectionTitle, children: t("connection") }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("dl", { className: panel_default.facts, children: [
            entry === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("type") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: t(entry.transport === "stdio" ? "stdio" : "http") })
            ] }),
            entry === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t(entry.transport === "stdio" ? "command" : "url") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("code", { children: endpoint ?? "\u2014" }) })
            ] }),
            entry?.transport === "stdio" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("arguments") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: args.length === 0 ? t("none") : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("code", { children: args.join(" ") }) })
            ] }) : null,
            entry?.transport === "stdio" && entry.cwd !== void 0 && entry.cwd !== "" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("cwd") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("code", { children: entry.cwd }) })
            ] }) : null,
            entry?.transport === "stdio" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("env") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: envNames.length === 0 ? t("none") : envNames.join(", ") })
            ] }) : null,
            entry?.transport === "streamable-http" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("headers") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: headerNames.length === 0 ? t("none") : headerNames.join(", ") })
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("source") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: entry === void 0 ? t("sourcePlugin") : t("sourceProfile") })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: panel_default.detailSection, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.sectionHead, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: panel_default.sectionTitle, children: t("tools") }),
            result?.state === "ready" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.sectionCount, children: result.tools.length }) : null,
            result?.state === "ready" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: panel_default.sectionTools, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              import_dsh_client_ui_primitives2.Input,
              {
                className: panel_default.sectionSearch,
                type: "search",
                "aria-label": t("toolSearch"),
                placeholder: t("toolSearch"),
                value: toolQuery,
                icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconSearchOutlineRegular, { size: 14 }),
                onChange: (event) => {
                  setToolQuery(event.currentTarget.value);
                }
              }
            ) }) : null
          ] }),
          result?.state === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: panel_default.meta, role: "status", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.StateDot, { state: "ongoing" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("waiting") })
          ] }) : null,
          result?.state === "failed" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.failure, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: panel_default.error, role: "alert", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconWarningOutlineRegular, { size: 14, "aria-hidden": "true" }),
              t("probeFailed")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Button, { variant: "outline", size: "sm", disabled: busy || runtime === void 0, onClick: () => {
              void runProbe(selected ?? "");
            }, children: t("retry") })
          ] }) : null,
          result === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.toolEmpty, children: t("toolHint") }) : null,
          result?.state === "ready" && entry?.enabled === false ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.notice, role: "note", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.noticeText, children: t("probeOnly") }) }) : null,
          result?.state === "ready" && result.truncated ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.formNote, children: t("truncated") }) : null,
          result?.state === "ready" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: panel_default.toolList, children: matchingTools.map((tool) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { className: panel_default.toolRow, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("code", { children: tool.name }),
            tool.description === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: tool.description })
          ] }, tool.name)) }) : null,
          result?.state === "ready" && matchingTools.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.toolEmpty, children: t("noTools") }) : null
        ] })
      ] })
    ] });
  };
  const listPage = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.toolbar, children: [
      search,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: panel_default.actions, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.SplitAddButton, { label: t("json"), menuLabel: t("methods"), disabled: !writable || busy, onAdd: openImporter, children: (dismiss) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        pickExe !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.MenuItemButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconFolderOpenOutlineRegular, { size: 14 }), onSelect: () => {
          dismiss();
          void chooseExe();
        }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: panel_default.menuText, children: [
          t("exe"),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: t("exeHint") })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.MenuItemButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconEditOutlineRegular, { size: 14 }), onSelect: () => {
          dismiss();
          beginEdit();
        }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: panel_default.menuText, children: [
          t("localCommand"),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: t("localCommandHint") })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.MenuItemButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconGlobeOutlineRegular, { size: 14 }), onSelect: () => {
          dismiss();
          beginEdit(void 0, void 0, "streamable-http");
        }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: panel_default.menuText, children: [
          t("http"),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: t("remoteHint") })
        ] }) })
      ] }) }) })
    ] }),
    live.state === "offline" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: panel_default.notice, role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.IconWarningOutlineRegular, { size: 14, "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.noticeText, children: t("offline") })
    ] }) : null,
    live.state === "loading" && allNames.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: panel_default.meta, role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.StateDot, { state: "ongoing" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("loading") })
    ] }) : null,
    live.state === "loading" && allNames.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ServerSkeleton, { label: t("loading") }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: panel_default.cards, children: matches.map((name2) => {
        const row = live.rows.find((item) => item.name === name2);
        const entry = Object.hasOwn(entries, name2) ? entries[name2] : void 0;
        const state = stateOf(row, entry, t);
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { className: panel_default.card, "data-mcp-server": name2, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.icon, "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TransportIcon, { type: entry?.transport ?? "stdio" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.main, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.titleRow, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: panel_default.cardOpen, onClick: () => {
                navigate(name2);
              }, children: name2 }),
              entry === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Tag, { tone: "neutral", children: t(entry.transport === "stdio" ? "stdio" : "http") }),
              entry === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Tag, { tone: "neutral", children: t("sourcePlugin") }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.description, children: endpointOf(entry) ?? t("pluginHint") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateLabel, { state })
          ] }),
          entry !== void 0 && writable ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: panel_default.cardEnd, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            import_dsh_client_ui_primitives2.Switch,
            {
              checked: entry.enabled,
              label: t("enable"),
              disabled: busy,
              onChange: (enabled) => {
                toggle(name2, enabled);
              }
            }
          ) }) : null
        ] }, name2);
      }) }),
      live.state === "ready" && allNames.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.empty, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.emptyTitle, children: t("emptyList") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.emptyText, children: t("emptyListHint") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Button, { variant: "primary", size: "sm", disabled: !writable, onClick: openImporter, children: t("json") })
      ] }) : null,
      live.state === "ready" && allNames.length > 0 && matches.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.empty, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.emptyTitle, children: t("noMatch") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Button, { variant: "outline", size: "sm", onClick: () => {
          setQuery("");
        }, children: t("clearSearch") })
      ] }) : null
    ] })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.tab, "data-managed-tab": "mcp", children: [
    editor !== void 0 ? editorPage(editor) : selectedExists ? detailPage() : listPage(),
    importer !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      ImportDialog,
      {
        t,
        busy,
        text: importer.text,
        parsed,
        duplicate,
        dropActive,
        setDropActive,
        setText: (text) => {
          fileRead.current++;
          setImporter({ ...importer, text });
          setNotice(void 0);
        },
        readImport: (file) => {
          void readImport(file);
        },
        notice,
        close: closeImporter,
        apply: () => {
          if (parsed === void 0 || duplicate) return;
          void mutate(
            parsed.map(([name2, entry]) => ({ op: "set", path: ["servers", name2], value: { ...entry } })),
            importer.revision,
            () => {
              closeImporter();
              setQuery("");
            }
          );
        }
      }
    ),
    confirm && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      import_dsh_client_ui_primitives2.Modal,
      {
        open: true,
        title: t("confirmRemove"),
        description: selected ?? "",
        closeLabel: t("close"),
        onClose: () => {
          if (!busy) setConfirm(false);
        },
        footer: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Button, { variant: "outline", disabled: busy, onClick: () => {
            setConfirm(false);
          }, children: t("cancel") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Button, { className: panel_default.danger, disabled: busy, onClick: () => {
            if (revision === void 0 || selected === void 0) return;
            void mutate([{ op: "unset", path: ["servers", selected] }], revision, () => {
              setConfirm(false);
              navigate();
            });
          }, children: t("remove") })
        ] }),
        children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.dialogBody, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("dl", { className: panel_default.facts, children: [
            current === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("type") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: t(current.transport === "stdio" ? "stdio" : "http") })
            ] }),
            endpointOf(current) === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t(current?.transport === "stdio" ? "command" : "url") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("code", { children: endpointOf(current) }) })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.formNote, children: t("removeHint") })
        ] })
      }
    )
  ] });
}
function ServerSkeleton({ label }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: panel_default.cards, role: "status", "aria-label": label, "aria-busy": "true", children: [0, 1, 2].map((index) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { className: panel_default.card, "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `${panel_default.icon} ${panel_default.skeletonFill}` }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.main, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `${panel_default.skeletonBar} ${panel_default.skeletonTitle} ${panel_default.skeletonFill}` }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `${panel_default.skeletonBar} ${panel_default.skeletonDescription} ${panel_default.skeletonFill}` }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `${panel_default.skeletonBar} ${panel_default.skeletonMeta} ${panel_default.skeletonFill}` })
    ] })
  ] }, index)) });
}
function McpEditor({ t, editor, setEditor, locked, pickExe, save }) {
  const d = editor.draft;
  const set = (key, value) => {
    setEditor({ ...editor, draft: { ...d, [key]: value } });
  };
  const nameField = /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: panel_default.field, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.fieldLabel, children: t("name") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      import_dsh_client_ui_primitives2.Input,
      {
        value: d.name,
        readOnly: editor.name !== void 0,
        "aria-label": t("name"),
        onChange: (event) => {
          set("name", event.currentTarget.value);
        }
      }
    ),
    editor.name === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.fieldHint, children: t("nameHint") }) : null
  ] });
  const area = (label) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: panel_default.field, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.fieldLabel, children: t(label) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("textarea", { value: d[label], rows: 3, "aria-label": t(label), onChange: (event) => {
      set(label, event.currentTarget.value);
    } })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("form", { id: "dsh-mcp-editor", onSubmit: (event) => {
    event.preventDefault();
    if (!locked) save();
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.detailSections, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: panel_default.detailSection, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: panel_default.sectionHead, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: panel_default.sectionTitle, children: t("server") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: panel_default.fields, children: nameField })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: panel_default.detailSection, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: panel_default.sectionHead, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: panel_default.sectionTitle, children: t("connection") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.fields, children: [
          editor.name === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `${panel_default.field} ${panel_default.transportField}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.fieldLabel, children: t("type") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              import_dsh_client_ui_primitives2.SegmentedControl,
              {
                id: "dsh-mcp-transport",
                value: d.type,
                label: t("type"),
                disabled: locked,
                options: [
                  { value: "stdio", label: t("stdio") },
                  { value: "streamable-http", label: t("http") }
                ],
                onChange: (value) => {
                  set("type", value);
                }
              }
            )
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.field, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.fieldLabel, children: t("type") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Tag, { tone: "neutral", children: t(d.type === "stdio" ? "stdio" : "http") }) })
          ] }),
          d.type === "stdio" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.commandRow, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: panel_default.field, children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.fieldLabel, children: t("command") }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Input, { value: d.command, "aria-label": t("command"), onChange: (event) => {
                  set("command", event.currentTarget.value);
                } })
              ] }),
              pickExe === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Button, { variant: "outline", size: "sm", type: "button", disabled: locked, onClick: pickExe, children: t("exe") })
            ] }),
            area("args")
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: panel_default.field, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.fieldLabel, children: t("url") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Input, { value: d.url, "aria-label": t("url"), onChange: (event) => {
              set("url", event.currentTarget.value);
            } })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: panel_default.detailSection, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: panel_default.sectionHead, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: panel_default.sectionTitle, children: t("advanced") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: panel_default.fields, children: d.type === "stdio" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: panel_default.field, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.fieldLabel, children: t("cwd") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Input, { value: d.cwd, "aria-label": t("cwd"), onChange: (event) => {
              set("cwd", event.currentTarget.value);
            } })
          ] }),
          area("env")
        ] }) : area("headers") })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.formNote, children: editor.name === void 0 ? t("disabledHint") : t("editHint") })
  ] });
}
function ImportDialog({ t, busy, text, parsed, duplicate, dropActive, setDropActive, setText, readImport, notice, close, apply: apply2 }) {
  const fileInput = (0, import_react2.useRef)(null);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    import_dsh_client_ui_primitives2.Modal,
    {
      open: true,
      title: t("json"),
      description: t("jsonHint"),
      closeLabel: t("close"),
      className: panel_default.dialog,
      onClose: () => {
        if (!busy) close();
      },
      footer: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Button, { variant: "outline", disabled: busy, onClick: close, children: t("cancel") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Button, { variant: "primary", disabled: busy || parsed === void 0 || duplicate, onClick: apply2, children: t("import") })
      ] }),
      children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.dialogBody, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.dropZone, "data-active": dropActive, onDragOver: (event) => {
          event.preventDefault();
          if (!busy) setDropActive(true);
        }, onDragLeave: () => {
          setDropActive(false);
        }, onDrop: (event) => {
          event.preventDefault();
          setDropActive(false);
          const [file] = event.dataTransfer.files;
          if (!busy && file !== void 0) readImport(file);
        }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("dropJson") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.dropZoneActions, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "input",
              {
                ref: fileInput,
                className: panel_default.visuallyHidden,
                "aria-label": t("chooseFile"),
                tabIndex: -1,
                type: "file",
                accept: ".json,application/json",
                disabled: busy,
                onChange: (event) => {
                  const file = event.currentTarget.files?.[0];
                  event.currentTarget.value = "";
                  if (file !== void 0) readImport(file);
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              import_dsh_client_ui_primitives2.Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                disabled: busy,
                onClick: () => {
                  fileInput.current?.click();
                },
                children: t("chooseFile")
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: panel_default.field, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.fieldLabel, children: t("paste") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("textarea", { rows: 7, value: text, disabled: busy, "aria-label": t("paste"), onChange: (event) => {
            setText(event.currentTarget.value);
          } })
        ] }),
        text.trim() !== "" && parsed === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.error, role: "alert", children: t("invalidJson") }) : null,
        duplicate ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.error, role: "alert", children: t("duplicate") }) : null,
        parsed !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: panel_default.detailSection, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: panel_default.sectionHead, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: panel_default.sectionTitle, children: t("importPreview") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.sectionCount, children: parsed.length })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: panel_default.previewList, children: parsed.map(([name2, entry]) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { className: panel_default.previewRow, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: panel_default.icon, "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TransportIcon, { type: entry.transport }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: panel_default.previewMain, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: name2 }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("small", { className: panel_default.previewMeta, children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t(entry.transport === "stdio" ? "stdio" : "http") }),
                entry.transport === "stdio" && entry.command !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: entry.command }) : null,
                entry.transport === "streamable-http" && entry.url !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: entry.url }) : null
              ] })
            ] })
          ] }, name2)) })
        ] }) : null,
        notice === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: panel_default.error, role: "alert", children: t(notice) })
      ] })
    }
  );
}

// src/client/locales/managed-mcp.ts
var en = {
  "localCommand": "Local command (STDIO)",
  "localCommandHint": "Enter a startup command and optional arguments.",
  "remoteHint": "Enter the address of an existing MCP service.",
  "dropJson": "Drop a JSON configuration file here or select a file",
  "importPreview": "Review servers to import",
  "tab": "MCP",
  "title": "MCP servers",
  "server": "Server",
  "connection": "Connection",
  "source": "Source",
  "sourceProfile": "Profile configuration",
  "sourcePlugin": "Plugin-provided",
  "pluginHint": "This connection is managed by its plugin.",
  "arguments": "Arguments",
  "none": "None",
  "retry": "Retry",
  "addHint": "Connect a local command, an installed EXE, or a Streamable HTTP server.",
  "editHint": "Changes to this connection apply after saving.",
  "nameHint": "Letters, digits, hyphens, and underscores; at most 32 characters.",
  "readOnly": "This configuration is read-only here.",
  "disabledNotice": "This server is disabled. Enable it to use its tools.",
  "removeHint": "The connection stops and its configuration is removed from this profile.",
  "emptyList": "No MCP servers yet",
  "emptyListHint": "Add a local command, select an installed EXE, or import an existing JSON configuration.",
  "noMatch": "No servers match this search.",
  "clearSearch": "Clear search",
  "search": "Search MCP servers",
  "clear": "Clear search",
  "add": "Add MCP server",
  "methods": "Choose how to add a server",
  "exe": "Select a local EXE",
  "exeHint": "Use a program already installed on this computer.",
  "json": "Import JSON",
  "jsonHint": "Select a JSON file or paste an existing configuration.",
  "manual": "Enter configuration",
  "manualHint": "Enter a local command or Streamable HTTP address.",
  "name": "Server name",
  "type": "Transport",
  "stdio": "STDIO",
  "http": "Streamable HTTP",
  "command": "Start command",
  "args": "Arguments (one per line)",
  "cwd": "Working directory",
  "env": "Environment variables (KEY=value)",
  "url": "Server URL",
  "headers": "HTTP headers (Name=value)",
  "advanced": "Advanced configuration",
  "save": "Save",
  "cancel": "Cancel",
  "close": "Close",
  "back": "Back to MCP",
  "detailBack": "Back to server details",
  "edit": "Edit configuration",
  "remove": "Remove configuration",
  "confirmRemove": "Remove this server configuration?",
  "enable": "Enable server",
  "probe": "Test connection",
  "waiting": "Testing connection\u2026",
  "tools": "Tools",
  "toolSearch": "Search tools",
  "noTools": "No matching tools.",
  "toolHint": "Test the connection to see the tools the server advertises.",
  "probeOnly": "This test does not enable the server.",
  "truncated": "Only the first tools are shown.",
  "probeFailed": "Connection test failed. Check the command, URL or credentials.",
  "loading": "Loading servers\u2026",
  "offline": "MCP status is unavailable.",
  "empty": "No matching MCP servers.",
  "plugin": "Provided by a plugin",
  "configured": "Configured",
  "connected": "Connected",
  "disabled": "Disabled",
  "connecting": "Connecting",
  "reconnecting": "Reconnecting",
  "failed": "Connection failed",
  "closed": "Disconnected",
  "waiting-credentials": "Waiting for credentials",
  "waiting-authorization": "Waiting for authorization",
  "toolCount": "Tools: {count}",
  "chooseFile": "Select JSON file",
  "paste": "Paste JSON configuration",
  "invalid": "Check the server name, address, and configuration fields.",
  "invalidJson": "The JSON contains invalid or unsupported MCP configuration.",
  "duplicate": "A server with this name already exists.",
  "conflict": "Configuration changed in another window. Reopen the form and try again.",
  "refused": "DSH could not save this configuration.",
  "fileFailed": "Could not read the selected file.",
  "pickerFailed": "Could not select the EXE. Enter its full path in the form.",
  "import": "Import disabled",
  "disabledHint": "New servers are saved disabled."
};
var zh = {
  "localCommand": "\u672C\u5730\u547D\u4EE4\uFF08STDIO\uFF09",
  "localCommandHint": "\u586B\u5199\u542F\u52A8\u547D\u4EE4\u548C\u53EF\u9009\u53C2\u6570\u3002",
  "remoteHint": "\u586B\u5199\u5DF2\u6709 MCP \u670D\u52A1\u7684\u5730\u5740\u3002",
  "dropJson": "\u5C06 JSON \u914D\u7F6E\u62D6\u5230\u8FD9\u91CC\uFF0C\u6216\u9009\u62E9\u6587\u4EF6",
  "importPreview": "\u786E\u8BA4\u5F85\u5BFC\u5165\u7684\u670D\u52A1\u5668",
  "tab": "MCP",
  "title": "MCP \u670D\u52A1\u5668",
  "server": "\u670D\u52A1\u5668",
  "connection": "\u8FDE\u63A5",
  "source": "\u6765\u6E90",
  "sourceProfile": "\u914D\u7F6E\u6587\u4EF6",
  "sourcePlugin": "\u63D2\u4EF6\u63D0\u4F9B",
  "pluginHint": "\u6B64\u8FDE\u63A5\u7531\u5176\u63D2\u4EF6\u7BA1\u7406\u3002",
  "arguments": "\u542F\u52A8\u53C2\u6570",
  "none": "\u65E0",
  "retry": "\u91CD\u8BD5",
  "addHint": "\u8FDE\u63A5\u672C\u5730\u547D\u4EE4\u3001\u5DF2\u5B89\u88C5\u7684 EXE\uFF0C\u6216\u6D41\u5F0F HTTP \u670D\u52A1\u5668\u3002",
  "editHint": "\u4FDD\u5B58\u540E\u5E94\u7528\u6B64\u8FDE\u63A5\u914D\u7F6E\u7684\u4FEE\u6539\u3002",
  "nameHint": "\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u8FDE\u5B57\u7B26\u548C\u4E0B\u5212\u7EBF\uFF0C\u6700\u591A 32 \u4E2A\u5B57\u7B26\u3002",
  "readOnly": "\u6B64\u914D\u7F6E\u5728\u8FD9\u91CC\u4E3A\u53EA\u8BFB\u3002",
  "disabledNotice": "\u6B64\u670D\u52A1\u5668\u5DF2\u505C\u7528\uFF0C\u542F\u7528\u540E\u624D\u80FD\u4F7F\u7528\u5B83\u7684\u5DE5\u5177\u3002",
  "removeHint": "\u8FDE\u63A5\u5C06\u505C\u6B62\uFF0C\u5E76\u4ECE\u5F53\u524D\u914D\u7F6E\u4E2D\u79FB\u9664\u3002",
  "emptyList": "\u8FD8\u6CA1\u6709 MCP \u670D\u52A1\u5668",
  "emptyListHint": "\u6DFB\u52A0\u672C\u5730\u547D\u4EE4\u3001\u9009\u62E9\u5DF2\u5B89\u88C5\u7684 EXE\uFF0C\u6216\u5BFC\u5165\u73B0\u6709\u7684 JSON \u914D\u7F6E\u3002",
  "noMatch": "\u6CA1\u6709\u5339\u914D\u6B64\u641C\u7D22\u7684\u670D\u52A1\u5668\u3002",
  "clearSearch": "\u6E05\u7A7A\u641C\u7D22",
  "search": "\u641C\u7D22 MCP \u670D\u52A1\u5668",
  "clear": "\u6E05\u7A7A\u641C\u7D22",
  "add": "\u6DFB\u52A0 MCP \u670D\u52A1\u5668",
  "methods": "\u9009\u62E9\u6DFB\u52A0\u65B9\u5F0F",
  "exe": "\u9009\u62E9\u672C\u5730 EXE",
  "exeHint": "\u4F7F\u7528\u8FD9\u53F0\u7535\u8111\u4E0A\u5DF2\u6709\u7684 MCP \u7A0B\u5E8F\u3002",
  "json": "\u5BFC\u5165 JSON",
  "jsonHint": "\u9009\u62E9 JSON \u6587\u4EF6\u6216\u7C98\u8D34\u5DF2\u6709\u914D\u7F6E\u3002",
  "manual": "\u624B\u52A8\u586B\u5199",
  "manualHint": "\u586B\u5199\u672C\u5730\u542F\u52A8\u547D\u4EE4\u6216\u6D41\u5F0F HTTP \u5730\u5740\u3002",
  "name": "\u670D\u52A1\u5668\u540D\u79F0",
  "type": "\u8FDE\u63A5\u7C7B\u578B",
  "stdio": "STDIO",
  "http": "\u6D41\u5F0F HTTP",
  "command": "\u542F\u52A8\u547D\u4EE4",
  "args": "\u542F\u52A8\u53C2\u6570\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09",
  "cwd": "\u5DE5\u4F5C\u76EE\u5F55",
  "env": "\u73AF\u5883\u53D8\u91CF\uFF08KEY=value\uFF09",
  "url": "\u670D\u52A1\u5668\u5730\u5740",
  "headers": "HTTP \u8BF7\u6C42\u5934\uFF08\u540D\u79F0=\u503C\uFF09",
  "advanced": "\u9AD8\u7EA7\u914D\u7F6E",
  "save": "\u4FDD\u5B58",
  "cancel": "\u53D6\u6D88",
  "close": "\u5173\u95ED",
  "back": "\u8FD4\u56DE MCP",
  "detailBack": "\u8FD4\u56DE\u670D\u52A1\u5668\u8BE6\u60C5",
  "edit": "\u7F16\u8F91\u914D\u7F6E",
  "remove": "\u79FB\u9664\u914D\u7F6E",
  "confirmRemove": "\u79FB\u9664\u8FD9\u4E2A\u670D\u52A1\u5668\u914D\u7F6E\uFF1F",
  "enable": "\u542F\u7528\u670D\u52A1\u5668",
  "probe": "\u6D4B\u8BD5\u8FDE\u63A5",
  "waiting": "\u6B63\u5728\u6D4B\u8BD5\u8FDE\u63A5\u2026",
  "tools": "\u5DE5\u5177",
  "toolSearch": "\u641C\u7D22\u5DE5\u5177",
  "noTools": "\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u5177\u3002",
  "toolHint": "\u6D4B\u8BD5\u8FDE\u63A5\u540E\u53EF\u67E5\u770B\u670D\u52A1\u5668\u63D0\u4F9B\u7684\u5DE5\u5177\u3002",
  "probeOnly": "\u670D\u52A1\u5668\u4ECD\u5904\u4E8E\u505C\u7528\u72B6\u6001\u3002",
  "truncated": "\u4EC5\u663E\u793A\u6D4B\u8BD5\u8FD4\u56DE\u7684\u90E8\u5206\u5DE5\u5177\u3002",
  "probeFailed": "\u8FDE\u63A5\u6D4B\u8BD5\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u547D\u4EE4\u3001\u5730\u5740\u6216\u51ED\u636E\u3002",
  "loading": "\u6B63\u5728\u8BFB\u53D6\u670D\u52A1\u5668\u2026",
  "offline": "\u6682\u65F6\u65E0\u6CD5\u53D6\u5F97 MCP \u72B6\u6001\u3002",
  "empty": "\u6CA1\u6709\u5339\u914D\u7684 MCP \u670D\u52A1\u5668\u3002",
  "plugin": "\u63D2\u4EF6\u63D0\u4F9B",
  "configured": "\u5DF2\u914D\u7F6E",
  "connected": "\u5DF2\u8FDE\u63A5",
  "disabled": "\u5DF2\u505C\u7528",
  "connecting": "\u6B63\u5728\u8FDE\u63A5",
  "reconnecting": "\u6B63\u5728\u91CD\u8FDE",
  "failed": "\u8FDE\u63A5\u5931\u8D25",
  "closed": "\u5DF2\u65AD\u5F00",
  "waiting-credentials": "\u7B49\u5F85\u914D\u7F6E\u51ED\u636E",
  "waiting-authorization": "\u7B49\u5F85\u6388\u6743",
  "toolCount": "{count} \u4E2A\u5DE5\u5177",
  "chooseFile": "\u9009\u62E9 JSON \u6587\u4EF6",
  "paste": "\u7C98\u8D34 JSON \u914D\u7F6E",
  "invalid": "\u8BF7\u68C0\u67E5\u670D\u52A1\u5668\u540D\u79F0\u3001\u5730\u5740\u548C\u914D\u7F6E\u5B57\u6BB5\u3002",
  "invalidJson": "JSON \u5305\u542B\u65E0\u6548\u6216\u6682\u4E0D\u652F\u6301\u7684 MCP \u914D\u7F6E\u3002",
  "duplicate": "\u5DF2\u5B58\u5728\u540C\u540D\u670D\u52A1\u5668\u3002",
  "conflict": "\u53E6\u4E00\u7A97\u53E3\u5DF2\u4FEE\u6539\u914D\u7F6E\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u8868\u5355\u540E\u91CD\u8BD5\u3002",
  "refused": "DSH \u65E0\u6CD5\u4FDD\u5B58\u6B64\u914D\u7F6E\u3002",
  "fileFailed": "\u65E0\u6CD5\u8BFB\u53D6\u6240\u9009\u6587\u4EF6\u3002",
  "pickerFailed": "\u65E0\u6CD5\u9009\u62E9 EXE\uFF0C\u8BF7\u5728\u8868\u5355\u4E2D\u586B\u5199\u5B8C\u6574\u8DEF\u5F84\u3002",
  "import": "\u4EE5\u505C\u7528\u72B6\u6001\u5BFC\u5165",
  "disabledHint": "\u65B0\u589E\u670D\u52A1\u5668\u4FDD\u5B58\u540E\u9ED8\u8BA4\u505C\u7528\u3002"
};
var managedMcpDictionaries = { en, zh };

// src/client/locales/managed-skills.ts
var en2 = {
  global: "Global",
  clear: "Clear search",
  close: "Close details",
  more: "More actions",
  reveal: "Show in file explorer",
  copyMarkdown: "Copy Markdown",
  copyFailed: "Could not copy Markdown.",
  copy: "Copy",
  copied: "Copied",
  footnotes: "Footnotes",
  tab: "Skills",
  create: "New skill",
  search: "Search skills",
  workspace: "Workspace",
  all: "All",
  project: "Project",
  personal: "Personal",
  system: "System",
  refresh: "Refresh",
  loading: "Loading skills\u2026",
  empty: "No skills match this view.",
  failed: "Could not read skills. Refresh to try again.",
  back: "Back to skills",
  use: "Use in a conversation",
  open: "Open skill file",
  openFailed: "Could not open the skill file.",
  intro: "View discovered skills or open a new conversation with Skill Creator selected.",
  instructions: "Instructions",
  scope: "Scope",
  source: "Source",
  location: "Location",
  loadingDetail: "Loading skill\u2026",
  detailFailed: "Could not read this skill.",
  retry: "Retry",
  codeBlock: "Code",
  wrap: "Wrap",
  unwrap: "Unwrap",
  noMatch: "No skills match this search.",
  clearSearch: "Clear search",
  emptyGlobal: "No skills installed",
  emptyGlobalHint: "Add skills to your global skill directories, or create one with Skill Creator.",
  emptyProject: "No skills in this project",
  emptyProjectHint: "Skills are read from this project's skill directories."
};
var zh2 = {
  global: "\u5168\u5C40",
  clear: "\u6E05\u7A7A\u641C\u7D22",
  close: "\u5173\u95ED\u8BE6\u60C5",
  more: "\u66F4\u591A\u64CD\u4F5C",
  reveal: "\u5728\u6587\u4EF6\u8D44\u6E90\u7BA1\u7406\u5668\u4E2D\u663E\u793A",
  copyMarkdown: "\u590D\u5236 Markdown",
  copyFailed: "\u65E0\u6CD5\u590D\u5236 Markdown\u3002",
  copy: "\u590D\u5236",
  copied: "\u5DF2\u590D\u5236",
  footnotes: "\u811A\u6CE8",
  tab: "\u6280\u80FD",
  create: "\u65B0\u5EFA\u6280\u80FD",
  search: "\u641C\u7D22\u6280\u80FD",
  workspace: "\u5DE5\u4F5C\u533A",
  all: "\u5168\u90E8",
  project: "\u9879\u76EE",
  personal: "\u4E2A\u4EBA",
  system: "\u7CFB\u7EDF",
  refresh: "\u5237\u65B0",
  loading: "\u6B63\u5728\u8BFB\u53D6\u6280\u80FD\u2026",
  empty: "\u6CA1\u6709\u5339\u914D\u7684\u6280\u80FD\u3002",
  failed: "\u65E0\u6CD5\u8BFB\u53D6\u6280\u80FD\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002",
  back: "\u8FD4\u56DE\u6280\u80FD",
  use: "\u5728\u5BF9\u8BDD\u4E2D\u4F7F\u7528",
  open: "\u6253\u5F00\u6280\u80FD\u6587\u4EF6",
  openFailed: "\u65E0\u6CD5\u6253\u5F00\u6280\u80FD\u6587\u4EF6\u3002",
  intro: "\u67E5\u770B DSH \u53D1\u73B0\u7684\u6280\u80FD\uFF0C\u6216\u6253\u5F00\u9884\u9009\u4E86\u6280\u80FD\u521B\u5EFA\u5668\u7684\u65B0\u5BF9\u8BDD\u3002",
  instructions: "\u4F7F\u7528\u8BF4\u660E",
  scope: "\u8303\u56F4",
  source: "\u6765\u6E90",
  location: "\u4F4D\u7F6E",
  loadingDetail: "\u6B63\u5728\u8BFB\u53D6\u6280\u80FD\u2026",
  detailFailed: "\u65E0\u6CD5\u8BFB\u53D6\u6B64\u6280\u80FD\u3002",
  retry: "\u91CD\u8BD5",
  codeBlock: "\u4EE3\u7801",
  wrap: "\u6362\u884C",
  unwrap: "\u4E0D\u6362\u884C",
  noMatch: "\u6CA1\u6709\u5339\u914D\u6B64\u641C\u7D22\u7684\u6280\u80FD\u3002",
  clearSearch: "\u6E05\u7A7A\u641C\u7D22",
  emptyGlobal: "\u8FD8\u6CA1\u6709\u5B89\u88C5\u6280\u80FD",
  emptyGlobalHint: "\u5C06\u6280\u80FD\u653E\u5165\u5168\u5C40\u6280\u80FD\u76EE\u5F55\uFF0C\u6216\u4F7F\u7528\u6280\u80FD\u521B\u5EFA\u5668\u65B0\u5EFA\u4E00\u4E2A\u3002",
  emptyProject: "\u6B64\u9879\u76EE\u8FD8\u6CA1\u6709\u6280\u80FD",
  emptyProjectHint: "\u6280\u80FD\u4ECE\u672C\u9879\u76EE\u7684\u6280\u80FD\u76EE\u5F55\u4E2D\u8BFB\u53D6\u3002"
};
var managedSkillDictionaries = { en: en2, zh: zh2 };

// src/client/index.ts
var SKILL_NAMESPACE = "plugins.managedSkills";
var MCP_NAMESPACE = "plugins.managedMcp";
var name = "skills-mcp";
var inject = ["slots", "locale"];
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(SKILL_NAMESPACE, managedSkillDictionaries), "skills-mcp: Skills dictionaries");
  ctx.slots.inject("plugins.tab", () => ctx.slots.register({
    name: "plugins.tab",
    id: "skills-mcp-skills",
    order: -20,
    locale: SKILL_NAMESPACE,
    label: () => ctx.locale.bind(SKILL_NAMESPACE)("tab"),
    inject: () => ({
      // The panel has no carrier to bind a project folder, so the catalog covers
      // the global scope; a deployment that knows its workspace passes a path.
      projectPath: null,
      launchWorkspacePath: void 0,
      openSkillFile: async () => {
        throw new Error("Skill file action unavailable");
      },
      start: (skill, workspaceId) => {
        ctx.uiWorkspace.startSession(workspaceId, { prompt: "/" + skill + " ", fresh: true });
      }
    })
  }, ManagedSkillsTab));
  ctx.inject(["remote.mcpManager", "configForms"], (mcpScope) => {
    const actions = createManagedMcp(mcpScope);
    mcpScope.effect(() => mcpScope.locale.register(MCP_NAMESPACE, managedMcpDictionaries), "skills-mcp: MCP dictionaries");
    mcpScope.slots.inject("plugins.tab", () => mcpScope.slots.register({
      name: "plugins.tab",
      id: "skills-mcp-mcp",
      order: -10,
      locale: MCP_NAMESPACE,
      label: () => mcpScope.locale.bind(MCP_NAMESPACE)("tab"),
      inject: () => ({ ...actions, pickExe: void 0 })
    }, ManagedMcpTab));
  });
}

})(require,module,exports);
return module.exports;
}});