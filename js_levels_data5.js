window.BUILTIN_JS_LEVELS_DATA.chapters.push(
  "第二十一章：数据保险库（Web Storage 与客户端状态）",
  "第二十二章：星际通信协议（Fetch API 与 HTTP 请求实战）",
  "第二十三章：模块化圣殿（ES Modules 架构与打包规范）",
  "第二十四章：建筑大师法则（JavaScript 经典设计模式）",
  "第二十五章：服务端引擎（Node.js 核心思想与全栈进阶）"
);

window.BUILTIN_JS_LEVELS_DATA.levels.push(
  // ================= 第二十一章：Web Storage 与客户端状态 =================
  {
    "title": "本地存储写入方法 setItem",
    "story": "在浏览器 localStorage 中保存勇者昵称，使用哪个标准 API 方法写入键值对？",
    "codeBefore": "const mockStorage = { setItem(k, v) { console.log(k + '=' + v); } };\nmockStorage.",
    "codeAfter": "('heroName', '亚瑟');",
    "answer": ["setItem"],
    "choices": ["setItem", "putItem", "save", "set"],
    "output": ">>> heroName=亚瑟",
    "hint": "localStorage 和 sessionStorage 均使用 .setItem(键, 值) 存入字符串数据。",
    "explanation": "注意：Web Storage 只能存储字符串，存入对象前必须先用 JSON.stringify() 序列化。"
  },
  {
    "title": "本地存储读取方法 getItem",
    "story": "使用 .getItem('token') 从存储中读取之前保存的身份令牌。",
    "codeBefore": "const store = new Map([['token', 'xyz999']]);\nconst getItem = k => store.get(k) ?? null;\nconsole.log(",
    "codeAfter": "('token'));",
    "answer": ["getItem"],
    "choices": ["getItem", "readItem", "fetch", "load"],
    "output": ">>> xyz999",
    "hint": "localStorage.getItem(键) 在键不存在时会返回 null（而不是 undefined）。",
    "explanation": "读取 JSON 对象时常配合 JSON.parse(localStorage.getItem('save') || '{}') 使用。"
  },
  {
    "title": "删除指定存储项 removeItem",
    "story": "玩家退出登录时，调用 .removeItem() 清除本地保存的登录凭证。",
    "codeBefore": "const cmds = ['setItem', 'getItem', '",
    "codeAfter": "', 'clear'];\nconsole.log(cmds[2]);",
    "answer": ["removeItem"],
    "choices": ["removeItem", "deleteItem", "delItem", "drop"],
    "output": ">>> removeItem",
    "hint": "删除单条记录用 .removeItem(键)，清空全部记录用 .clear()。",
    "explanation": "相比 clear() 误删其他业务数据，退出登录时精确调用 removeItem() 更安全。"
  },
  {
    "title": "localStorage 与 sessionStorage 生命周期",
    "story": "哪个存储对象的数据在关闭当前浏览器标签页后就会自动销毁？",
    "codeBefore": "const tempStorageName = '",
    "codeAfter": "';\nconsole.log('会话级存储:', tempStorageName);",
    "answer": ["sessionStorage"],
    "choices": ["sessionStorage", "localStorage", "indexedDB", "cacheStorage"],
    "output": ">>> 会话级存储: sessionStorage",
    "hint": "session（会话）存储仅在当前标签页生命周期内有效，刷新页面保留，关闭标签页即清除。",
    "explanation": "localStorage 则会永久保存在本地磁盘，除非用户手动清理或代码删除。"
  },
  {
    "title": "存储带过期时间的缓存封装",
    "story": "为 localStorage 封装过期时间检查：若当前时间戳大于 expireAt 则判定缓存失效。",
    "codeBefore": "const record = { val: '活动公告', expireAt: 1000 };\nconst now = 1500;\nconst isExpired = now ",
    "codeAfter": " record.expireAt;\nconsole.log(isExpired);",
    "answer": [">"],
    "choices": [">", "<", "===", "!=="],
    "output": ">>> true",
    "hint": "原生 localStorage 不支持设置 TTL 过期时间，工程中常通过包装 { val, expireAt } 时间戳实现。",
    "explanation": "读取时一旦发现 Date.now() > expireAt，就自动删除该键并返回 null。"
  },
  {
    "title": "Cookie 安全属性 HttpOnly",
    "story": "给敏感身份 Cookie 加上哪个安全标志，可禁止前端 JavaScript 通过 document.cookie 读取，防范 XSS 窃取？",
    "codeBefore": "const cookieFlag = '",
    "codeAfter": "';\nconsole.log('防 XSS 窃取标志:', cookieFlag);",
    "answer": ["HttpOnly"],
    "choices": ["HttpOnly", "Secure", "SameSite", "Path"],
    "output": ">>> 防 XSS 窃取标志: HttpOnly",
    "hint": "HttpOnly 标志让 Cookie 仅随 HTTP 请求自动发送给服务器，前端脚本无法碰触。",
    "explanation": "配合 Secure（仅 HTTPS 传输）和 SameSite=Strict（防 CSRF 攻击）构成 Cookie 安全三剑客。"
  },
  {
    "title": "跨标签页同步事件 storage",
    "story": "当同一网站在另一个浏览器标签页修改了 localStorage 时，当前页面会触发 window 上的哪一个事件？",
    "codeBefore": "const eventName = '",
    "codeAfter": "';\nconsole.log('跨标签页同步事件:', eventName);",
    "answer": ["storage"],
    "choices": ["storage", "change", "sync", "update"],
    "output": ">>> 跨标签页同步事件: storage",
    "hint": "监听 window.addEventListener('storage', e => ...) 可实现多标签页同时退出登录或切换深色模式。",
    "explanation": "注意：storage 事件只在“其他同源标签页”触发，修改数据的当前页面本身不会触发。"
  },
  {
    "title": "存储容量超限异常 QuotaExceededError",
    "story": "浏览器 localStorage 通常有 5MB 容量上限，写入超限时抛出的异常名称是什么？",
    "codeBefore": "const errName = '",
    "codeAfter": "';\nconsole.log('存储空间已满异常:', errName);",
    "answer": ["QuotaExceededError"],
    "choices": ["QuotaExceededError", "MemoryError", "RangeError", "SyntaxError"],
    "output": ">>> 存储空间已满异常: QuotaExceededError",
    "hint": "写入大量缓存数据时应使用 try-catch 捕获 QuotaExceededError 并清理旧缓存。",
    "explanation": "如果需要存储几百 MB 的离线结构化数据或文件，应使用 IndexedDB。"
  },
  {
    "title": "简单发布订阅状态管理器 Store",
    "story": "实现极简响应式状态中心：每次 setState 更新状态后遍历通知所有订阅监听器。",
    "codeBefore": "let state = 0;\nconst subs = [v => console.log('视图更新:', v)];\nfunction setState(next) {\n  state = next;\n  subs.",
    "codeAfter": "(fn => fn(state));\n}\nsetState(99);",
    "answer": ["forEach"],
    "choices": ["forEach", "filter", "some", "join"],
    "output": ">>> 视图更新: 99",
    "hint": "使用数组的 .forEach() 遍历执行所有订阅回调函数。",
    "explanation": "Redux、Zustand 等前端状态管理库的核心原理正是“单一状态树 + 订阅通知”。"
  },
  {
    "title": "版本号迁移升级本地存档",
    "story": "读取旧版存档时检查 version 字段，若低于当前版本则自动补全缺失的新字段。",
    "codeBefore": "const oldSave = { version: 1, hp: 100 };\nconst migrated = oldSave.version ",
    "codeAfter": " 2 ? { ...oldSave, version: 2, mp: 50 } : oldSave;\nconsole.log(migrated.mp);",
    "answer": ["<"],
    "choices": ["<", ">", "===", "!=="],
    "output": ">>> 50",
    "hint": "在持久化数据结构中加入 version 版本号，是防止线上版本升级后读取旧存档崩溃的工程好习惯。",
    "explanation": "一旦检测到旧版本，自动合并默认新字段并写回存储。"
  },

  // ================= 第二十二章：Fetch API 与 HTTP 请求实战 =================
  {
    "title": "Fetch 解析 JSON 响应体 res.json()",
    "story": "使用 fetch() 拿到 Response 对象后，必须调用并 await 哪个异步方法才能解析出 JSON 数据？",
    "codeBefore": "const mockRes = { ok: true, json: async () => ({ hero: '林克' }) };\n(async () => {\n  const data = await mockRes.",
    "codeAfter": "();\n  console.log(data.hero);\n})();",
    "answer": ["json"],
    "choices": ["json", "text", "body", "parse"],
    "output": ">>> 林克",
    "hint": "Fetch 需要两步 await：第一步 await fetch(url) 拿到响应头，第二步 await res.json() 读取并解析响应体。",
    "explanation": "如果接口返回的是纯文本或 HTML，则使用 await res.text()。"
  },
  {
    "title": "检查 HTTP 状态是否成功 res.ok",
    "story": "注意：fetch 遇到 404 或 500 状态码时不会自动 reject！必须手动检查 res.ok 是否为 true。",
    "codeBefore": "const res = { ok: false, status: 404 };\nif (",
    "codeAfter": "res.ok) {\n  console.log('请求失败状态码:', res.status);\n}",
    "answer": ["!"],
    "choices": ["!", "not ", "~", "^"],
    "output": ">>> 请求失败状态码: 404",
    "hint": "只有当 HTTP 状态码在 200~299 之间时，res.ok 才为 true。",
    "explanation": "fetch 只有在断网或 DNS 解析失败等网络层错误时才会直接抛出异常。"
  },
  {
    "title": "构造请求头对象 new Headers()",
    "story": "使用标准 Headers 类添加 JSON 内容类型与 Bearer 身份认证令牌。",
    "codeBefore": "const h = new ",
    "codeAfter": "();\nh.set('Content-Type', 'application/json');\nconsole.log(h.get('content-type'));",
    "answer": ["Headers"],
    "choices": ["Headers", "Header", "Map", "HttpHeaders"],
    "output": ">>> application/json",
    "hint": "Headers 对象自动处理请求头名称的大小写不敏感匹配。",
    "explanation": "无论存入时写 'Content-Type' 还是读取时写 'content-type' 都能准确命中。"
  },
  {
    "title": "POST 请求序列化请求体 body",
    "story": "发送 POST JSON 请求时，必须使用 JSON.stringify() 把对象转换为字符串赋给 body 字段。",
    "codeBefore": "const payload = { action: 'attack', dmg: 80 };\nconst opts = { method: 'POST', body: JSON.",
    "codeAfter": "(payload) };\nconsole.log(typeof opts.body);",
    "answer": ["stringify"],
    "choices": ["stringify", "parse", "encode", "toString"],
    "output": ">>> string",
    "hint": "fetch 不会像 axios 那样自动序列化对象，必须手动调用 JSON.stringify(data)。",
    "explanation": "同时记得在 headers 中加上 'Content-Type': 'application/json'。"
  },
  {
    "title": "请求超时与取消控制器 AbortController",
    "story": "使用 AbortController 主动中止正在进行中的慢请求，释放网络资源。",
    "codeBefore": "const ctrl = new ",
    "codeAfter": "();\nctrl.abort();\nconsole.log('是否已中止:', ctrl.signal.aborted);",
    "answer": ["AbortController"],
    "choices": ["AbortController", "CancelToken", "StopController", "Signal"],
    "output": ">>> 是否已中止: true",
    "hint": "将 ctrl.signal 传入 fetch(url, { signal: ctrl.signal })，调用 ctrl.abort() 即可中断请求。",
    "explanation": "现代浏览器还支持 AbortSignal.timeout(5000) 一行设置 5 秒自动超时中止。"
  },
  {
    "title": "表单与文件上传对象 FormData",
    "story": "使用 new FormData() 构造 multipart/form-data 表单数据用于上传头像文件。",
    "codeBefore": "const fd = new ",
    "codeAfter": "();\nfd.append('username', '亚瑟');\nconsole.log(fd.get('username'));",
    "answer": ["FormData"],
    "choices": ["FormData", "URLSearchParams", "Blob", "File"],
    "output": ">>> 亚瑟",
    "hint": "使用 fetch 发送 FormData 时，千万不要手动设置 Content-Type 头，浏览器会自动生成带 boundary 的请求头。",
    "explanation": "FormData 支持同时追加普通文本字段和 File / Blob 二进制文件。"
  },
  {
    "title": "RESTful 幂等更新方法 PUT",
    "story": "遵循 RESTful API 设计规范，全量替换更新某条玩家资料应使用哪种 HTTP 方法？",
    "codeBefore": "const method = '",
    "codeAfter": "';\nconsole.log('全量更新 HTTP 方法:', method);",
    "answer": ["PUT"],
    "choices": ["PUT", "GET", "HEAD", "OPTIONS"],
    "output": ">>> 全量更新 HTTP 方法: PUT",
    "hint": "GET 查询、POST 新增、PUT 全量更新、PATCH 局部修改、DELETE 删除。",
    "explanation": "PUT 和 DELETE 具有幂等性，重复发送多次与发送一次的效果相同。"
  },
  {
    "title": "HTTP 204 无内容响应状态码",
    "story": "删除资源成功且服务器无需返回响应体时，通常返回哪一个 HTTP 状态码？",
    "codeBefore": "const noContentStatus = ",
    "codeAfter": ";\nconsole.log('删除成功无内容状态码:', noContentStatus);",
    "answer": ["204"],
    "choices": ["204", "200", "404", "500"],
    "output": ">>> 删除成功无内容状态码: 204",
    "hint": "遇到 204 状态码时响应体为空，直接调用 res.json() 会报错，需先判断 res.status === 204。",
    "explanation": "封装通用 request() 客户端时处理 204 状态码是常见避坑点。"
  },
  {
    "title": "HTTP 429 请求过于频繁限流状态码",
    "story": "当客户端触发接口频率限制（Rate Limit）时，服务器返回哪一个标准状态码？",
    "codeBefore": "const rateLimitCode = ",
    "codeAfter": ";\nconsole.log('触发限流状态码:', rateLimitCode);",
    "answer": ["429"],
    "choices": ["429", "401", "403", "502"],
    "output": ">>> 触发限流状态码: 429",
    "hint": "401 未登录认证、403 无权限禁止访问、404 资源不存在、429 Too Many Requests。",
    "explanation": "遇到 429 时通常会读取响应头 Retry-After 并采用指数退避重试。"
  },
  {
    "title": "统一请求拦截器封装实战",
    "story": "编写通用 API 包装函数，自动为所有请求头注入 Authorization 令牌。",
    "codeBefore": "function buildReq(url, opts = {}) {\n  return {\n    url,\n    headers: { ",
    "codeAfter": "opts.headers, Authorization: 'Bearer token123' }\n  };\n}\nconsole.log(buildReq('/api').headers.Authorization);",
    "answer": ["..."],
    "choices": ["...", "*", "&", "new "],
    "output": ">>> Bearer token123",
    "hint": "使用展开运算符 ...opts.headers 保留调用者传入的自定义头，同时追加统一认证头。",
    "explanation": "这是基于原生 fetch 封装企业级请求客户端的核心技巧。"
  },

  // ================= 第二十三章：ES Modules 架构与打包规范 =================
  {
    "title": "命名导出关键字 export",
    "story": "在 ES 模块中导出多个工具函数时，使用哪一个关键字进行命名导出？",
    "codeBefore": "const syntax = '",
    "codeAfter": " const add = (a, b) => a + b;';\nconsole.log(syntax.startsWith('export'));",
    "answer": ["export"],
    "choices": ["export", "module", "public", "expose"],
    "output": ">>> true",
    "hint": "一个模块可以有任意多个命名导出（export），导入时需用花括号 import { add } from './math.js'。",
    "explanation": "命名导出有利于构建工具（Vite / Rollup）进行静态分析与 Tree-Shaking 摇树优化。"
  },
  {
    "title": "默认导出 export default",
    "story": "每个 ES 模块最多只能有一个默认导出，使用 export default 导出主类或主函数。",
    "codeBefore": "const syntax = 'export ",
    "codeAfter": " class Hero {}';\nconsole.log(syntax);",
    "answer": ["default"],
    "choices": ["default", "main", "primary", "root"],
    "output": ">>> export default class Hero {}",
    "hint": "默认导出在导入时无需花括号，且可以自由命名（如 import MyHero from './Hero.js'）。",
    "explanation": "一个模块可以同时包含一个默认导出和多个命名导出。"
  },
  {
    "title": "导入重命名关键字 as",
    "story": "当两个模块导出了同名函数时，使用 as 关键字在导入时起别名避免冲突。",
    "codeBefore": "const importLine = 'import { format ",
    "codeAfter": " formatDate } from \"./date.js\";';\nconsole.log(importLine.includes(' as '));",
    "answer": ["as"],
    "choices": ["as", "alias", "to", "like"],
    "output": ">>> true",
    "hint": "import { 原名 as 新别名 } from '模块路径'。",
    "explanation": "同样支持 import * as utils from './utils.js' 把整个模块导入为命名空间对象。"
  },
  {
    "title": "动态按需导入 import()",
    "story": "使用函数形式的 import('./heavy.js') 实现路由懒加载，它返回的是一个什么对象？",
    "codeBefore": "const returnType = '",
    "codeAfter": "';\nconsole.log('动态 import() 返回类型:', returnType);",
    "answer": ["Promise"],
    "choices": ["Promise", "Array", "String", "Boolean"],
    "output": ">>> 动态 import() 返回类型: Promise",
    "hint": "动态 import() 是异步表达式，可配合 await 实现点击按钮时才加载重型图表库。",
    "explanation": "现代打包工具会自动将动态 import() 的模块拆分为独立的异步分包（Code Splitting）。"
  },
  {
    "title": "HTML 启用原生 ES 模块 type=\"module\"",
    "story": "在浏览器 <script> 标签中设置哪个属性，即可直接在网页中使用 import/export 语法？",
    "codeBefore": "const scriptTag = '<script type=\"",
    "codeAfter": "\" src=\"./app.js\"></script>';\nconsole.log(scriptTag.includes('module'));",
    "answer": ["module"],
    "choices": ["module", "esm", "javascript", "async"],
    "output": ">>> true",
    "hint": "type=\"module\" 的脚本默认自动开启严格模式、拥有独立模块作用域，且默认延迟（defer）执行。",
    "explanation": "注意：原生 ES 模块必须通过 http:// 或 https:// 服务器访问，file:// 协议下会被浏览器 CORS 拦截。"
  },
  {
    "title": "无副作用死代码消除 Tree-Shaking",
    "story": "打包工具在构建生产代码时自动剔除未被任何地方引用的导出函数，这项优化技术叫什么？",
    "codeBefore": "const tech = '",
    "codeAfter": "';\nconsole.log('死代码消除技术:', tech);",
    "answer": ["Tree-Shaking"],
    "choices": ["Tree-Shaking", "Hot-Reload", "Polyfill", "Minification"],
    "output": ">>> 死代码消除技术: Tree-Shaking",
    "hint": "Tree-Shaking（摇树优化）依赖 ES Modules 的静态结构，把没用的“枯树叶”代码摇掉。",
    "explanation": "因此写工具库时优先使用具名导出而非把所有方法塞进一个大对象里默认导出。"
  },
  {
    "title": "顶级 await（Top-Level Await）",
    "story": "在 ES 模块顶层作用域中，无需包裹 async 函数即可直接使用哪个关键字等待配置加载？",
    "codeBefore": "const cfg = ",
    "codeAfter": " Promise.resolve({ env: 'prod' });\nconsole.log(cfg.env);",
    "answer": ["await"],
    "choices": ["await", "yield", "defer", "sync"],
    "output": ">>> prod",
    "hint": "ES2022 正式支持在 ES Module 顶层直接使用 await。",
    "explanation": "导入该模块的其他模块会自动等待其顶层 await 完成后再执行。"
  },
  {
    "title": "聚合转发导出 export ... from",
    "story": "在目录入口 index.js 中使用 export { Hero } from './Hero.js' 统一汇总导出子模块。",
    "codeBefore": "const barrel = 'export { Hero } ",
    "codeAfter": " \"./Hero.js\";';\nconsole.log(barrel.includes('from'));",
    "answer": ["from"],
    "choices": ["from", "in", "of", "at"],
    "output": ">>> true",
    "hint": "这种在 index.js 中集中转发导出的文件模式被称为 Barrel File（桶文件）。",
    "explanation": "可以让外部调用者只写一行 import { Hero, Weapon } from './models'。"
  },
  {
    "title": "package.json 开启全项目 ESM 支持",
    "story": "在 Node.js 项目的 package.json 中配置哪个字段，可让所有 .js 文件默认按 ES Modules 解析？",
    "codeBefore": "const pkg = { name: 'app', ",
    "codeAfter": ": 'module' };\nconsole.log(pkg.type);",
    "answer": ["type"],
    "choices": ["type", "module", "format", "mode"],
    "output": ">>> module",
    "hint": "设置 \"type\": \"module\" 后，.js 文件使用 ESM，旧版 CommonJS 文件可改名为 .cjs。",
    "explanation": "反之若未设置，ESM 文件则需使用 .mjs 扩展名。"
  },
  {
    "title": "获取当前模块元信息 import.meta",
    "story": "在 ES 模块中使用 import.meta.url 获取当前脚本文件的完整模块 URL 路径。",
    "codeBefore": "const metaProp = 'import.",
    "codeAfter": ".url';\nconsole.log(metaProp);",
    "answer": ["meta"],
    "choices": ["meta", "env", "self", "path"],
    "output": ">>> import.meta.url",
    "hint": "ES 模块中没有 CommonJS 的 __filename 和 __dirname，统一通过 import.meta 获取模块上下文。",
    "explanation": "在 Vite 等构建工具中，环境变量也挂载在 import.meta.env 上。"
  },

  // ================= 第二十四章：JavaScript 经典设计模式 =================
  {
    "title": "单例模式 Singleton 闭包实现",
    "story": "确保全局配置管理器无论调用多少次 getInstance()，永远只返回同一个唯一实例。",
    "codeBefore": "const Singleton = (() => {\n  let inst = null;\n  return {\n    getInstance() {\n      if (",
    "codeAfter": "inst) inst = { id: Math.random() };\n      return inst;\n    }\n  };\n})();\nconsole.log(Singleton.getInstance() === Singleton.getInstance());",
    "answer": ["!"],
    "choices": ["!", "not ", "~", "^"],
    "output": ">>> true",
    "hint": "首次调用时 !inst 为 true 才创建实例，后续调用直接复用已缓存的 inst。",
    "explanation": "单例模式常用于全局弹窗管理器、数据库连接池和全局状态中心。"
  },
  {
    "title": "简单工厂模式 Factory",
    "story": "根据传入的角色字符串动态创建对应的职业对象，隔离对象创建细节。",
    "codeBefore": "function createHero(type) {\n  const map = {\n    warrior: () => ({ role: '战士', hp: 200 }),\n    mage: () => ({ role: '法师', hp: 100 })\n  };\n  return map[",
    "codeAfter": "]();\n}\nconsole.log(createHero('mage').role);",
    "answer": ["type"],
    "choices": ["type", "role", "map", "'warrior'"],
    "output": ">>> 法师",
    "hint": "利用对象字典映射替代冗长的 switch-case，是 JS 编写工厂模式的惯用法。",
    "explanation": "新增职业时只需在 map 中添加一条映射，符合开闭原则。"
  },
  {
    "title": "观察者模式（发布-订阅 EventEmitter）",
    "story": "实现事件总线：on() 注册监听器，emit() 触发事件并把数据广播给所有监听者。",
    "codeBefore": "const bus = {\n  events: {},\n  on(ev, fn) { (this.events[ev] ??= []).push(fn); },\n  emit(ev, data) { (this.events[ev] || []).forEach(fn => ",
    "codeAfter": "(data)); }\n};\nbus.on('win', msg => console.log('收到通知:', msg));\nbus.emit('win', '击败魔王');",
    "answer": ["fn"],
    "choices": ["fn", "ev", "bus", "emit"],
    "output": ">>> 收到通知: 击败魔王",
    "hint": "遍历该事件名下的回调函数数组并逐个传入 data 调用。",
    "explanation": "发布-订阅模式实现了组件与模块之间的彻底解耦。"
  },
  {
    "title": "策略模式 Strategy 动态定价",
    "story": "把不同会员等级的折扣计算函数封装成策略表，运行时动态切换计算策略。",
    "codeBefore": "const strategies = {\n  normal: p => p,\n  vip: p => p * 0.8,\n  svip: p => p * 0.5\n};\nconst calcPrice = (level, price) => strategies[",
    "codeAfter": "](price);\nconsole.log(calcPrice('svip', 200));",
    "answer": ["level"],
    "choices": ["level", "price", "strategies", "'vip'"],
    "output": ">>> 100",
    "hint": "JS 中函数是一等公民，策略模式在 JS 中直接表现为“函数映射表”。",
    "explanation": "消除了大量嵌套的条件分支，每种折扣算法都可以独立测试与维护。"
  },
  {
    "title": "装饰器模式 Decorator 高阶函数包装",
    "story": "编写高阶函数 withDoubleDmg 包装普通攻击函数，在不修改原函数的前提下使其伤害翻倍。",
    "codeBefore": "const basicHit = () => 30;\nconst withDoubleDmg = fn => () => ",
    "codeAfter": "() * 2;\nconst superHit = withDoubleDmg(basicHit);\nconsole.log(superHit());",
    "answer": ["fn"],
    "choices": ["fn", "basicHit", "superHit", "this"],
    "output": ">>> 60",
    "hint": "装饰器函数接收原函数 fn，返回一个增强后的新包装函数。",
    "explanation": "日志记录、权限校验、耗时统计和缓存增强都是高阶函数装饰器的典型应用。"
  },
  {
    "title": "适配器模式 Adapter 兼容旧接口",
    "story": "用适配器对象把旧版接口 oldAttack() 包装成新版统一的 attack() 接口。",
    "codeBefore": "const oldSkill = { oldAttack: () => '旧版斩击' };\nconst adapter = {\n  attack() { return oldSkill.",
    "codeAfter": "(); }\n};\nconsole.log(adapter.attack());",
    "answer": ["oldAttack"],
    "choices": ["oldAttack", "attack", "run", "exec"],
    "output": ">>> 旧版斩击",
    "hint": "适配器对外暴露统一的标准方法名，内部转发调用被适配对象的旧方法。",
    "explanation": "在接入多家第三方支付 SDK 或地图接口时非常实用。"
  },
  {
    "title": "代理模式 Proxy 虚拟缓存代理",
    "story": "使用 Proxy 为耗时查询函数创建缓存代理，相同参数第二次调用直接命中缓存。",
    "codeBefore": "const cache = new Map();\nconst heavyCalc = new Proxy(x => x * 10, {\n  apply(target, thisArg, args) {\n    const key = args[0];\n    if (cache.",
    "codeAfter": "(key)) return cache.get(key);\n    const res = target(...args);\n    cache.set(key, res);\n    return res;\n  }\n});\nconsole.log(heavyCalc(5), heavyCalc(5));",
    "answer": ["has"],
    "choices": ["has", "get", "set", "delete"],
    "output": ">>> 50 50",
    "hint": "Proxy 的 apply 拦截器专门用于拦截函数的调用操作。",
    "explanation": "代理模式在不改变原函数代码的情况下透明地添加了缓存控制层。"
  },
  {
    "title": "建造者模式 Builder 链式配置",
    "story": "每个配置方法都 return this，实现流畅的链式调用构建复杂角色对象。",
    "codeBefore": "class HeroBuilder {\n  constructor() { this.hero = {}; }\n  setName(n) { this.hero.name = n; return ",
    "codeAfter": "; }\n  setLv(l) { this.hero.lv = l; return this; }\n  build() { return this.hero; }\n}\nconst h = new HeroBuilder().setName('凯').setLv(99).build();\nconsole.log(h.name, h.lv);",
    "answer": ["this"],
    "choices": ["this", "self", "hero", "new"],
    "output": ">>> 凯 99",
    "hint": "方法末尾返回 this（当前构建器实例），即可连续点出下一个配置方法。",
    "explanation": "jQuery、Day.js 和各类 SQL 查询构建器（QueryBuilder）均采用此模式。"
  },
  {
    "title": "迭代器模式生成器实现",
    "story": "使用生成器函数为自定义背包类实现迭代器，按顺序遍历所有装备。",
    "codeBefore": "class Bag {\n  constructor(items) { this.items = items; }\n  *[Symbol.iterator]() {\n    for (const it of this.items) ",
    "codeAfter": " it;\n  }\n}\nconsole.log([...new Bag(['剑', '盾'])]);",
    "answer": ["yield"],
    "choices": ["yield", "return", "push", "next"],
    "output": ">>> [\"剑\",\"盾\"]",
    "hint": "迭代器模式提供了一种统一顺序访问聚合对象内部元素的方法，而无需暴露其内部表示。",
    "explanation": "结合生成器语法让自定义集合天然融入 JS 的 for...of 和解构生态。"
  },
  {
    "title": "命令模式 Command 撤销操作",
    "story": "把每次操作封装为命令对象存入历史栈，撤销（undo）时弹出最近一条命令并回滚状态。",
    "codeBefore": "let hp = 100;\nconst history = [];\nfunction exec(cmd) { cmd.do(); history.push(cmd); }\nfunction undo() { history.",
    "codeAfter": "()?.undo(); }\nexec({ do: () => hp -= 30, undo: () => hp += 30 });\nundo();\nconsole.log(hp);",
    "answer": ["pop"],
    "choices": ["pop", "shift", "slice", "clear"],
    "output": ">>> 100",
    "hint": "利用栈的 .pop() 取出最后执行的命令对象并调用其 .undo() 反向方法。",
    "explanation": "富文本编辑器、画图软件和回合制战棋游戏的悔棋功能都基于命令模式。"
  },

  // ================= 第二十五章：Node.js 核心思想与全栈进阶 =================
  {
    "title": "URL 路径安全拼接 new URL",
    "story": "使用标准 new URL(相对路径, 基准地址) 安全拼接模块或资源路径，自动处理斜杠细节。",
    "codeBefore": "const full = new ",
    "codeAfter": "('./config.json', 'https://app.local');\nconsole.log(full.pathname);",
    "answer": ["URL"],
    "choices": ["URL", "Path", "URI", "Join"],
    "output": ">>> /src/config.json",
    "hint": "在现代 Node.js ES 模块中，常写 new URL('./data.json', import.meta.url) 定位同目录文件。",
    "explanation": "跨 Windows 和 Linux 平台均能生成标准路径格式。"
  },
  {
    "title": "环境变量配置读取与默认值",
    "story": "遵循十二要素应用规范，从环境变量对象读取 PORT 端口，未配置时回退到默认端口 3000。",
    "codeBefore": "const env = { NODE_ENV: 'production' };\nconst port = Number(env.PORT ",
    "codeAfter": " 3000);\nconsole.log(port);",
    "answer": ["??"],
    "choices": ["??", "&&", "===", "!=="],
    "output": ">>> 3000",
    "hint": "Node.js 中通过 process.env.PORT 读取系统环境变量。",
    "explanation": "将密钥与端口从代码中抽离到环境变量，便于 Docker 容器化部署。"
  },
  {
    "title": "事件驱动架构 EventEmitter 一次性监听 once",
    "story": "在 Node.js EventEmitter 中，注册只触发一次就会自动销毁的监听器使用哪个方法？",
    "codeBefore": "const method = '",
    "codeAfter": "';\nconsole.log('一次性事件监听方法:', method);",
    "answer": ["once"],
    "choices": ["once", "on", "one", "single"],
    "output": ">>> 一次性事件监听方法: once",
    "hint": "emitter.on() 每次触发都会执行，emitter.once() 触发一次后自动移除监听器。",
    "explanation": "非常适合监听服务启动完成（'ready'）或连接建立（'connect'）等一次性生命周期事件。"
  },
  {
    "title": "进程退出状态码 exitCode",
    "story": "在命令行工具（CLI）中，进程正常成功退出时返回的状态码数字是多少？",
    "codeBefore": "const successCode = ",
    "codeAfter": ";\nconsole.log('进程成功退出码:', successCode);",
    "answer": ["0"],
    "choices": ["0", "1", "200", "-1"],
    "output": ">>> 进程成功退出码: 0",
    "hint": "POSIX 操作系统规范中，退出码 0 表示执行成功，非 0（如 1）表示发生错误。",
    "explanation": "CI/CD 自动化流水线正是通过检测脚本退出码是否为 0 来判断测试是否通过。"
  },
  {
    "title": "背压流控概念 Backpressure",
    "story": "当上游读取文件速度远快于下游网络发送速度时，暂停上游读取以防止内存溢出的流控机制叫什么？",
    "codeBefore": "const concept = '",
    "codeAfter": "';\nconsole.log('流式传输核心机制:', concept);",
    "answer": ["Backpressure"],
    "choices": ["Backpressure", "Deadlock", "Overflow", "Polling"],
    "output": ">>> 流式传输核心机制: Backpressure",
    "hint": "Node.js Stream 的 .pipe() 或 stream.pipeline() 会自动处理背压（Backpressure）。",
    "explanation": "得益于流式背压机制，几十 MB 内存的 Node.js 进程也能轻松转发几十 GB 的大文件。"
  },
  {
    "title": "Web Streams 标准化可读流 ReadableStream",
    "story": "使用现代跨平台标准的 ReadableStream 逐块生成流式文本数据。",
    "codeBefore": "const stream = new ",
    "codeAfter": "({\n  start(controller) {\n    controller.enqueue('流块1');\n    controller.close();\n  }\n});\nconsole.log(typeof stream.getReader);",
    "answer": ["ReadableStream"],
    "choices": ["ReadableStream", "WriteStream", "EventStream", "DataStream"],
    "output": ">>> function",
    "hint": "Web Streams API 在浏览器、Cloudflare Workers、Deno 和 Node.js 18+ 中完全通用。",
    "explanation": "ChatGPT 等 AI 接口的流式打字机响应底层就是通过 fetch 的 res.body（ReadableStream）读取的。"
  },
  {
    "title": "服务端密码哈希加盐概念 Salt",
    "story": "存储用户密码前，为每个密码生成独立的随机字符串并混入哈希计算，这种随机数据叫什么？",
    "codeBefore": "const securityTerm = '",
    "codeAfter": "';\nconsole.log('防彩虹表破解随机值:', securityTerm);",
    "answer": ["Salt"],
    "choices": ["Salt", "Token", "Nonce", "Hash"],
    "output": ">>> 防彩虹表破解随机值: Salt",
    "hint": "加盐（Salt）可以确保即使两个用户设置了相同的密码，数据库里存储的哈希值也完全不同。",
    "explanation": "现代 Node.js 后端常用 crypto.scrypt() 或 Argon2 算法安全存储密码。"
  },
  {
    "title": "中间件洋葱模型执行顺序",
    "story": "在 Koa / Hono 等现代 Node.js 框架中，中间件在调用 await next() 前后分别执行，构成什么模型？",
    "codeBefore": "const model = '",
    "codeAfter": "模型';\nconsole.log('现代中间件架构:', model);",
    "answer": ["洋葱"],
    "choices": ["洋葱", "瀑布", "星型", "网状"],
    "output": ">>> 现代中间件架构: 洋葱模型",
    "hint": "请求从外层进入内层核心业务，响应再从内层逐层返回外层，形似剥洋葱。",
    "explanation": "洋葱模型让一个计时中间件只需在 await next() 前后记录时间即可精确统计整个接口耗时。"
  },
  {
    "title": "优雅停机信号 SIGTERM",
    "story": "Docker 或 Kubernetes 停止 Node.js 容器时，会先向进程发送哪个信号通知其清理数据库连接？",
    "codeBefore": "const stopSignal = '",
    "codeAfter": "';\nconsole.log('容器优雅停机信号:', stopSignal);",
    "answer": ["SIGTERM"],
    "choices": ["SIGTERM", "SIGKILL", "SIGINT", "SIGHUP"],
    "output": ">>> 容器优雅停机信号: SIGTERM",
    "hint": "监听 process.on('SIGTERM', ...) 可以在服务关闭前停止接收新请求并安全关闭数据库连接池。",
    "explanation": "SIGKILL（kill -9）则是操作系统强制立即杀进程，无法被代码捕获。"
  },
  {
    "title": "二百五十关全栈架构师试炼",
    "story": "🌟 恭喜抵达第 250 关全栈里程碑！综合运用 Map 缓存、展开运算符与异步 Promise.all 并发汇总，加冕为全栈 JS 架构大师！",
    "codeBefore": "async function masterTrial() {\n  const scores = await Promise.",
    "codeAfter": "([Promise.resolve(100), Promise.resolve(150)]);\n  console.log('250关全栈总分:', scores.reduce((a, b) => a + b, 0));\n}\nmasterTrial();",
    "answer": ["all"],
    "choices": ["all", "race", "any", "resolve"],
    "output": ">>> 250关全栈总分: 250",
    "hint": "使用 Promise.all 并发获取两部分分数并求和得到 250。",
    "explanation": "🌟 荣耀晋升！你已完整征服全部 25 章 · 250 道 JavaScript 闯关试炼！你的代码仓库现在拥有 250 道高质量实战关卡！"
  }
);
