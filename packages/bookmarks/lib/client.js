// 书签管理器客户端：单文件、自包含，只依赖宿主提供的 react。
window.__ModuleLoader__ = window.__ModuleLoader__ || {
  modules: {},
  load: function (m) {
    this.modules[m.id] = m.factory;
  },
};
window.__ModuleLoader__.load({
  id: "dsh-workbench-bookmarks",
  factory: function (require) {
    var module = { exports: {} };
    var exports = module.exports;
    var root = typeof window !== "undefined" ? window : null;
    var host = root && root.__WB_HOST__;
    if (!host) {
      if (typeof console !== "undefined") {
        console.error("[dsh-workbench-bookmarks] 宿主前端未就绪");
      }
      module.exports = { name: "dsh-workbench-bookmarks", inject: [], apply: function () {} };
      return module.exports;
    }

    var React = require("react");
    var h = React.createElement;

    var ADDON_ID = "wb-addon-bookmarks";
    var VIEW_ID = "bookmarks";
    var STYLE_ID = "wb-bookmarks-style";
    var PAGE_SIZE = 200;

    var SCHEME_RE = /^([a-zA-Z][a-zA-Z0-9+.-]*):([\s\S]*)$/;
    var HOST_PORT_RE = /^\d+(?:[/?#]|$)/;
    var NON_HTTP_SCHEMES = {
      javascript: true,
      vbscript: true,
      data: true,
      blob: true,
      file: true,
      mailto: true,
      tel: true,
      ftp: true,
      ftps: true,
      ssh: true,
      ws: true,
      wss: true,
      about: true,
      chrome: true,
      edge: true,
    };

    var COPY = {
      zh: {
        title: "书签",
        subtitle: "保存常用网页地址，支持名称、地址与图标",
        searchLabel: "搜索书签",
        searchPlaceholder: "搜索名称或地址",
        refresh: "刷新",
        create: "新建书签",
        total: "共 {n} 个书签",
        matched: "匹配 {n} 个书签",
        loading: "正在读取书签…",
        loadErrorTitle: "读取书签失败",
        retry: "重试",
        emptyTitle: "还没有书签",
        emptyDesc: "把常用网页保存到这里，随时打开。",
        noResultsTitle: "没有匹配的书签",
        noResultsDesc: "换个关键词，或新建一个书签。",
        clearSearch: "清空搜索",
        open: "打开",
        edit: "编辑",
        delete: "删除",
        updatedAt: "更新于 {time}",
        editorCreateTitle: "新建书签",
        editorEditTitle: "编辑书签",
        nameLabel: "名称",
        namePlaceholder: "例如：Skills管理平台",
        urlLabel: "地址",
        urlPlaceholder: "https://example.com",
        iconLabel: "图标",
        iconPlaceholder: "表情、文字或图片地址，例如 🧩",
        iconHint: "可留空；填写 http(s) 图片地址会显示为图标。",
        preview: "预览",
        previewName: "书签名称",
        previewUrl: "example.com",
        cancel: "取消",
        save: "保存",
        createSubmit: "创建",
        saving: "保存中…",
        deleteTitle: "删除书签",
        deleteDesc: "确定删除「{name}」吗？删除后不再出现在列表中。",
        deleting: "删除中…",
        close: "关闭",
        nameRequired: "请输入书签名称",
        nameTooLong: "书签名称不能超过 200 个字符",
        urlRequired: "请输入书签地址",
        urlInvalid: "请输入有效的网址（仅支持 http/https）",
        urlUnsupported: "仅支持 http/https 地址，不支持 {scheme}: 协议",
        urlTooLong: "书签地址不能超过 2048 个字符",
        iconTooLong: "书签图标不能超过 2048 个字符",
        iconInvalid: "图标图片地址无效，仅支持 http/https",
        apiUnavailable: "工作台 API 不可用",
        genericError: "操作失败，请稍后重试",
      },
      en: {
        title: "Bookmarks",
        subtitle: "Save useful links with a name, URL and icon",
        searchLabel: "Search bookmarks",
        searchPlaceholder: "Search name or URL",
        refresh: "Refresh",
        create: "New bookmark",
        total: "{n} bookmarks",
        matched: "{n} matches",
        loading: "Loading bookmarks…",
        loadErrorTitle: "Failed to load bookmarks",
        retry: "Retry",
        emptyTitle: "No bookmarks yet",
        emptyDesc: "Save frequently used links here for quick access.",
        noResultsTitle: "No matching bookmarks",
        noResultsDesc: "Try another keyword or create a new bookmark.",
        clearSearch: "Clear search",
        open: "Open",
        edit: "Edit",
        delete: "Delete",
        updatedAt: "Updated {time}",
        editorCreateTitle: "New bookmark",
        editorEditTitle: "Edit bookmark",
        nameLabel: "Name",
        namePlaceholder: "e.g. Skills Hub",
        urlLabel: "URL",
        urlPlaceholder: "https://example.com",
        iconLabel: "Icon",
        iconPlaceholder: "Emoji, text or image URL, e.g. 🧩",
        iconHint: "Optional; an http(s) image URL is shown as the icon.",
        preview: "Preview",
        previewName: "Bookmark name",
        previewUrl: "example.com",
        cancel: "Cancel",
        save: "Save",
        createSubmit: "Create",
        saving: "Saving…",
        deleteTitle: "Delete bookmark",
        deleteDesc: "Delete “{name}”? It will be removed from the list.",
        deleting: "Deleting…",
        close: "Close",
        nameRequired: "Enter a bookmark name",
        nameTooLong: "Bookmark name must be 200 characters or fewer",
        urlRequired: "Enter a bookmark URL",
        urlInvalid: "Enter a valid http/https URL",
        urlUnsupported: "Only http/https URLs are supported; {scheme}: is not allowed",
        urlTooLong: "Bookmark URL must be 2048 characters or fewer",
        iconTooLong: "Bookmark icon must be 2048 characters or fewer",
        iconInvalid: "Invalid icon image URL; only http/https is supported",
        apiUnavailable: "Workbench API is unavailable",
        genericError: "Something went wrong. Please try again.",
      },
    };

    var STYLES = [
      ".wbb-root{--wbb-gap:12px;display:flex;flex-direction:column;gap:var(--wbb-gap);padding:16px;overflow:auto;flex:1;min-height:0;box-sizing:border-box;color:var(--wb-text,inherit);font-size:13px;line-height:1.45}",
      ".wbb-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}",
      ".wbb-heading{min-width:0;flex:0 1 auto}",
      ".wbb-title-row{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}",
      ".wbb-title{margin:0;font-size:18px;font-weight:650;line-height:1.3;color:var(--wb-text,inherit)}",
      ".wbb-count{font-size:12px;color:var(--wb-muted);font-variant-numeric:tabular-nums}",
      ".wbb-sub{margin:2px 0 0;font-size:12px;color:var(--wb-muted)}",
      ".wbb-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;flex:1 1 auto;justify-content:flex-end}",
      ".wbb-search{position:relative;display:flex;align-items:center;flex:0 1 280px;min-width:180px;max-width:100%}",
      ".wbb-search-icon{position:absolute;left:10px;color:var(--wb-muted);pointer-events:none}",
      ".wbb-input,.wbb-search-input{box-sizing:border-box;width:100%;min-height:36px;padding:0 10px;border:1px solid var(--wb-border,var(--wb-line));border-radius:8px;background:var(--wb-surface);color:var(--wb-text,inherit);font:inherit;outline:none;transition:border-color .14s ease,box-shadow .14s ease}",
      ".wbb-search-input{padding-left:32px}",
      ".wbb-input::placeholder,.wbb-search-input::placeholder{color:var(--wb-muted)}",
      ".wbb-input:hover:not(:disabled),.wbb-search-input:hover:not(:disabled){border-color:color-mix(in oklab,var(--wb-accent) 44%,var(--wb-border,var(--wb-line)))}",
      ".wbb-input:focus-visible,.wbb-search-input:focus-visible{border-color:var(--wb-accent);box-shadow:0 0 0 3px color-mix(in oklab,var(--wb-accent) 18%,transparent)}",
      ".wbb-input:disabled,.wbb-search-input:disabled{opacity:.6;cursor:not-allowed}",
      ".wbb-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;min-height:34px;padding:0 12px;border:1px solid var(--wb-border,var(--wb-line));border-radius:8px;background:var(--wb-surface);color:var(--wb-text,inherit);font:inherit;font-size:13px;line-height:1.1;text-decoration:none;white-space:nowrap;cursor:pointer;transition:background .14s ease,border-color .14s ease,color .14s ease,opacity .14s ease}",
      ".wbb-btn:hover:not(:disabled){border-color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 8%,var(--wb-surface))}",
      ".wbb-btn:disabled{opacity:.55;cursor:not-allowed}",
      ".wbb-btn:focus-visible,.wbb-icon-btn:focus-visible,.wbb-card-name:focus-visible{outline:2px solid var(--wb-accent);outline-offset:2px}",
      ".wbb-btn-primary{border-color:var(--wb-accent);background:var(--wb-accent);color:var(--wb-on-accent,var(--wb-card))}",
      ".wbb-btn-primary:hover:not(:disabled){border-color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 86%,var(--wb-text))}",
      ".wbb-btn-danger{border-color:color-mix(in oklab,var(--wb-danger) 38%,transparent);background:transparent;color:var(--wb-danger)}",
      ".wbb-btn-danger:hover:not(:disabled){border-color:var(--wb-danger);background:color-mix(in oklab,var(--wb-danger) 10%,transparent)}",
      ".wbb-btn-sm{min-height:30px;padding:0 9px;font-size:12px}",
      ".wbb-icon-btn{display:inline-flex;align-items:center;justify-content:center;flex:none;width:30px;height:30px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--wb-muted);cursor:pointer}",
      ".wbb-icon-btn:hover:not(:disabled){background:color-mix(in oklab,var(--wb-accent) 10%,transparent);color:var(--wb-text,inherit)}",
      ".wbb-icon-btn:disabled{opacity:.5;cursor:not-allowed}",
      ".wbb-alert{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 12px;border:1px solid color-mix(in oklab,var(--wb-danger) 35%,transparent);border-radius:10px;background:color-mix(in oklab,var(--wb-danger) 9%,transparent);color:var(--wb-danger);font-size:12px}",
      ".wbb-alert-text{min-width:0;overflow-wrap:anywhere}",
      ".wbb-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:12px;align-items:stretch}",
      ".wbb-card{display:flex;flex-direction:column;gap:10px;min-width:0;box-sizing:border-box;padding:14px;border:1px solid var(--wb-border,var(--wb-line));border-radius:var(--wb-radius-card,12px);background:var(--wb-card);transition:border-color .14s ease,box-shadow .14s ease}",
      ".wbb-card:hover{border-color:color-mix(in oklab,var(--wb-accent) 42%,var(--wb-border,var(--wb-line)));box-shadow:0 6px 18px color-mix(in oklab,var(--wb-muted) 12%,transparent)}",
      ".wbb-card-top{display:flex;align-items:center;gap:10px;min-width:0}",
      ".wbb-icon{display:inline-flex;align-items:center;justify-content:center;flex:none;width:40px;height:40px;overflow:hidden;box-sizing:border-box;border:1px solid color-mix(in oklab,var(--wb-border,var(--wb-line)) 70%,transparent);border-radius:10px;background:color-mix(in oklab,var(--wb-accent) 10%,transparent);color:var(--wb-accent)}",
      ".wbb-icon-image img{display:block;width:100%;height:100%;object-fit:cover}",
      ".wbb-icon-text{padding:0 4px;color:var(--wb-text,inherit);font-size:20px;line-height:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".wbb-icon-default{color:var(--wb-accent)}",
      ".wbb-card-heading{display:flex;flex-direction:column;gap:2px;flex:1 1 auto;min-width:0}",
      ".wbb-card-name{display:block;min-width:0;overflow:hidden;color:var(--wb-text,inherit);font-size:14px;font-weight:650;line-height:1.35;text-decoration:none;text-overflow:ellipsis;white-space:nowrap}",
      ".wbb-card-name:hover{color:var(--wb-accent);text-decoration:underline;text-underline-offset:2px}",
      ".wbb-card-host{display:block;min-width:0;overflow:hidden;color:var(--wb-muted);font-size:12px;line-height:1.35;text-overflow:ellipsis;white-space:nowrap}",
      ".wbb-card-url{display:-webkit-box;min-width:0;overflow:hidden;color:var(--wb-muted);font-size:12px;line-height:1.45;overflow-wrap:anywhere;word-break:break-word;-webkit-box-orient:vertical;-webkit-line-clamp:2}",
      ".wbb-card-meta{color:var(--wb-muted);font-size:11px;line-height:1.4;font-variant-numeric:tabular-nums}",
      ".wbb-card-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:auto}",
      ".wbb-state{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:180px;padding:40px 20px;text-align:center;color:var(--wb-muted)}",
      ".wbb-state-title{color:var(--wb-text,inherit);font-size:15px;font-weight:600;line-height:1.4}",
      ".wbb-state-error .wbb-state-title{color:var(--wb-danger)}",
      ".wbb-state-desc{max-width:420px;font-size:12px;line-height:1.55;overflow-wrap:anywhere}",
      ".wbb-empty-actions{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:4px}",
      ".wbb-spinner{width:24px;height:24px;border:2px solid color-mix(in oklab,var(--wb-accent) 20%,transparent);border-top-color:var(--wb-accent);border-radius:50%;animation:wbb-spin .8s linear infinite}",
      "@keyframes wbb-spin{to{transform:rotate(360deg)}}",
      ".wbb-modal-mask{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:16px;background:color-mix(in oklab,var(--wb-muted) 48%,transparent);backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px)}",
      ".wbb-modal{display:flex;flex-direction:column;gap:14px;box-sizing:border-box;width:min(100%,480px);max-height:min(90dvh,720px);overflow:auto;padding:18px;border:1px solid var(--wb-border,var(--wb-line));border-radius:14px;background:var(--wb-card);color:var(--wb-text,inherit);box-shadow:0 18px 48px color-mix(in oklab,var(--wb-muted) 28%,transparent)}",
      ".wbb-modal-sm{width:min(100%,400px)}",
      ".wbb-form{display:flex;flex-direction:column;gap:14px;min-width:0}",
      ".wbb-editor-head{display:flex;align-items:center;justify-content:space-between;gap:10px}",
      ".wbb-editor-title{margin:0;font-size:16px;font-weight:650;line-height:1.35}",
      ".wbb-preview{display:flex;align-items:center;gap:10px;min-width:0;padding:10px;border:1px dashed var(--wb-border,var(--wb-line));border-radius:10px;background:color-mix(in oklab,var(--wb-surface) 80%,transparent)}",
      ".wbb-preview-text{display:flex;flex-direction:column;gap:2px;flex:1 1 auto;min-width:0}",
      ".wbb-preview-name{overflow:hidden;font-size:13px;font-weight:600;text-overflow:ellipsis;white-space:nowrap}",
      ".wbb-preview-url{overflow:hidden;color:var(--wb-muted);font-size:11px;text-overflow:ellipsis;white-space:nowrap}",
      ".wbb-field{display:flex;flex-direction:column;gap:5px;min-width:0}",
      ".wbb-field-label{color:var(--wb-text,inherit);font-size:12px;font-weight:600}",
      ".wbb-field-hint{color:var(--wb-muted);font-size:11px;line-height:1.45}",
      ".wbb-form-error{padding:9px 11px;border-radius:8px;background:color-mix(in oklab,var(--wb-danger) 10%,transparent);color:var(--wb-danger);font-size:12px;line-height:1.45;overflow-wrap:anywhere}",
      ".wbb-form-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-top:2px}",
      ".wbb-confirm-desc{margin:0;font-size:13px;line-height:1.55;overflow-wrap:anywhere}",
      ".wbb-confirm-url{max-height:96px;overflow:auto;padding:8px 10px;border:1px solid var(--wb-border,var(--wb-line));border-radius:8px;background:var(--wb-surface);color:var(--wb-muted);font-size:12px;overflow-wrap:anywhere}",
      ".wbb-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}",
      ":where([data-wb-lt760]) .wbb-root{padding:12px;gap:10px}",
      ":where([data-wb-lt760]) .wbb-head{align-items:stretch}",
      ":where([data-wb-lt760]) .wbb-toolbar{width:100%;justify-content:flex-start}",
      ":where([data-wb-lt760]) .wbb-search{flex:1 1 200px}",
      ":where([data-wb-lt520]) .wbb-grid{grid-template-columns:1fr}",
      ":where([data-wb-lt520]) .wbb-toolbar{gap:6px}",
      ":where([data-wb-lt520]) .wbb-search{flex:1 1 100%}",
      ":where([data-wb-lt520]) .wbb-modal-mask{align-items:flex-end;padding:0}",
      ":where([data-wb-lt520]) .wbb-modal,:where([data-wb-lt520]) .wbb-modal-sm{width:100%;max-width:none;max-height:92dvh;padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px));border-radius:16px 16px 0 0}",
    ].join("\n");

    function injectStyles() {
      if (typeof document === "undefined" || !document.head) return;
      if (document.getElementById(STYLE_ID)) return;
      var style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = STYLES;
      document.head.appendChild(style);
    }

    function fill(template, key, value) {
      return String(template === undefined || template === null ? "" : template)
        .split("{" + key + "}")
        .join(String(value === undefined || value === null ? "" : value));
    }

    function resolveLocale(lang) {
      return String(lang || "").toLowerCase().indexOf("en") === 0 ? "en" : "zh";
    }

    function errorText(error, copy) {
      var fallback = (copy && copy.genericError) || "操作失败，请稍后重试";
      if (!error) return fallback;
      if (typeof error === "string") return error || fallback;
      if (error.message) return String(error.message);
      return String(error) || fallback;
    }

    function normalizeUrlInput(raw) {
      var text = String(raw === undefined || raw === null ? "" : raw).trim();
      if (!text) return { ok: false, error: "urlRequired" };
      if (text.indexOf("//") === 0) {
        text = "https:" + text;
      } else {
        var matched = SCHEME_RE.exec(text);
        if (matched) {
          var scheme = matched[1].toLowerCase();
          var rest = matched[2];
          if (scheme !== "http" && scheme !== "https") {
            if (NON_HTTP_SCHEMES[scheme] || rest.indexOf("//") === 0 || !HOST_PORT_RE.test(rest)) {
              return { ok: false, error: "urlUnsupported", scheme: scheme };
            }
            text = "https://" + text;
          }
        } else {
          text = "https://" + text;
        }
      }
      var parsed;
      try {
        parsed = new URL(text);
      } catch (error) {
        return { ok: false, error: "urlInvalid" };
      }
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return { ok: false, error: "urlUnsupported", scheme: parsed.protocol.replace(":", "") };
      }
      if (!parsed.hostname) return { ok: false, error: "urlInvalid" };
      if (parsed.href.length > 2048) return { ok: false, error: "urlTooLong" };
      return { ok: true, url: parsed.href };
    }

    function normalizeIconInput(raw) {
      var text = String(raw === undefined || raw === null ? "" : raw).trim();
      if (text.length > 2048) return { ok: false, error: "iconTooLong" };
      if (/^https?:\/\//i.test(text)) {
        var parsed;
        try {
          parsed = new URL(text);
        } catch (error) {
          return { ok: false, error: "iconInvalid" };
        }
        if ((parsed.protocol !== "http:" && parsed.protocol !== "https:") || !parsed.hostname) {
          return { ok: false, error: "iconInvalid" };
        }
      }
      return { ok: true, icon: text };
    }

    function validateDraft(draft, copy) {
      var name = String(draft.name === undefined || draft.name === null ? "" : draft.name).trim();
      if (!name) return { ok: false, field: "name", message: copy.nameRequired };
      if (name.length > 200) return { ok: false, field: "name", message: copy.nameTooLong };
      var urlResult = normalizeUrlInput(draft.url);
      if (!urlResult.ok) {
        var urlMessage = copy.urlInvalid;
        if (urlResult.error === "urlRequired") urlMessage = copy.urlRequired;
        else if (urlResult.error === "urlTooLong") urlMessage = copy.urlTooLong;
        else if (urlResult.error === "urlUnsupported") {
          urlMessage = fill(copy.urlUnsupported, "scheme", urlResult.scheme || "");
        }
        return { ok: false, field: "url", message: urlMessage };
      }
      var iconResult = normalizeIconInput(draft.icon);
      if (!iconResult.ok) {
        return {
          ok: false,
          field: "icon",
          message: iconResult.error === "iconTooLong" ? copy.iconTooLong : copy.iconInvalid,
        };
      }
      return {
        ok: true,
        values: { name: name, url: urlResult.url, icon: iconResult.icon },
      };
    }

    function callApi(api, name, args) {
      if (!api || typeof api.call !== "function") {
        return Promise.reject(new Error("工作台 API 不可用"));
      }
      return Promise.resolve()
        .then(function () {
          return api.call(name, args || {});
        })
        .then(function (reply) {
          if (reply && reply.ok === false) {
            var message = reply.error || reply.message || "操作失败";
            throw new Error(typeof message === "string" ? message : String(message));
          }
          if (reply && Object.prototype.hasOwnProperty.call(reply, "result")) {
            return reply.result;
          }
          return reply;
        });
    }

    function hostOf(url) {
      try {
        return new URL(url).host;
      } catch (error) {
        return "";
      }
    }

    function formatTime(value, lang) {
      var ms = Number(value);
      if (!isFinite(ms) || ms <= 0) return "";
      var date = new Date(ms);
      if (isNaN(date.getTime())) return "";
      try {
        return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        }).format(date);
      } catch (error) {
        return date.toLocaleString();
      }
    }

    function svgProps(props, fallbackSize) {
      var size = props && props.size ? props.size : fallbackSize || 16;
      var strokeWidth = props && props.strokeWidth ? props.strokeWidth : 2;
      return {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden":
          props && props["aria-hidden"] !== undefined ? props["aria-hidden"] : "true",
        focusable: "false",
        className: props && props.className ? props.className : undefined,
      };
    }

    function BookmarkGlyph(props) {
      return h(
        "svg",
        svgProps(props, 16),
        h("path", { d: "M6.5 4h11A1.5 1.5 0 0 1 19 5.5V20l-7-4-7 4V5.5A1.5 1.5 0 0 1 6.5 4Z" }),
      );
    }

    function PlusGlyph(props) {
      return h(
        "svg",
        svgProps(props, 16),
        h("path", { d: "M12 5v14M5 12h14" }),
      );
    }

    function RefreshGlyph(props) {
      return h(
        "svg",
        svgProps(props, 16),
        h("path", {
          d: "M20 11a8 8 0 0 0-14.3-4.3L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.3L20 16M20 20v-4h-4",
        }),
      );
    }

    function SearchGlyph(props) {
      return h(
        "svg",
        svgProps(props, 16),
        h("circle", { cx: "11", cy: "11", r: "7" }),
        h("path", { d: "m20 20-3.5-3.5" }),
      );
    }

    function EditGlyph(props) {
      return h(
        "svg",
        svgProps(props, 14),
        h("path", { d: "M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3Z" }),
        h("path", { d: "m13.5 6.5 3 3" }),
      );
    }

    function TrashGlyph(props) {
      return h(
        "svg",
        svgProps(props, 14),
        h("path", { d: "M4 7h16" }),
        h("path", { d: "M10 11v6M14 11v6" }),
        h("path", { d: "M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12" }),
        h("path", { d: "M9 7V4h6v3" }),
      );
    }

    function ExternalGlyph(props) {
      return h(
        "svg",
        svgProps(props, 14),
        h("path", { d: "M14 4h6v6" }),
        h("path", { d: "M20 4l-9 9" }),
        h("path", { d: "M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" }),
      );
    }

    function CloseGlyph(props) {
      return h("svg", svgProps(props, 16), h("path", { d: "M6 6l12 12M18 6 6 18" }));
    }

    function GlobeGlyph(props) {
      return h(
        "svg",
        svgProps(props, 20),
        h("circle", { cx: "12", cy: "12", r: "9" }),
        h("path", { d: "M3 12h18" }),
        h("path", { d: "M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" }),
      );
    }

    function BookmarkIcon(props) {
      var raw =
        props && props.icon !== undefined && props.icon !== null ? String(props.icon).trim() : "";
      var failedState = React.useState(false);
      var failed = failedState[0];
      var setFailed = failedState[1];
      React.useEffect(
        function () {
          setFailed(false);
        },
        [raw],
      );
      var size = props && props.size ? props.size : 22;
      if (raw && !failed && /^https?:\/\//i.test(raw)) {
        return h(
          "span",
          { className: "wbb-icon wbb-icon-image" },
          h("img", {
            src: raw,
            alt: "",
            loading: "lazy",
            referrerPolicy: "no-referrer",
            onError: function () {
              setFailed(true);
            },
          }),
        );
      }
      if (raw && !failed) {
        return h(
          "span",
          { className: "wbb-icon wbb-icon-text", "aria-hidden": "true", title: raw },
          raw,
        );
      }
      var FallbackGlyph = raw && failed ? GlobeGlyph : BookmarkGlyph;
      return h(
        "span",
        { className: "wbb-icon wbb-icon-default", "aria-hidden": "true" },
        h(FallbackGlyph, { size: size }),
      );
    }

    function BookmarkCard(props) {
      var bookmark = props.bookmark;
      var copy = props.copy;
      var hostName = hostOf(bookmark.url);
      var updated = formatTime(bookmark.updatedAt, props.lang);
      return h(
        "article",
        { className: "wbb-card" },
        h(
          "div",
          { className: "wbb-card-top" },
          h(BookmarkIcon, { icon: bookmark.icon }),
          h(
            "div",
            { className: "wbb-card-heading" },
            h(
              "a",
              {
                className: "wbb-card-name",
                href: bookmark.url,
                target: "_blank",
                rel: "noopener noreferrer",
                title: bookmark.name,
              },
              bookmark.name,
            ),
            hostName
              ? h("span", { className: "wbb-card-host", title: bookmark.url }, hostName)
              : null,
          ),
        ),
        h("div", { className: "wbb-card-url", title: bookmark.url }, bookmark.url),
        updated
          ? h("div", { className: "wbb-card-meta" }, fill(copy.updatedAt, "time", updated))
          : null,
        h(
          "div",
          { className: "wbb-card-actions" },
          h(
            "a",
            {
              className: "wbb-btn wbb-btn-primary wbb-btn-sm",
              href: bookmark.url,
              target: "_blank",
              rel: "noopener noreferrer",
            },
            h(ExternalGlyph, { size: 14 }),
            h("span", null, copy.open),
          ),
          h(
            "button",
            {
              type: "button",
              className: "wbb-btn wbb-btn-sm",
              onClick: function () {
                props.onEdit(bookmark);
              },
              "aria-label": copy.edit + " " + bookmark.name,
            },
            h(EditGlyph, { size: 14 }),
            h("span", null, copy.edit),
          ),
          h(
            "button",
            {
              type: "button",
              className: "wbb-btn wbb-btn-danger wbb-btn-sm",
              onClick: function () {
                props.onDelete(bookmark);
              },
              "aria-label": copy.delete + " " + bookmark.name,
            },
            h(TrashGlyph, { size: 14 }),
            h("span", null, copy.delete),
          ),
        ),
      );
    }

    function BookmarkEditor(props) {
      var copy = props.copy;
      var editing = !!props.bookmark;
      var initial = props.bookmark || {};
      var draftState = React.useState({
        name: initial.name || "",
        url: initial.url || "",
        icon: initial.icon || "",
      });
      var draft = draftState[0];
      var setDraft = draftState[1];
      var busyState = React.useState(false);
      var busy = busyState[0];
      var setBusy = busyState[1];
      var errorState = React.useState({ field: "", message: "" });
      var error = errorState[0];
      var setError = errorState[1];
      var nameRef = React.useRef(null);
      var mountedRef = React.useRef(true);
      var title = editing ? copy.editorEditTitle : copy.editorCreateTitle;

      React.useEffect(function () {
        mountedRef.current = true;
        if (nameRef.current && typeof nameRef.current.focus === "function") {
          try {
            nameRef.current.focus();
          } catch (error) {
            // 忽略无 DOM 环境下的聚焦失败。
          }
        }
        return function () {
          mountedRef.current = false;
        };
      }, []);

      React.useEffect(
        function () {
          function onKeyDown(event) {
            if (event.key === "Escape" && !busy) {
              if (typeof event.preventDefault === "function") event.preventDefault();
              props.onClose();
            }
          }
          if (typeof document !== "undefined") document.addEventListener("keydown", onKeyDown);
          return function () {
            if (typeof document !== "undefined") document.removeEventListener("keydown", onKeyDown);
          };
        },
        [busy, props.onClose],
      );

      function updateField(field) {
        return function (event) {
          var value = event && event.target ? event.target.value : "";
          setDraft(function (previous) {
            var next = {
              name: previous.name,
              url: previous.url,
              icon: previous.icon,
            };
            next[field] = value;
            return next;
          });
          if (error.message) setError({ field: "", message: "" });
        };
      }

      function handleSubmit(event) {
        if (event && typeof event.preventDefault === "function") event.preventDefault();
        if (busy) return;
        var checked = validateDraft(draft, copy);
        if (!checked.ok) {
          setError({ field: checked.field || "", message: checked.message });
          return;
        }
        setBusy(true);
        setError({ field: "", message: "" });
        Promise.resolve()
          .then(function () {
            return props.onSubmit(checked.values);
          })
          .then(function () {
            if (mountedRef.current) setBusy(false);
          })
          .catch(function (err) {
            if (!mountedRef.current) return;
            setBusy(false);
            setError({ field: "", message: errorText(err, copy) });
          });
      }

      function handleMaskDown(event) {
        if (event && event.target === event.currentTarget && !busy) props.onClose();
      }

      function stopPropagation(event) {
        if (event && typeof event.stopPropagation === "function") event.stopPropagation();
      }

      var previewName = String(draft.name || "").trim() || copy.previewName;
      var previewCheck = normalizeUrlInput(draft.url);
      var previewUrl = previewCheck.ok
        ? hostOf(previewCheck.url) || previewCheck.url
        : String(draft.url || "").trim() || copy.previewUrl;

      return h(
        "div",
        {
          className: "wbb-modal-mask",
          role: "presentation",
          onMouseDown: handleMaskDown,
        },
        h(
          "section",
          {
            className: "wbb-modal",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": title,
            onMouseDown: stopPropagation,
          },
          h(
            "form",
            { className: "wbb-form", onSubmit: handleSubmit, noValidate: true },
            h(
              "div",
              { className: "wbb-editor-head" },
              h("h3", { className: "wbb-editor-title" }, title),
              h(
                "button",
                {
                  type: "button",
                  className: "wbb-icon-btn",
                  onClick: props.onClose,
                  disabled: busy,
                  "aria-label": copy.close,
                  title: copy.close,
                },
                h(CloseGlyph, { size: 16 }),
              ),
            ),
            h(
              "div",
              { className: "wbb-preview", "aria-label": copy.preview },
              h(BookmarkIcon, { icon: draft.icon, size: 24 }),
              h(
                "div",
                { className: "wbb-preview-text" },
                h("div", { className: "wbb-preview-name" }, previewName),
                h("div", { className: "wbb-preview-url" }, previewUrl),
              ),
            ),
            h(
              "label",
              { className: "wbb-field" },
              h("span", { className: "wbb-field-label" }, copy.nameLabel),
              h("input", {
                ref: nameRef,
                type: "text",
                className: "wbb-input",
                value: draft.name,
                maxLength: 200,
                placeholder: copy.namePlaceholder,
                onChange: updateField("name"),
                disabled: busy,
                "aria-invalid": error.field === "name" ? "true" : undefined,
              }),
            ),
            h(
              "label",
              { className: "wbb-field" },
              h("span", { className: "wbb-field-label" }, copy.urlLabel),
              h("input", {
                type: "text",
                className: "wbb-input",
                value: draft.url,
                placeholder: copy.urlPlaceholder,
                inputMode: "url",
                autoCapitalize: "off",
                autoCorrect: "off",
                spellCheck: "false",
                onChange: updateField("url"),
                disabled: busy,
                "aria-invalid": error.field === "url" ? "true" : undefined,
              }),
            ),
            h(
              "label",
              { className: "wbb-field" },
              h("span", { className: "wbb-field-label" }, copy.iconLabel),
              h("input", {
                type: "text",
                className: "wbb-input",
                value: draft.icon,
                placeholder: copy.iconPlaceholder,
                onChange: updateField("icon"),
                disabled: busy,
                "aria-invalid": error.field === "icon" ? "true" : undefined,
              }),
              h("span", { className: "wbb-field-hint" }, copy.iconHint),
            ),
            error.message
              ? h("div", { className: "wbb-form-error", role: "alert" }, error.message)
              : null,
            h(
              "div",
              { className: "wbb-form-actions" },
              h(
                "button",
                {
                  type: "button",
                  className: "wbb-btn",
                  onClick: props.onClose,
                  disabled: busy,
                },
                copy.cancel,
              ),
              h(
                "button",
                {
                  type: "submit",
                  className: "wbb-btn wbb-btn-primary",
                  disabled: busy,
                },
                busy ? copy.saving : editing ? copy.save : copy.createSubmit,
              ),
            ),
          ),
        ),
      );
    }

    function DeleteConfirm(props) {
      var copy = props.copy;
      var busyState = React.useState(false);
      var busy = busyState[0];
      var setBusy = busyState[1];
      var errorState = React.useState("");
      var error = errorState[0];
      var setError = errorState[1];
      var cancelRef = React.useRef(null);
      var mountedRef = React.useRef(true);

      React.useEffect(function () {
        mountedRef.current = true;
        if (cancelRef.current && typeof cancelRef.current.focus === "function") {
          try {
            cancelRef.current.focus();
          } catch (error) {
            // 忽略无 DOM 环境下的聚焦失败。
          }
        }
        return function () {
          mountedRef.current = false;
        };
      }, []);

      React.useEffect(
        function () {
          function onKeyDown(event) {
            if (event.key === "Escape" && !busy) {
              if (typeof event.preventDefault === "function") event.preventDefault();
              props.onClose();
            }
          }
          if (typeof document !== "undefined") document.addEventListener("keydown", onKeyDown);
          return function () {
            if (typeof document !== "undefined") document.removeEventListener("keydown", onKeyDown);
          };
        },
        [busy, props.onClose],
      );

      function handleConfirm() {
        if (busy) return;
        setBusy(true);
        setError("");
        Promise.resolve()
          .then(function () {
            return props.onConfirm(props.bookmark);
          })
          .then(function () {
            if (mountedRef.current) setBusy(false);
          })
          .catch(function (err) {
            if (!mountedRef.current) return;
            setBusy(false);
            setError(errorText(err, copy));
          });
      }

      function handleMaskDown(event) {
        if (event && event.target === event.currentTarget && !busy) props.onClose();
      }

      function stopPropagation(event) {
        if (event && typeof event.stopPropagation === "function") event.stopPropagation();
      }

      return h(
        "div",
        {
          className: "wbb-modal-mask",
          role: "presentation",
          onMouseDown: handleMaskDown,
        },
        h(
          "section",
          {
            className: "wbb-modal wbb-modal-sm",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": copy.deleteTitle,
            onMouseDown: stopPropagation,
          },
          h(
            "div",
            { className: "wbb-editor-head" },
            h("h3", { className: "wbb-editor-title" }, copy.deleteTitle),
            h(
              "button",
              {
                type: "button",
                className: "wbb-icon-btn",
                onClick: props.onClose,
                disabled: busy,
                "aria-label": copy.close,
                title: copy.close,
              },
              h(CloseGlyph, { size: 16 }),
            ),
          ),
          h(
            "p",
            { className: "wbb-confirm-desc" },
            fill(copy.deleteDesc, "name", props.bookmark.name),
          ),
          h("div", { className: "wbb-confirm-url" }, props.bookmark.url),
          error
            ? h("div", { className: "wbb-form-error", role: "alert" }, error)
            : null,
          h(
            "div",
            { className: "wbb-form-actions" },
            h(
              "button",
              {
                ref: cancelRef,
                type: "button",
                className: "wbb-btn",
                onClick: props.onClose,
                disabled: busy,
              },
              copy.cancel,
            ),
            h(
              "button",
              {
                type: "button",
                className: "wbb-btn wbb-btn-danger",
                onClick: handleConfirm,
                disabled: busy,
              },
              busy ? copy.deleting : copy.delete,
            ),
          ),
        ),
      );
    }

    function renderLoading(copy) {
      return h(
        "div",
        { className: "wbb-state", role: "status", "aria-live": "polite" },
        h("div", { className: "wbb-spinner", "aria-hidden": "true" }),
        h("div", { className: "wbb-state-title" }, copy.loading),
      );
    }

    function renderError(message, copy, onRetry) {
      return h(
        "div",
        { className: "wbb-state wbb-state-error", role: "alert" },
        h("div", { className: "wbb-state-title" }, copy.loadErrorTitle),
        h("div", { className: "wbb-state-desc" }, message),
        h(
          "button",
          { type: "button", className: "wbb-btn wbb-btn-primary", onClick: onRetry },
          copy.retry,
        ),
      );
    }

    function renderEmpty(hasQuery, copy, onClear, onCreate) {
      return h(
        "div",
        { className: "wbb-state" },
        h(
          "div",
          { className: "wbb-state-title" },
          hasQuery ? copy.noResultsTitle : copy.emptyTitle,
        ),
        h(
          "div",
          { className: "wbb-state-desc" },
          hasQuery ? copy.noResultsDesc : copy.emptyDesc,
        ),
        h(
          "div",
          { className: "wbb-empty-actions" },
          hasQuery
            ? h(
                "button",
                { type: "button", className: "wbb-btn", onClick: onClear },
                copy.clearSearch,
              )
            : null,
          h(
            "button",
            { type: "button", className: "wbb-btn wbb-btn-primary", onClick: onCreate },
            h(PlusGlyph, { size: 14 }),
            h("span", null, copy.create),
          ),
        ),
      );
    }

    function BookmarksView(props) {
      var api = props && props.api;
      var lang = resolveLocale(props && props.lang);
      var copy = COPY[lang];

      var itemsState = React.useState([]);
      var items = itemsState[0];
      var setItems = itemsState[1];
      var totalState = React.useState(0);
      var total = totalState[0];
      var setTotal = totalState[1];
      var queryState = React.useState("");
      var query = queryState[0];
      var setQuery = queryState[1];
      var searchTextState = React.useState("");
      var searchText = searchTextState[0];
      var setSearchText = searchTextState[1];
      var loadingState = React.useState(true);
      var loading = loadingState[0];
      var setLoading = loadingState[1];
      var refreshingState = React.useState(false);
      var refreshing = refreshingState[0];
      var setRefreshing = refreshingState[1];
      var loadedState = React.useState(false);
      var loaded = loadedState[0];
      var setLoaded = loadedState[1];
      var errorState = React.useState("");
      var error = errorState[0];
      var setError = errorState[1];
      var editorState = React.useState(null);
      var editor = editorState[0];
      var setEditor = editorState[1];
      var pendingDeleteState = React.useState(null);
      var pendingDelete = pendingDeleteState[0];
      var setPendingDelete = pendingDeleteState[1];

      var apiRef = React.useRef(api);
      apiRef.current = api;
      var copyRef = React.useRef(copy);
      copyRef.current = copy;
      var mountedRef = React.useRef(true);
      var loadedRef = React.useRef(false);
      var seqRef = React.useRef(0);
      var searchRef = React.useRef("");
      searchRef.current = searchText;
      var refreshTimerRef = React.useRef(null);
      var active = !props || props.active !== false;

      React.useEffect(function () {
        mountedRef.current = true;
        return function () {
          mountedRef.current = false;
          seqRef.current += 1;
          if (refreshTimerRef.current) {
            clearTimeout(refreshTimerRef.current);
            refreshTimerRef.current = null;
          }
        };
      }, []);

      React.useEffect(function () {
        injectStyles();
      }, []);

      React.useEffect(
        function () {
          var nextQuery = query.trim();
          if (nextQuery === searchText) return undefined;
          var timer = setTimeout(function () {
            setSearchText(nextQuery);
          }, 200);
          return function () {
            clearTimeout(timer);
          };
        },
        [query, searchText],
      );

      var load = React.useCallback(function (nextQuery, options) {
        var currentApi = apiRef.current;
        var seq = ++seqRef.current;
        var silent = !!(options && options.silent);
        if (loadedRef.current) {
          if (!silent) setRefreshing(true);
        } else {
          setLoading(true);
        }
        setError("");
        return callApi(currentApi, "bookmarks.list", {
          q: nextQuery || "",
          limit: PAGE_SIZE,
          offset: 0,
        })
          .then(function (result) {
            if (!mountedRef.current || seq !== seqRef.current) return;
            var nextItems = result && Array.isArray(result.items) ? result.items : [];
            var nextTotal =
              result && typeof result.total === "number" ? result.total : nextItems.length;
            loadedRef.current = true;
            setItems(nextItems);
            setTotal(nextTotal);
            setLoaded(true);
            setLoading(false);
            setRefreshing(false);
            setError("");
          })
          .catch(function (err) {
            if (!mountedRef.current || seq !== seqRef.current) return;
            setLoading(false);
            setRefreshing(false);
            setError(errorText(err, copyRef.current));
          });
      }, []);

      React.useEffect(
        function () {
          load(searchText, { silent: false });
        },
        [searchText, load],
      );

      React.useEffect(
        function () {
          if (!active) return undefined;
          if (!api || typeof api.subscribe !== "function") return undefined;
          var off = api.subscribe(function (payload) {
            if (
              !payload ||
              payload.domainId !== ADDON_ID ||
              payload.event !== "bookmarks-changed"
            ) {
              return;
            }
            if (refreshTimerRef.current) clearTimeout(refreshTimerRef.current);
            refreshTimerRef.current = setTimeout(function () {
              refreshTimerRef.current = null;
              if (!mountedRef.current) return;
              load(searchRef.current, { silent: true });
            }, 250);
          });
          return function () {
            if (typeof off === "function") off();
            if (refreshTimerRef.current) {
              clearTimeout(refreshTimerRef.current);
              refreshTimerRef.current = null;
            }
          };
        },
        [api, active, load],
      );

      function openCreate() {
        setEditor({ mode: "create", bookmark: null });
      }

      function openEdit(bookmark) {
        setEditor({ mode: "edit", bookmark: bookmark });
      }

      function closeEditor() {
        setEditor(null);
      }

      function requestDelete(bookmark) {
        setPendingDelete(bookmark);
      }

      function closeDelete() {
        setPendingDelete(null);
      }

      function clearSearch() {
        setQuery("");
        setSearchText("");
      }

      function saveEditor(values) {
        var editing =
          editor && editor.mode === "edit" && editor.bookmark ? editor.bookmark : null;
        var action = editing ? "bookmarks.update" : "bookmarks.create";
        var args = editing
          ? { id: editing.id, name: values.name, url: values.url, icon: values.icon }
          : { name: values.name, url: values.url, icon: values.icon };
        return callApi(apiRef.current, action, args).then(function (saved) {
          if (!mountedRef.current) return saved;
          setEditor(null);
          setItems(function (previous) {
            var rest = previous.filter(function (item) {
              return item.id !== saved.id;
            });
            if (!editing) return [saved].concat(rest).slice(0, PAGE_SIZE);
            return previous.map(function (item) {
              return item.id === saved.id ? saved : item;
            });
          });
          load(searchRef.current, { silent: true });
          return saved;
        });
      }

      function deleteBookmark(bookmark) {
        return callApi(apiRef.current, "bookmarks.delete", { id: bookmark.id }).then(function (
          result,
        ) {
          if (!mountedRef.current) return result;
          setPendingDelete(null);
          setItems(function (previous) {
            return previous.filter(function (item) {
              return item.id !== bookmark.id;
            });
          });
          setTotal(function (previous) {
            return Math.max(0, previous - 1);
          });
          setEditor(function (previous) {
            if (
              previous &&
              previous.mode === "edit" &&
              previous.bookmark &&
              previous.bookmark.id === bookmark.id
            ) {
              return null;
            }
            return previous;
          });
          load(searchRef.current, { silent: true });
          return result;
        });
      }

      var hasQuery = searchText.length > 0;
      var isInitialLoading = loading && !loaded;
      var showFullError = !loaded && !!error;
      var showAlert = loaded && !!error;
      var countLabel = "";
      if (loaded) {
        countLabel = hasQuery
          ? fill(copy.matched, "n", total)
          : fill(copy.total, "n", total);
      }

      return h(
        "div",
        {
          className: "wbb-root",
          "aria-busy": loading || refreshing ? "true" : undefined,
        },
        h(
          "header",
          { className: "wbb-head" },
          h(
            "div",
            { className: "wbb-heading" },
            h(
              "div",
              { className: "wbb-title-row" },
              h("h2", { className: "wbb-title" }, copy.title),
              countLabel ? h("span", { className: "wbb-count" }, countLabel) : null,
            ),
            h("p", { className: "wbb-sub" }, copy.subtitle),
          ),
          h(
            "div",
            { className: "wbb-toolbar" },
            h(
              "label",
              { className: "wbb-search" },
              h("span", { className: "wbb-sr-only" }, copy.searchLabel),
              h(SearchGlyph, { size: 16, className: "wbb-search-icon" }),
              h("input", {
                type: "search",
                className: "wbb-search-input",
                value: query,
                placeholder: copy.searchPlaceholder,
                "aria-label": copy.searchLabel,
                onChange: function (event) {
                  setQuery(event.target.value);
                },
                disabled: !api,
              }),
            ),
            h(
              "button",
              {
                type: "button",
                className: "wbb-btn",
                onClick: function () {
                  load(searchText, { silent: false });
                },
                disabled: loading || refreshing || !api,
              },
              h(RefreshGlyph, { size: 14 }),
              h("span", null, copy.refresh),
            ),
            h(
              "button",
              {
                type: "button",
                className: "wbb-btn wbb-btn-primary",
                onClick: openCreate,
              },
              h(PlusGlyph, { size: 14 }),
              h("span", null, copy.create),
            ),
          ),
        ),
        showAlert
          ? h(
              "div",
              { className: "wbb-alert", role: "alert" },
              h("span", { className: "wbb-alert-text" }, error),
              h(
                "button",
                {
                  type: "button",
                  className: "wbb-btn wbb-btn-sm",
                  onClick: function () {
                    load(searchText, { silent: false });
                  },
                },
                copy.retry,
              ),
            )
          : null,
        isInitialLoading
          ? renderLoading(copy)
          : showFullError
            ? renderError(error, copy, function () {
                load(searchText, { silent: false });
              })
            : items.length === 0
              ? renderEmpty(hasQuery, copy, clearSearch, openCreate)
              : h(
                  "div",
                  { className: "wbb-grid" },
                  items.map(function (item) {
                    return h(BookmarkCard, {
                      key: item.id,
                      bookmark: item,
                      copy: copy,
                      lang: lang,
                      onEdit: openEdit,
                      onDelete: requestDelete,
                    });
                  }),
                ),
        editor
          ? h(BookmarkEditor, {
              key:
                editor.mode === "edit" && editor.bookmark ? editor.bookmark.id : "new-bookmark",
              bookmark: editor.bookmark,
              copy: copy,
              lang: lang,
              onSubmit: saveEditor,
              onClose: closeEditor,
            })
          : null,
        pendingDelete
          ? h(DeleteConfirm, {
              key: pendingDelete.id,
              bookmark: pendingDelete,
              copy: copy,
              onConfirm: deleteBookmark,
              onClose: closeDelete,
            })
          : null,
      );
    }

    injectStyles();

    host.registerAddon({
      id: ADDON_ID,
      version: "0.1.0",
      icon: function BookmarksAddonIcon(props) {
        return h(BookmarkGlyph, props);
      },
      views: [
        {
          id: VIEW_ID,
          icon: function BookmarksTabIcon() {
            return h(BookmarkGlyph, { size: 14, strokeWidth: 2, "aria-hidden": true });
          },
          title: { zh: "书签", en: "Bookmarks" },
          component: BookmarksView,
        },
      ],
    });

    module.exports = { name: "dsh-workbench-bookmarks", inject: [], apply: function () {} };
    return module.exports;
  },
});
