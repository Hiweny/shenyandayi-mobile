// ==UserScript==
// @name         深言达意 手机端适配 (ShenYanDaYi Mobile)
// @namespace    https://github.com/Hiweny/shenyandayi-mobile
// @version      1.3.0
// @description  让深言达意（shenyandayi.com）在手机上真正可用：绕过"请用小程序"拦截，首页 / 找词 / 找句 / 素材库 / 用户中心 / 登录弹窗全站移动端重排，不再横向溢出。
// @author       Hiweny
// @match        https://www.shenyandayi.com/*
// @match        https://shenyandayi.com/*
// @run-at       document-start
// @grant        none
// @license      MIT
// ==/UserScript==

(function () {
  'use strict';
  if (window.__SDYD_MOBILE_LOADED__) return;
  window.__SDYD_MOBILE_LOADED__ = true;

  /* =============================================================
   * 1. 伪装桌面 UA
   *    站点检测到 iPhone/iPad/Android 只渲染"小程序已上线"引导页
   * =========================================================== */
  var fakeUA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
  function disguise(nav) {
    if (!nav) return;
    try {
      Object.defineProperty(nav, 'userAgent', { get: function () { return fakeUA; }, configurable: true });
      Object.defineProperty(nav, 'appVersion', { get: function () { return fakeUA.replace('Mozilla/', ''); }, configurable: true });
      Object.defineProperty(nav, 'platform', { get: function () { return 'Win32'; }, configurable: true });
      if (nav.userAgentData) {
        Object.defineProperty(nav, 'userAgentData', {
          get: function () {
            return { brands: [{ brand: 'Chromium', version: '131' }], mobile: false, platform: 'Windows' };
          }, configurable: true
        });
      }
    } catch (e) { /* UA 只读时忽略 */ }
  }
  disguise(window.navigator);
  try { if (typeof unsafeWindow !== 'undefined' && unsafeWindow.navigator !== window.navigator) disguise(unsafeWindow.navigator); } catch (e) {}

  var MOBILE_MAX = 900;

  /* =============================================================
   * 2. 移动端样式
   * =========================================================== */
  var CSS = `
/* ---------------- 全局 ---------------- */
/* 页面净化：广告 / 冗余页脚 / 反馈浮标（由 CONFIG.clean 控制，html.sdyd-clean 开关） */
html.sdyd-clean .promotion-tips,
html.sdyd-clean .feedback-affix,
html.sdyd-clean .page-footer .footer-logo,
html.sdyd-clean .page-footer .footer-link,
html.sdyd-clean .page-footer .footer-follow,
html.sdyd-clean .page-footer .footer-group,
html.sdyd-clean .page-footer .footer-feedback h3,
html.sdyd-clean .page-footer .feedback-btn { display: none !important; }

/* PC 内容已渲染时，彻底干掉「小程序」引导整页/浮层 */
html.sdyd-pc-ok .mobile { display: none !important; }

html.sdyd-clean .page-footer {
  padding: 14px 14px calc(16px + env(safe-area-inset-bottom, 0px)) !important;
  height: auto !important; justify-content: center !important;
}
html.sdyd-clean .page-footer .footer-content {
  height: auto !important; min-width: 0 !important; width: 100% !important;
  flex-flow: column nowrap !important; align-items: center !important; gap: 10px !important;
}
html.sdyd-clean .page-footer .footer-right {
  width: 100% !important; flex-direction: column !important; align-items: center !important; gap: 0 !important;
}
html.sdyd-clean .page-footer .footer-list {
  width: 100% !important; justify-content: center !important; gap: 10px !important;
}
html.sdyd-clean .page-footer .footer-feedback {
  width: 100% !important; height: auto !important; display: flex !important; justify-content: center !important;
}
html.sdyd-clean .page-footer .old-version-btn { margin: 0 auto !important; }

@supports not (overflow-x: clip) { html { overflow-x: hidden !important; } }
html { width: 100% !important; max-width: 100% !important; overflow-x: clip; }
body { width: 100% !important; max-width: 100% !important; overflow-x: clip; -webkit-text-size-adjust: 100% !important; }
#root { width: 100% !important; max-width: 100% !important; overflow-x: clip; }

@media (max-width: ${MOBILE_MAX}px) {

/* ---------------- 顶栏 ---------------- */
.page-header { min-width: 0 !important; width: 100% !important; height: 52px !important; padding: 0 !important; box-sizing: border-box !important; display: flex !important; align-items: center !important; }
.page-header .header-wapper {
  flex: 1 1 auto !important; width: 100% !important; max-width: 100% !important; min-width: 0 !important; height: 52px !important;
  padding: 0 10px !important; box-sizing: border-box !important;
  display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 8px !important;
}
.page-header .header-logo { width: auto !important; max-width: 118px !important; flex: 0 0 auto !important; display: flex; align-items: center; overflow: hidden; }
.page-header .header-logo .logo-image { width: auto !important; max-width: 118px !important; }
.page-header .header-logo .ant-image { height: 24px !important; max-width: 118px !important; }
.page-header .header-logo img { height: 24px !important; max-width: 118px !important; width: auto !important; }
.page-header .header-content { flex: 1 1 auto !important; width: auto !important; min-width: 0 !important; height: 52px !important; display: flex !important; align-items: center !important; justify-content: flex-end !important; gap: 6px !important; }
.page-header .header-search { flex: 1 1 auto !important; width: auto !important; min-width: 0 !important; height: 52px !important; display: flex !important; align-items: center !important; }
.page-header .header-search-input { width: 100% !important; min-width: 0 !important; height: 52px !important; display: flex !important; align-items: center !important; }
.page-header .header-input-search-group, .page-header .word-header-search-group { margin: 0 !important; top: 0 !important; }
.page-header .header-select-group { height: 34px !important; flex: 0 0 auto !important; }
.page-header .header-input-search-group { width: 100% !important; min-width: 0 !important; height: 34px !important; }
.page-header .header-options { flex: 0 0 auto !important; width: auto !important; height: 52px !important; display: flex !important; align-items: center !important; gap: 6px !important; }
/* 结果页顶栏：隐藏"找词/汉语"下拉，把宽度让给搜索框 */
.result .page-header .header-select-group { display: none !important; }
.result .page-header .header-logo { display: none !important; }
.page-header .header-day { width: 22px !important; height: 52px !important; display: flex !important; align-items: center !important; justify-content: center !important; margin: 0 !important; }
.page-header .header-day .iconfont { font-size: 16px !important; }
.page-header .user-option { width: auto !important; max-width: 104px !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important; }
.page-header .user-option .ant-btn { height: 28px !important; padding: 0 9px !important; font-size: 12px !important; border-radius: 6px !important; }

/* ---------------- 首页 ---------------- */
.home-first-page { min-width: 0 !important; width: 100% !important; min-height: 0 !important; padding: 16px 0 0 !important; display: block !important; }
.home-first-page .home-first-page-content {
  width: 100% !important; max-width: 100% !important; padding: 0 14px !important; box-sizing: border-box !important;
  display: flex !important; flex-direction: column !important; align-items: stretch !important;
}
.home-first-page .page-solgan { width: auto !important; margin: 4px auto 16px !important; padding: 0 !important; }
.home-first-page .page-solgan .ant-image { width: auto !important; max-width: 100% !important; height: auto !important; }
.home-first-page .page-solgan img { width: 100% !important; max-width: 100% !important; height: auto !important; }

.home-first-page .top-tabs {
  width: 100% !important; max-width: 100% !important; height: auto !important;
  display: flex !important; flex-wrap: nowrap !important; gap: 6px !important; justify-content: space-between !important;
  font-size: 15px !important; line-height: 22px !important;
}
.home-first-page .top-tabs .tab-item { flex: 1 1 0 !important; width: auto !important; min-width: 0 !important; }
.home-first-page .top-tabs .rectangle {
  width: 100% !important; box-sizing: border-box !important; padding: 8px 4px !important;
  display: flex !important; align-items: center !important; justify-content: center !important; gap: 4px !important;
}
.home-first-page .top-tabs .tab-item-text { font-size: 15px !important; white-space: nowrap !important; }
.home-first-page .top-tabs .tab-item .iconfont { font-size: 15px !important; }
.home-first-page .top-tabs .wantlibrary-tag { font-size: 10px !important; padding: 0 3px !important; }

.home-first-page .search-section { width: 100% !important; max-width: 100% !important; margin-top: 12px !important; }
.home-first-page .search-input-div { width: 100% !important; max-width: 100% !important; }
.home-first-page .search-input {
  width: 100% !important; max-width: 100% !important; height: 52px !important;
  box-sizing: border-box !important; padding: 0 6px 0 4px !important;
}
.home-first-page .search-input .ant-select,
.home-first-page .search-input .ant-select-selector,
.home-first-page .search-input .ant-select-selection-search,
.home-first-page .search-input .ant-select-selection-search-input { width: 100% !important; max-width: 100% !important; min-width: 0 !important; }
.home-first-page .search-input input.ant-input { font-size: 15px !important; height: 100% !important; }
.home-first-page .search-input .search-lang-btn { display: none !important; }
.home-first-page .search-btn { width: 44px !important; height: 44px !important; min-width: 44px !important; border-radius: 8px !important; }

.home-first-page .example-section { width: 100% !important; max-width: 100% !important; margin-top: 14px !important; }
.home-first-page .example-content { width: 100% !important; max-width: 100% !important; }
.home-first-page .example-title { width: 100% !important; font-size: 14px !important; }
.home-first-page .example-title h3 { font-size: 15px !important; margin: 8px 0 !important; }
.home-first-page .example-item {
  width: 100% !important; height: auto !important; margin-bottom: 10px !important;
  display: flex !important; flex-direction: column !important; align-items: flex-start !important; gap: 6px !important;
}
.home-first-page .example-item .example-text,
.home-first-page .example-section .example-item .example-text,
.home-first-page .example-section .example-item .search-example { width: 100% !important; max-width: 100% !important; font-size: 13px !important; }
.home-first-page .example-detail { flex-wrap: wrap !important; width: 100% !important; }
.home-first-page .example-detail-value { font-size: 13px !important; padding: 4px 8px !important; margin: 3px 5px 3px 0 !important; }

.promotion-tips { min-width: 0 !important; width: 100% !important; height: auto !important; padding: 8px 12px !important; box-sizing: border-box !important; display: flex !important; align-items: center !important; gap: 6px !important; }
.promotion-tips__text { width: auto !important; min-width: 0 !important; flex: 1 1 auto !important; font-size: 12px !important; line-height: 17px !important; white-space: normal !important; }
.promotion-tips__button { flex: 0 0 auto !important; font-size: 12px !important; }
.promotion-tips__close { flex: 0 0 auto !important; width: 24px !important; height: 24px !important; }

.home-second-page { min-width: 0 !important; width: 100% !important; height: auto !important; padding: 22px 14px 30px !important; box-sizing: border-box !important; }
.home-second-page .second-page-content,
.home-second-page .ant-col-20.ant-col-offset-2 {
  width: 100% !important; max-width: 100% !important; margin-left: 0 !important; left: 0 !important;
  height: auto !important; display: flex !important; flex-direction: column !important; align-items: center !important;
}
.home-second-page .introduce-img { width: 100% !important; justify-content: center !important; flex-wrap: wrap !important; }
.home-second-page .text-animation { width: 100% !important; max-width: 100% !important; height: auto !important; }
.home-second-page .text-animation-tab-item { width: 100% !important; max-width: 100% !important; height: auto !important; }
.home-second-page .text-animation-tab-item p { font-size: 15px !important; line-height: 24px !important; }
.home-second-page .yujing-introduce-mask,
.home-second-page .yujing-introduce { width: 100% !important; max-width: 100% !important; flex-wrap: wrap !important; height: auto !important; justify-content: center !important; gap: 10px !important; }
.home-second-page .yujing-introduce-mask-item,
.home-second-page .yujing-introduce-item { width: 46% !important; height: auto !important; min-height: 140px !important; }

/* ---------------- 结果页 ---------------- */
.result, .result-page, .result-page-content { min-width: 0 !important; width: 100% !important; max-width: 100% !important; height: auto !important; }
.result-page { min-height: 0 !important; }
.result-page .result-page-content { display: block !important; padding: 0 !important; }

.result-left-filter {
  position: fixed !important; left: 0 !important; top: 0 !important; bottom: 0 !important;
  width: 84vw !important; max-width: 340px !important; height: 100vh !important;
  background: #fff !important; z-index: 1200 !important; box-sizing: border-box !important;
  padding: 16px 16px 90px !important; overflow-y: auto !important; -webkit-overflow-scrolling: touch;
  display: flex !important; flex-direction: column !important; align-items: stretch !important;
  transform: translateX(-102%); transition: transform .26s ease; box-shadow: 0 0 28px rgba(0,0,0,.16);
}
body.sdyd-filter-open .result-left-filter { transform: translateX(0) !important; }
.result-left-filter .filter-header { margin-left: 0 !important; align-self: flex-start !important; margin-bottom: 10px !important; }
.result-left-filter .words-filter,
.result-left-filter .filter-content,
.result-left-filter .filter-item,
.result-left-filter .sub-category-section,
.result-left-filter .ant-space,
.result-left-filter .ant-space-item { width: 100% !important; max-width: 100% !important; min-width: 0 !important; }

.result-right-content { width: 100% !important; max-width: 100% !important; min-height: 0 !important; box-sizing: border-box !important; padding: 8px 12px 24px !important; }
.result-right-content .result-breadcrumb { margin-bottom: 4px !important; }
.result-right-content .result-breadcrumb li { max-width: 100% !important; }
.result-right-content .current-search-category { position: static !important; text-align: left !important; top: auto !important; margin: 2px 0 6px !important; }
.result-right-content .ant-space-vertical,
.result-right-content .ant-space-item { width: 100% !important; max-width: 100% !important; min-width: 0 !important; }

.category-tab-list { width: 100% !important; flex-wrap: nowrap !important; gap: 8px !important; align-items: center !important; height: auto !important; margin-bottom: 4px !important; }
.category-tab-list .ant-space-item { width: auto !important; flex: 0 0 auto !important; }

.wantword-result-card, .wantquotes-result-card, .wantlibrary-result-card,
.wantword-result-card .ant-card, .wantquotes-result-card .ant-card, .wantlibrary-result-card .ant-card,
.wantword-result-card .ant-card-body, .wantquotes-result-card .ant-card-body, .wantlibrary-result-card .ant-card-body { width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; }
.wantword-result-card .ant-card-body, .wantquotes-result-card .ant-card-body, .wantlibrary-result-card .ant-card-body { padding: 14px 10px !important; }

/* 找词：5 列 -> 2 列 */
.associated-words-content { flex-wrap: wrap !important; height: auto !important; }
.associated-words-content .associated-words-content-colums {
  width: 50% !important; box-sizing: border-box !important; padding: 0 6px 0 0 !important;
}
.associated-words-content .associated-words-content-colums .item-wrapper { width: 100% !important; }
.associated-words-content .item-wrapper { padding: 7px 0 !important; }
.associated-words-content .word-item { overflow: visible !important; align-items: flex-start !important; gap: 2px !important; }
.associated-words-content .item-key { min-width: 20px !important; margin-right: 4px !important; font-size: 13px !important; }
.associated-words-content .item-value { line-height: 22px !important; }
.associated-words-content .item-value-content {
  font-size: 15px !important; line-height: 22px !important;
  word-break: break-word !important; white-space: normal !important; padding-right: 4px !important;
}

/* 词条详情（词汇检索）：左释义 + 右近义/反义，小屏改纵向 */
.defi-synony-antony { flex-direction: column !important; align-items: stretch !important; gap: 12px !important; }
.defi-synony-antony .defi-content,
.defi-synony-antony .synony-antony-content,
.defi-synony-antony .synonyms-and-antonyms-content {
  width: 100% !important; max-width: 100% !important; min-width: 0 !important; box-sizing: border-box !important;
}
.defi-synony-antony .defi-content-item,
.defi-synony-antony .defi-and-source { width: 100% !important; max-width: 100% !important; }
.defi-synony-antony .synony-content { width: 100% !important; max-width: 100% !important; flex-wrap: wrap !important; }
.defi-synony-antony .defi-text, .defi-synony-antony .defi-item { word-break: break-word !important; }

/* 合并加载提示 */
#sdyd-merge-tip {
  position: fixed; left: 50%; bottom: 90px; transform: translateX(-50%);
  background: rgba(0,0,0,.72); color: #fff; font-size: 12px; line-height: 1;
  padding: 9px 14px; border-radius: 16px; z-index: 1300; pointer-events: none;
}

/* 素材库卡片宽度 */
.wantlibrary-result-card, .wantlibrary-result-card .ant-card,
.wantlibrary-result-card .ant-card-body, .wantlibrary-list { width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; }
.wantlibrary-result-card .ant-empty-image, .wantlibrary-result-card .ant-empty-image img { max-width: 100% !important; height: auto !important; }

/* 合并后的全量视图 */
.sdyd-merged .quote-column-item { width: 100% !important; padding: 0 !important; }
.sdyd-merged .item-wrapper { width: 100% !important; }
.sdyd-merged .material-sentence-item { width: 100% !important; }

/* 找句：单列 */
.wantquotes-content .quote-columns { flex-flow: column nowrap !important; }
.wantquotes-content .quote-columns .quote-column-item { width: 100% !important; padding: 0 !important; }
.wantquotes-content .quote-text { font-size: 15px !important; line-height: 24px !important; }
.wantquotes-content .quote-item { margin-bottom: 14px !important; }

/* 素材库 */
.wantlibrary-result-card .library-item, .wantlibrary-result-card .library-sentence,
.wantlibrary-result-card .result-item { font-size: 15px !important; line-height: 26px !important; }

/* 分页 */
.ant-pagination { display: flex !important; flex-wrap: wrap !important; justify-content: center !important; gap: 4px !important; }
.pagnination-wrapper, .pagination-wrapper { flex-wrap: wrap !important; gap: 8px !important; }
.page-select { margin-left: 0 !important; }
.ant-pagination-item, .ant-pagination-prev, .ant-pagination-next { min-width: 30px !important; height: 30px !important; line-height: 28px !important; margin: 0 !important; }

/* ---------------- 用户中心 / 作品 / 作者 ---------------- */
.user-center, .author-profile, .work-profile { min-width: 0 !important; width: 100% !important; flex-flow: column nowrap !important; }
.user-center .usercenter-sider {
  width: 100% !important; padding: 2px 8px !important; box-sizing: border-box !important;
  border-right: none !important; border-bottom: 1px solid #ececec !important; background: #fbfbfb !important;
}
.user-center .usercenter-sider .ant-menu {
  display: flex !important; flex-flow: row nowrap !important; width: 100% !important;
  border-right: none !important; height: auto !important; background: transparent !important;
  overflow-x: auto !important; -webkit-overflow-scrolling: touch;
}
.user-center .usercenter-sider .ant-menu-item {
  flex: 0 0 auto !important; margin: 4px 6px 4px 0 !important; padding: 0 12px !important;
  height: 32px !important; line-height: 32px !important; border-radius: 16px !important; font-size: 14px !important;
  top: 0 !important;
}
.user-center .usercenter-sider .ant-menu-item::after,
.user-center .usercenter-sider .ant-menu-item-selected::after { display: none !important; }
.user-center .usercenter-sider .ant-menu-item-selected { background: #eeeef6 !important; }
.user-center .usercenter-content { width: 100% !important; max-width: 100% !important; padding: 12px !important; box-sizing: border-box !important; }
.user-center .usercenter-content > * { max-width: 100% !important; }

/* 我的收藏 */
.user-favorites .favorites-summarize {
  flex-flow: column nowrap !important; align-items: stretch !important;
  height: auto !important; min-height: 0 !important; gap: 8px !important; width: 100% !important;
}
.user-favorites .favorites-summarize .favorites-info {
  width: 100% !important; min-width: 0 !important; height: auto !important;
  font-size: 13px !important; line-height: 22px !important; display: flex !important;
  flex-wrap: wrap !important; align-items: center !important; gap: 4px 10px !important;
}
.user-favorites .favorites-summarize .favorites-info > * { max-width: 100% !important; }
.user-favorites, .user-favorites > *, .favorites-summarize, .favorites-list, .favorites-item { width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; }
.favorites-item { width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; }
.favorites-item .favorites-item-body { width: 100% !important; flex-wrap: wrap !important; gap: 6px !important; }
.favorites-item .favorites-item-body .favorite-folder-info { width: 100% !important; max-width: 100% !important; }
.favorites-item .favorites-item-body .favorite-folder-basic-info { display: flex !important; flex-wrap: wrap !important; align-items: baseline !important; gap: 4px 10px !important; }
.favorite-folder-name { max-width: 100% !important; }
.favorite-folder-space { width: auto !important; display: flex !important; flex-wrap: wrap !important; gap: 6px !important; }
.favorites-item .favorites-item-body .favorite-folder-info .favorite-folder-desc { min-width: 0 !important; max-width: 100% !important; }
.favorites-item .favorites-item-body .favorite-folder-right-bar {
  min-width: 0 !important; width: auto !important; display: flex !important; gap: 10px !important;
}
.author-profile .author-page-breadcrumb,
.author-profile .breadcrumb-options,
.author-profile .author-profile-card,
.work-profile .work-page-breadcrumb,
.work-profile .breadcrumb-options,
.work-profile .work-profile-card { width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; }

/* ---------------- 邀请 / 帮助 / 访问异常 ---------------- */
.invite-page { min-width: 0 !important; width: 100% !important; }
.invite-page .invite-content { width: 100% !important; max-width: 100% !important; padding: 16px !important; box-sizing: border-box !important; }
.invite-page .invite-content .invite-code-input-div { width: 100% !important; }
.invite-page .invite-content img, .invite-page .invite-content .ant-image { max-width: 100% !important; height: auto !important; }
.invite-page .invite-content .ant-space, .invite-page .invite-content .ant-space-item { max-width: 100% !important; }
.help { width: 100% !important; padding: 24px 14px !important; box-sizing: border-box !important; }
.help h2 { font-size: 20px !important; }
.against-reptiles { width: 100% !important; max-width: 100% !important; padding: 40px 16px 0 !important; box-sizing: border-box !important; }
.against-reptiles .text-content p { font-size: 14px !important; line-height: 22px !important; }

/* ---------------- 页脚 ---------------- */
.page-footer { min-width: 0 !important; width: 100% !important; height: auto !important; padding: 20px 14px !important; box-sizing: border-box !important; }
.page-footer .footer-content { min-width: 0 !important; width: 100% !important; height: auto !important; flex-flow: column wrap !important; gap: 16px !important; }
.page-footer .footer-logo { width: 100% !important; height: auto !important; gap: 8px !important; }
.page-footer .footer-logo .copy-right { width: 100% !important; height: auto !important; }
.page-footer .footer-logo .copy-right p { font-size: 11px !important; line-height: 16px !important; }
.page-footer .footer-right { flex-direction: column !important; gap: 14px !important; width: 100% !important; }
.page-footer .footer-list { flex-flow: row wrap !important; gap: 14px !important; width: 100% !important; }
.page-footer .footer-feedback { width: 100% !important; height: auto !important; }
.page-footer .feedback-btn, .page-footer .old-version-btn { width: 100% !important; max-width: 320px !important; }

/* ---------------- 弹层：登录 / 反馈 / 详情 ---------------- */
.ant-modal { width: calc(100vw - 20px) !important; max-width: calc(100vw - 20px) !important; margin: 0 auto !important; top: 32px !important; padding-bottom: 20px !important; }
.ant-modal-content { padding: 0 !important; }
.ant-modal-body { padding: 14px !important; max-height: 78vh; overflow-y: auto; }
.ant-drawer-content-wrapper { max-width: 100vw !important; }
.ant-popover { max-width: calc(100vw - 16px) !important; }
.ant-popover-inner-content { max-width: 100% !important; }

/* ---------------- 词条详情卡（PC 上是 480px 浮层） ---------------- */
.ant-popover.sdyd-wordpop {
  position: fixed !important; left: 10px !important; right: 10px !important;
  top: auto !important; bottom: 14px !important; width: auto !important; max-width: none !important;
  transform: none !important; margin: 0 !important; padding-bottom: 0 !important; z-index: 1400 !important;
}
.ant-popover.sdyd-wordpop .ant-popover-arrow { display: none !important; }
.ant-popover.sdyd-wordpop .ant-popover-inner { width: 100% !important; max-width: 100% !important; border-radius: 12px !important; }
.ant-popover.sdyd-wordpop .ant-popover-inner-content { max-width: 100% !important; }
.ant-popover.sdyd-wordpop .word-item-modal-content,
.ant-popover.sdyd-wordpop .word-item-modal-body { width: 100% !important; max-width: 100% !important; }
.ant-popover.sdyd-wordpop .word-item-modal-body { max-height: 58vh; overflow-y: auto; -webkit-overflow-scrolling: touch; }
.ant-popover.sdyd-wordpop .word-modal-tools,
.ant-popover.sdyd-wordpop .word-item-modal-tools { flex-wrap: wrap !important; gap: 8px !important; }

/* ---------------- 输入联想下拉 ---------------- */
.ant-select-dropdown { max-width: calc(100vw - 24px) !important; }
.auto-complete-list { width: 100% !important; }
.library-input-tooltip .ant-tooltip-content { width: calc(100vw - 40px) !important; }
.library-input-tooltip .library-input-tooltip-content { width: 100% !important; box-sizing: border-box !important; }

/* ---------------- 每日一句 / 引导气泡 ---------------- */
.ant-popover.day-sign-popover {
  position: fixed !important; left: auto !important; right: 8px !important; top: 56px !important;
  width: auto !important; max-width: calc(100vw - 16px) !important; transform: none !important;
}
.ant-popover.day-sign-popover .ant-popover-inner { max-width: 100% !important; }
.ant-popover.day-sign-popover .ant-popover-arrow { display: none !important; }
.ant-popover.novice-guide {
  left: 8px !important; right: 8px !important; width: auto !important; max-width: none !important;
}
.ant-popover.novice-guide .ant-popover-inner { width: 100% !important; }
.ant-popover-inner-content { max-width: calc(100vw - 40px) !important; }
.ant-tooltip { max-width: calc(100vw - 24px) !important; }

/* ---------------- 平板（640-900）适度居中 ---------------- */
@media (min-width: 640px) and (max-width: 900px) {
  .home-first-page .home-first-page-content { max-width: 640px !important; margin: 0 auto !important; }
  .result-right-content { max-width: 720px !important; margin: 0 auto !important; }
  .user-center .usercenter-content { max-width: 720px !important; margin: 0 auto !important; }
}

/* 结果页：合并成功后才隐藏分页栏 */
body.sdyd-merge-on .pagnination-wrapper,
body.sdyd-merge-on .pagination-wrapper,
body.sdyd-merge-on .page-nation { display: none !important; }

/* ---------------- 回到顶部 ---------------- */
.ant-back-top, .back-top { right: 14px !important; bottom: calc(76px + env(safe-area-inset-bottom, 0px)) !important; left: auto !important; top: auto !important; }
.ant-back-top-content { width: 40px !important; height: 40px !important; line-height: 40px !important; border-radius: 50% !important; }

/* ---------------- 自建：筛选按钮 / 遮罩 ---------------- */
#sdyd-filter-btn {
  display: inline-flex !important; align-items: center !important; gap: 4px;
  width: auto !important; max-width: 100% !important; align-self: flex-start !important; flex: 0 0 auto !important;
  height: 30px; padding: 0 12px; margin: 0 0 8px 0;
  border-radius: 15px; border: 1px solid #d9d9d9; background: #fff; color: #2d2d2d;
  font-size: 13px; line-height: 1; box-shadow: 0 1px 3px rgba(0,0,0,.06);
}
#sdyd-filter-btn:active { background: #f3f3f8; }
#sdyd-back-btn {
  display: inline-flex !important; align-items: center !important; justify-content: center !important;
  flex: 0 0 auto !important; width: 32px !important; height: 32px !important; margin-right: 2px !important;
  border: none; background: transparent; color: #2d2d2d; font-size: 24px; line-height: 1;
}
#sdyd-filter-mask {
  display: none; position: fixed; left: 0; top: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,.38); z-index: 1190;
}
body.sdyd-filter-open #sdyd-filter-mask { display: block; }
body.sdyd-filter-open { overflow: hidden !important; }
#sdyd-filter-close {
  position: absolute; right: 12px; top: 12px; width: 30px; height: 30px; line-height: 30px;
  text-align: center; border-radius: 50%; background: #f2f2f5; color: #666; font-size: 16px;
}
}
`;

  var style = document.createElement('style');
  style.id = 'sdyd-mobile-style';
  style.textContent = CSS;

  function injectStyle() {
    var parent = document.head || document.documentElement;
    if (!parent) return false;
    if (!style.parentNode) parent.appendChild(style);
    else if (parent.lastElementChild !== style) parent.appendChild(style);
    return true;
  }
  if (!injectStyle()) {
    var tries = 0;
    var timer = setInterval(function () {
      if (injectStyle() || ++tries > 800) clearInterval(timer);
    }, 10);
  }
  var reorderTimer = null;
  function ensureLast() {
    if (reorderTimer) return;
    reorderTimer = setTimeout(function () {
      reorderTimer = null;
      var h = document.head;
      if (h && style.parentNode === h && h.lastElementChild !== style) h.appendChild(style);
    }, 300);
  }
  function watchHead() {
    var h = document.head;
    if (!h) { setTimeout(watchHead, 30); return; }
    try { new MutationObserver(ensureLast).observe(h, { childList: true }); } catch (e) {}
  }
  watchHead();
  document.addEventListener('DOMContentLoaded', injectStyle);
  window.addEventListener('load', injectStyle);

  /* =============================================================
   * 3. 结构增强
   *    a) 结果页左侧筛选栏 -> 抽屉 + 顶部"筛选"按钮
   * =========================================================== */
  function closeFilter() {
    document.body.classList.remove('sdyd-filter-open');
    var mk = document.getElementById('sdyd-filter-mask');
    if (mk) mk.style.display = 'none';
  }

  function initFilterDrawer() {
    var left = document.querySelector('.result-left-filter');
    if (!left) return;
    if (document.getElementById('sdyd-filter-btn')) return;

    var btn = document.createElement('button');
    btn.id = 'sdyd-filter-btn';
    btn.type = 'button';
    btn.innerHTML = '<span aria-hidden="true">☰</span> 筛选';
    btn.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      document.body.classList.add('sdyd-filter-open');
      var mk = document.getElementById('sdyd-filter-mask');
      if (mk) mk.style.display = 'block';
    });

    var host = document.querySelector('.result-right-content') || left.parentNode;
    if (host) host.insertBefore(btn, host.firstChild);

    if (!document.getElementById('sdyd-filter-mask')) {
      var mask = document.createElement('div');
      mask.id = 'sdyd-filter-mask';
      mask.style.display = 'none';
      mask.addEventListener('click', function () { closeFilter(); });
      document.body.appendChild(mask);
    }
    if (!document.getElementById('sdyd-filter-close')) {
      var close = document.createElement('div');
      close.id = 'sdyd-filter-close';
      close.textContent = '✕';
      close.addEventListener('click', function () { closeFilter(); });
      left.appendChild(close);
    }
  }

  /* 词条详情浮层：PC 是 480px 弹层，这里改成底部居中卡片 */
  function markWordPopover() {
    var nodes = document.querySelectorAll('.word-item-modal-content');
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i].parentElement;
      while (n && !(n.classList && n.classList.contains('ant-popover'))) n = n.parentElement;
      if (n && !n.classList.contains('sdyd-wordpop')) n.classList.add('sdyd-wordpop');
    }
  }

  /* 结果页：隐藏了 logo，补一个返回按钮 */
  function initBackBtn() {
    var isResult = !!document.querySelector('.result');
    var existed = document.getElementById('sdyd-back-btn');
    if (!isResult) { if (existed) existed.remove(); return; }
    if (existed) return;
    var content = document.querySelector('.page-header .header-content');
    if (!content) return;
    var btn = document.createElement('button');
    btn.id = 'sdyd-back-btn';
    btn.type = 'button';
    btn.innerHTML = '&#8249;';
    btn.setAttribute('aria-label', '返回');
    btn.addEventListener('click', function () {
      if (window.history.length > 1) window.history.back();
      else window.location.href = '/';
    });
    content.insertBefore(btn, content.firstChild);
  }

  /* 每日一句默认弹出会挡住首屏搜索区：小屏首次进入自动收起一次（本会话不再干预） */
  /* 每日一句卡片默认弹出会盖住搜索框：小屏默认收起，点日历图标可随时再看 */
  var dayCardStopped = false, dayCardTimer = null;
  function initDayCard() {
    if (window.innerWidth > 560) return;
    if (dayCardTimer || dayCardStopped) return;
    var tries = 0;
    dayCardTimer = setInterval(function () {
      if (dayCardStopped || ++tries > 26) { clearInterval(dayCardTimer); dayCardTimer = null; return; }
      var pops = document.querySelectorAll('.ant-popover');
      for (var i = 0; i < pops.length; i++) {
        var p = pops[i];
        if (p.className.indexOf('hidden') >= 0) continue;
        if ((p.innerText || '').indexOf('收起') < 0) continue;
        p.style.display = 'none';
      }
    }, 600);
    document.addEventListener('click', function (e) {
      var t = e.target;
      var trigger = t && t.closest ? t.closest('.header-day, #sign-icon, [class*="header-day"]') : null;
      if (!trigger) return;
      dayCardStopped = true;
      if (dayCardTimer) { clearInterval(dayCardTimer); dayCardTimer = null; }
      setTimeout(function () {
        var pops = document.querySelectorAll('.ant-popover');
        for (var i = 0; i < pops.length; i++) {
          if ((pops[i].innerText || '').indexOf('收起') >= 0) pops[i].style.display = '';
        }
      }, 260);
    }, true);
  }

  /* 「觉得网站好用，添加收藏」这类运营弹窗：直接移除 */
  var PROMO_RE = /觉得[^，。]{0,10}好用|好用[^，。]{0,8}收藏|收藏本站|收藏本页|添加收藏|加入收藏|把本站收藏/;
  function killCollectPromo() {
    try {
      var boxes = document.querySelectorAll('.ant-modal, .ant-notification-notice, .ant-message-notice, .ant-popover, .ant-modal-confirm');
      for (var i = 0; i < boxes.length; i++) {
        var el = boxes[i];
        if (!el.getBoundingClientRect().width) continue;
        var t = el.innerText || '';
        if (!PROMO_RE.test(t)) continue;
        if (/取消收藏|已收藏|收藏成功|收藏夹/.test(t)) continue;
        try { el.remove(); } catch (e) { el.style.display = 'none'; }
      }
    } catch (e) {}
  }

  /* 站点的引导气泡（锁定筛选条件 / 新手引导）：自动点「好的 / 知道了」 */
  var guideLocked = 0;
  function dismissGuides() {
    try {
      if (!CONFIG.dismissGuides) return;
      if (Date.now() - guideLocked < 1500) return;
      var pops = document.querySelectorAll('.ant-popover');
      for (var i = 0; i < pops.length; i++) {
        var p = pops[i];
        if (p.className.indexOf('hidden') >= 0) continue;
        var t = p.innerText || '';
        if (!/锁定筛选条件|新手引导|引导|下一步|知道了|好的/.test(t)) continue;
        if (/登录|验证码|密码|手机号|微信/.test(t)) continue;
        var btns = p.querySelectorAll('button');
        for (var j = 0; j < btns.length; j++) {
          if (/^(好的|知道了|我明白了|下一步|开始使用|确定)$/.test((btns[j].innerText || '').trim())) {
            btns[j].click();
            guideLocked = Date.now();
            break;
          }
        }
      }
    } catch (e) {}
  }

  /* 结果页：每页条数先拉到最大（合并会接管，这里只是兜底） */
  var pageSizeTimer = null, pageSizeDone = false;
  function autoMaxPageSize() {
    if (pageSizeDone) return;
    var sel = document.querySelector('.page-select');
    if (!sel) return;
    if (sel.className.indexOf('disabled') >= 0) return;
    if ((sel.innerText || '').trim() === '80') { pageSizeDone = true; return; }
    if (pageSizeTimer) return;
    pageSizeTimer = setTimeout(function () {
      pageSizeTimer = null;
      try {
        var trigger = sel.querySelector('.ant-select-selector');
        if (trigger) trigger.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
        setTimeout(function () {
          var items = document.querySelectorAll('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item');
          for (var i = 0; i < items.length; i++) {
            if ((items[i].innerText || '').trim() === '80') { items[i].click(); pageSizeDone = true; return; }
          }
        }, 400);
      } catch (e) {}
    }, 1500);
  }

  /* =============================================================
   * 结果页「全部合并到一页」：逐页抓取条目，重建为一张完整列表
   * （不修改 React 节点，只把原容器隐藏、旁边放一份全量只读视图）
   * =========================================================== */
  var mergeStarted = false, mergeCooldown = 0, mergeDisabled = false, mergeToken = 0;
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function mergeSpec() {
    if (document.querySelector('.wantword-result-card')) {
      return { container: '.associated-words-content', item: '.item-wrapper', colClass: 'associated-words-content-colums', perCol: 16 };
    }
    if (document.querySelector('.wantquotes-result-card')) {
      return { container: '.quote-columns', item: '.quote-item', colClass: 'quote-column-item', perCol: 99999 };
    }
    if (document.querySelector('.wantlibrary-result-card')) {
      return { container: '.ant-card-body', item: '.material-sentence-item', colClass: '', perCol: 99999 };
    }
    return null;
  }

  function resetMerge() {
    mergeToken++;
    document.body.setAttribute('data-sdyd-merge', 'reset');
    var views = document.querySelectorAll('.sdyd-merged');
    for (var i = 0; i < views.length; i++) views[i].remove();
    var bases = document.querySelectorAll('[data-sdyd-base]');
    for (var j = 0; j < bases.length; j++) {
      bases[j].style.display = '';
      bases[j].removeAttribute('data-sdyd-base');
    }
    var hid = document.querySelectorAll('[data-sdyd-pager-hidden]');
    for (var k = 0; k < hid.length; k++) { hid[k].style.display = ''; hid[k].removeAttribute('data-sdyd-pager-hidden'); }
    mergeStarted = false;
    pageSizeDone = false;
    mergeDisabled = true;
    mergeCooldown = Date.now();
    document.body.classList.remove('sdyd-merge-on');
  }

  function initMergePages() {
    if (mergeStarted) return;
    if (mergeDisabled) return;
    if (Date.now() - mergeCooldown < 2600) return;
    var pager = document.querySelector('.pagnination-wrapper, .page-nation');
    if (!pager) return;
    var btns = pager.querySelectorAll('.ant-pagination-item');
    if (btns.length < 2) return;
    mergeStarted = true;
    setTimeout(function () { doMerge(pager); }, 1000);
  }

  async function waitListStable(selector) {
    var last = '', stable = 0;
    for (var i = 0; i < 18; i++) {
      var el = document.querySelector(selector);
      var cur = el ? (el.innerText || '').slice(0, 400) : '';
      if (cur && cur === last) { stable++; if (stable >= 2) return true; }
      else { stable = 0; last = cur; }
      await sleep(320);
    }
    return false;
  }

  async function doMerge(pager) {
    var myToken = mergeToken;
    try {
      var preSpec = mergeSpec();
      if (preSpec) await waitListStable(preSpec.container);
      if (myToken !== mergeToken) return;
      var spec = mergeSpec();
      if (!spec) return;
      var box = document.querySelector(spec.container);
      if (!box) return;
      var tip = document.createElement('div');
      tip.id = 'sdyd-merge-tip';
      tip.textContent = '正在加载全部结果…';
      document.body.appendChild(tip);
      var htmls = [];
      var collect = function () {
        var c = document.querySelector(spec.container);
        if (!c) return;
        var arr = c.querySelectorAll(spec.item);
        for (var i = 0; i < arr.length; i++) htmls.push(arr[i].outerHTML);
      };
      collect();
      var total = pager.querySelectorAll('.ant-pagination-item').length;
      for (var i = 2; i <= total && i <= 20; i++) {
        var btn = pager.querySelector('.ant-pagination-item-' + i);
        if (!btn) break;
        btn.click();
        await sleep(650);
        if (myToken !== mergeToken) return;
        collect();
      }
      var first = pager.querySelector('.ant-pagination-item-1');
      if (first) { first.click(); await sleep(600); }
      if (myToken !== mergeToken) return;

      var base = document.querySelector(spec.container);
      if (!base || !htmls.length) return;
      var view = document.createElement('div');
      view.className = (base.className || '') + ' sdyd-merged';
      var html = '';
      if (spec.colClass) {
        var perCol = spec.perCol;
        for (var k = 0; k < htmls.length; k += perCol) {
          html += '<div class="' + spec.colClass + '">' + htmls.slice(k, k + perCol).join('') + '</div>';
        }
      } else {
        html = htmls.join('');
      }
      view.innerHTML = html;
      document.body.setAttribute('data-sdyd-merge', 'done');
      var tp = document.getElementById('sdyd-merge-tip');
      if (tp) tp.remove();
      base.parentNode.insertBefore(view, base.nextSibling);
      base.style.display = 'none';
      base.setAttribute('data-sdyd-base', '1');
      pager.style.display = 'none';
      pager.setAttribute('data-sdyd-pager-hidden', '1');
      document.body.classList.add('sdyd-merge-on');
      // 克隆节点没有 React 事件：给词条加“点击搜索”兜底
      view.addEventListener('click', function (e) {
        var t = e.target;
        if (!t || !t.closest) return;
        var wrap = t.closest(spec.item);
        if (!wrap) return;
        var txt = (wrap.innerText || '').replace(/\s+/g, ' ').trim().replace(/^\d+\.\s*/, '');
        if (!txt) return;
        window.location.href = '/wantWordsResult?lang=zh&query=' + encodeURIComponent(txt) + '&category=1001';
      });
    } catch (e) {}
  }

  /* 结果页：滚到最底部自动翻下一页，省掉手动点分页 */
  var autoPageLocked = 0, autoPageBound = false;
  function initAutoPage() {
    if (autoPageBound) return;
    if (!/^(\/wantWordsResult|\/wantQuotesResult|\/wantLibraryResult|\/wantCollocResult)/.test(location.pathname)) return;
    autoPageBound = true;
    window.addEventListener('scroll', function () {
      var now = Date.now();
      if (mergeStarted) return;
      if (now - autoPageLocked < 1800) return;
      var gap = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      if (gap > 90) return;
      var next = document.querySelector('.ant-pagination-next');
      if (!next || next.className.indexOf('disabled') >= 0) return;
      autoPageLocked = now;
      try { next.click(); } catch (e) {}
    }, { passive: true });
  }

  /* 「小程序，全新上线」这类引导浮层：PC 内容已在时一律移除 */
  function killMiniProgramPopup() {
    if (!CONFIG.killMiniProgram) return;
    var boxes = document.querySelectorAll('.mobile, .ant-modal, .ant-drawer-content, .ant-popover');
    for (var i = 0; i < boxes.length; i++) {
      var el = boxes[i];
      if (el.contains(document.querySelector('.theme-wantwords, .theme-wantquotes, .theme-wantlibrary, .theme-wantcolloc'))) continue;
      if (el.id === 'sdyd-filter-mask' || el.id === 'sdyd-filter-btn') continue;
      var t = el.innerText || '';
      if (t.indexOf('小程序') < 0) continue;
      if (!/(体验|扫码|打开|上线|前往|进入)/.test(t)) continue;
      if (el.classList && el.classList.contains('ant-popover') && el.classList.contains('ant-popover-hidden')) continue;
      try { el.remove(); } catch (e) { el.style.display = 'none'; }
    }
  }

  /* 「当前处于游客模式」提示：自动点“以后”，等价于用户选择暂不登录 */
  var guestClosed = false;
  function dismissGuestTip() {
    if (!CONFIG.dismissGuestTip || guestClosed) return;
    var pops = document.querySelectorAll('.ant-popover.login-popconfirm');
    for (var i = 0; i < pops.length; i++) {
      var p = pops[i];
      if (p.className.indexOf('hidden') >= 0) continue;
      var btns = p.querySelectorAll('button');
      for (var j = 0; j < btns.length; j++) {
        if (/^以\s*后$/.test((btns[j].innerText || '').trim())) {
          btns[j].click();
          guestClosed = true;
          return;
        }
      }
    }
  }

  /* 页面净化：隐藏广告与冗余页脚，并在 PC 内容已渲染时干掉「小程序」引导层 */
  var CONFIG = {
    clean: true,              // 隐藏广告 / 冗余页脚 / 反馈浮标
    killMiniProgram: true,    // 干掉「小程序」引导浮层
    dismissGuestTip: true,    // 自动关掉「当前处于游客模式」提示
    dismissGuides: true       // 自动关掉站点的引导气泡（锁定筛选条件等）
  };

  function applyClean() {
    if (!CONFIG.clean || !document.documentElement) return;
    document.documentElement.classList.add('sdyd-clean');
    var pc = document.querySelector('.theme-wantwords, .theme-wantquotes, .theme-wantlibrary, .theme-wantcolloc');
    if (!pc) return;
    document.documentElement.classList.add('sdyd-pc-ok');
    var mobiles = document.querySelectorAll('.mobile');
    for (var i = 0; i < mobiles.length; i++) {
      if (!mobiles[i].contains(pc)) { try { mobiles[i].remove(); } catch (e) { mobiles[i].style.display = 'none'; } }
    }
  }

  var lastPath = location.pathname + location.search;
  function queryOf(u) {
    try { return new URL(u, location.href).searchParams.get('query') || ''; } catch (e) { return ''; }
  }
  function onRouteChange() {
    var cur = location.pathname + location.search;
    if (cur === lastPath) return;
    var prevQ = queryOf(lastPath), nextQ = queryOf(cur);
    lastPath = cur;
    closeFilter();
    resetMerge();
    if (nextQ && nextQ !== prevQ) mergeDisabled = false;  // 换了搜索词才允许重新合并
  }

  function init() {
    if (!document.body) return;
    onRouteChange();
    initFilterDrawer();
    initBackBtn();
    markWordPopover();
    applyClean();
    autoMaxPageSize();
    initAutoPage();
    initMergePages();
    dismissGuides();
    killCollectPromo();
    killMiniProgramPopup();
    dismissGuestTip();
    initDayCard();
  }

  var initTimer = null;
  function scheduleInit() {
    if (initTimer) return;
    initTimer = setTimeout(function () { initTimer = null; init(); }, 120);
  }

  setInterval(init, 900);
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('.category-tab-span, .ant-tabs-tab, .filter-item, .ant-checkbox-wrapper, .sub-category-section')) {
      if (document.querySelector('.sdyd-merged')) resetMerge();
    }
  }, true);
  document.addEventListener('DOMContentLoaded', init);
  window.addEventListener('load', init);
  window.addEventListener('popstate', scheduleInit);
  try {
    new MutationObserver(scheduleInit)
      .observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})();
