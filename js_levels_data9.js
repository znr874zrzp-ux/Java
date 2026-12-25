window.BUILTIN_JS_LEVELS_DATA.chapters.push(
  "第四十一章：钢铁壁垒（Web 安全攻防与漏洞防御实战）",
  "第四十二章：密码学圣典（Web Crypto API 哈希、签名与加密）",
  "第四十三章：通行令牌（JWT 结构解析与现代身份鉴权）",
  "第四十四章：实时神经网（WebSocket、SSE 与长连接心跳保活）",
  "第四十五章：超文本协议（HTTP/2、HTTP/3 与浏览器缓存策略）"
);

window.BUILTIN_JS_LEVELS_DATA.levels.push(
  // ================= 第四十一章：Web 安全攻防与漏洞防御实战 =================
  {
    "title": "内容安全策略响应头 CSP",
    "story": "通过配置 HTTP 响应头 Content-Security-Policy 限制页面只允许加载指定可信域名的脚本与资源，从源头彻底扼杀 XSS 攻击。",
    "codeBefore": "const headerName = '",
    "codeAfter": "';\nconsole.log('防 XSS 纵深防御核心响应头:', headerName);",
    "answer": ["Content-Security-Policy"],
    "choices": ["Content-Security-Policy", "X-Frame-Options", "Cache-Control", "Accept-Encoding"],
    "output": ">>> 防 XSS 纵深防御核心响应头: Content-Security-Policy",
    "hint": "CSP（Content-Security-Policy）通过 script-src 'self' 等指令禁止执行内联恶意脚本和未知来源的外部 JS。",
    "explanation": "即使页面不小心存在未转义的 HTML 注入点，严格的 CSP 也能阻止恶意脚本执行。"
  },
  {
    "title": "跨站请求伪造 CSRF 攻击防御",
    "story": "黑客诱导已登录用户在恶意网页点击链接，利用浏览器自动携带 Cookie 的特性向银行网站发起转账请求，这种攻击缩写是什么？",
    "codeBefore": "const attackAbbr = '",
    "codeAfter": "';\nconsole.log('跨站请求伪造攻击缩写:', attackAbbr);",
    "answer": ["CSRF"],
    "choices": ["CSRF", "XSS", "SQLi", "DDoS"],
    "output": ">>> 跨站请求伪造攻击缩写: CSRF",
    "hint": "CSRF（Cross-Site Request Forgery）三大防御手段：设置 Cookie 的 SameSite=Strict/Lax、校验 Origin/Referer 头、验证自定义 CSRF Token。",
    "explanation": "使用 Authorization: Bearer <token> 请求头鉴权天然免疫 CSRF，因为恶意第三方网站无法读取或自动注入该请求头。"
  },
  {
    "title": "防范原型链污染 Prototype Pollution",
    "story": "递归合并外部不可信 JSON 对象时，必须过滤掉 '__proto__'、'constructor' 和 'prototype' 危险键名，防止污染全局 Object.prototype。",
    "codeBefore": "const banned = new Set(['__proto__', 'constructor', 'prototype']);\nconst key = '__proto__';\nconsole.log(banned.",
    "codeAfter": "(key));",
    "answer": ["has"],
    "choices": ["has", "get", "add", "delete"],
    "output": ">>> true",
    "hint": "如果攻击者传入 {\"__proto__\": {\"isAdmin\": true}} 且合并函数未做过滤，会导致所有普通对象继承 isAdmin: true！",
    "explanation": "使用 Object.create(null) 创建无原型字典或用 Map 存储外部动态键值对也能彻底免疫原型链污染。"
  },
  {
    "title": "防点击劫持 Clickjacking 响应头",
    "story": "通过设置响应头 X-Frame-Options: DENY（或 CSP 的 frame-ancestors 'none'），禁止恶意网站用透明 <iframe> 嵌套你的网页诱导用户误点。",
    "codeBefore": "const framePolicy = '",
    "codeAfter": "';\nconsole.log('完全禁止被 iframe 嵌入策略:', framePolicy);",
    "answer": ["DENY"],
    "choices": ["DENY", "ALLOWALL", "PUBLIC", "OPEN"],
    "output": ">>> 完全禁止被 iframe 嵌入策略: DENY",
    "hint": "DENY 表示完全禁止任何页面嵌入，SAMEORIGIN 表示仅允许同域名页面嵌入。",
    "explanation": "这是支付页面、授权确认页和后台管理系统的必配安全响应头。"
  },
  {
    "title": "防止 Tabnabbing 钓鱼漏洞 rel=\"noopener\"",
    "story": "使用 target=\"_blank\" 打开外部不可信链接时，新页面可通过 window.opener 篡改原页面地址，现代浏览器已默认自动附加哪项属性隔离？",
    "codeBefore": "const relAttr = '",
    "codeAfter": "';\nconsole.log('隔离新标签页 window.opener 的安全属性:', relAttr);",
    "answer": ["noopener"],
    "choices": ["noopener", "nofollow", "prefetch", "stylesheet"],
    "output": ">>> 隔离新标签页 window.opener 的安全属性: noopener",
    "hint": "设置 rel=\"noopener noreferrer\" 可将新页面的 window.opener 置为 null 并隐藏来源 Referer。",
    "explanation": "通过 JS 调用 window.open(url, '_blank', 'noopener,noreferrer') 同样应传入第三个特性参数。"
  },
  {
    "title": "子资源完整性校验 SRI（integrity）",
    "story": "从公共 CDN 引入第三方 JS 或 CSS 文件时，在 <script> 标签上添加哪个属性附上文件哈希，防止 CDN 被黑客篡改植入木马？",
    "codeBefore": "const attr = '",
    "codeAfter": "';\nconsole.log('CDN 脚本防篡改哈希校验属性:', attr);",
    "answer": ["integrity"],
    "choices": ["integrity", "crossorigin", "defer", "nonce"],
    "output": ">>> CDN 脚本防篡改哈希校验属性: integrity",
    "hint": "SRI（Subresource Integrity）让浏览器在下载完脚本后比对 sha384 哈希，一旦不匹配立刻拒绝执行。",
    "explanation": "同时需配合 crossorigin=\"anonymous\" 属性使用。"
  },
  {
    "title": "防范开放重定向漏洞 Open Redirect",
    "story": "登录成功后跳转回 redirect 参数指定的地址前，必须校验目标 URL 是否属于本站同源域名，防止钓鱼跳转。",
    "codeBefore": "const baseOrigin = 'https://hero.dev';\nconst target = new URL('/dashboard', baseOrigin);\nconsole.log(target.origin ",
    "codeAfter": " baseOrigin);",
    "answer": ["==="],
    "choices": ["===", "!==", "<", ">"],
    "output": ">>> true",
    "hint": "用 new URL(redirectParam, baseOrigin) 解析后校验 target.origin === baseOrigin，即使攻击者传入 '//evil.com' 也能准确识别。",
    "explanation": "双斜杠开头的 '//evil.com' 是协议相对 URL，单纯用 startsWith('/') 判断会被绕过！"
  },
  {
    "title": "HTTPS 强制安全传输策略 HSTS",
    "story": "配置 Strict-Transport-Security 响应头，强制浏览器在未来指定时间内对该域名所有请求自动升级为 HTTPS，防范 SSL 剥离降级攻击。",
    "codeBefore": "const hsts = '",
    "codeAfter": "';\nconsole.log('强制全站 HTTPS 传输安全头:', hsts);",
    "answer": ["Strict-Transport-Security"],
    "choices": ["Strict-Transport-Security", "Upgrade-Insecure", "X-Content-Type-Options", "Access-Control-Allow-Origin"],
    "output": ">>> 强制全站 HTTPS 传输安全头: Strict-Transport-Security",
    "hint": "HSTS（HTTP Strict Transport Security）让浏览器在本地直接把 http:// 内部重定向为 https://，连第一次明文请求都不会发出。",
    "explanation": "通常配置为 max-age=31536000; includeSubDomains。"
  },
  {
    "title": "禁止 MIME 类型嗅探 nosniff",
    "story": "设置响应头 X-Content-Type-Options: nosniff，阻止浏览器把用户上传的图片或文本文件错误嗅探当成 JavaScript 脚本执行。",
    "codeBefore": "const headerVal = '",
    "codeAfter": "';\nconsole.log('禁用浏览器 MIME 嗅探指令:', headerVal);",
    "answer": ["nosniff"],
    "choices": ["nosniff", "deny", "strict", "no-store"],
    "output": ">>> 禁用浏览器 MIME 嗅探指令: nosniff",
    "hint": "严格按照服务器声明的 Content-Type 解析文件类型，防范上传伪装文件引发的 XSS。",
    "explanation": "几乎所有现代安全基线扫描器都会检查此响应头。"
  },
  {
    "title": "防范正则表达式拒绝服务 ReDoS",
    "story": "避免在正则表达式中编写嵌套量词（如 (a+)+），防止恶意超长输入触发指数级回溯卡死单线程事件循环。",
    "codeBefore": "const vulnName = '",
    "codeAfter": "';\nconsole.log('正则灾难性回溯卡死线程漏洞:', vulnName);",
    "answer": ["ReDoS"],
    "choices": ["ReDoS", "CSRF", "SSRF", "CORS"],
    "output": ">>> 正则灾难性回溯卡死线程漏洞: ReDoS",
    "hint": "ReDoS（Regular Expression Denial of Service）利用回溯引擎在匹配失败时的指数级路径尝试耗尽 CPU。",
    "explanation": "对用户输入执行正则前应限制最大字符串长度，并避免写模糊重叠的嵌套重复分组。"
  },

  // ================= 第四十二章：Web Crypto API 哈希、签名与加密 =================
  {
    "title": "原生密码学安全随机字节 getRandomValues",
    "story": "使用 crypto.getRandomValues(new Uint8Array(16)) 生成真随机字节数组，用于生成高强度盐值或会话密钥。",
    "codeBefore": "const arr = new Uint8Array(16);\ncrypto.",
    "codeAfter": "(arr);\nconsole.log(arr.length);",
    "answer": ["getRandomValues"],
    "choices": ["getRandomValues", "randomBytes", "randomUUID", "random"],
    "output": ">>> 16",
    "hint": "Math.random() 是伪随机数生成器，绝对不能用于生成验证码、令牌或密码盐值；必须用 crypto.getRandomValues()。",
    "explanation": "该方法直接调用操作系统底层的硬件/系统熵池生成密码学安全随机数（CSPRNG）。"
  },
  {
    "title": "计算 SHA-256 哈希摘要 subtle.digest",
    "story": "使用 Web Crypto API 的 crypto.subtle.digest('SHA-256', data) 异步计算二进制数据的不可逆哈希摘要。",
    "codeBefore": "(async () => {\n  const data = new TextEncoder().encode('Hero');\n  const buf = await crypto.subtle.",
    "codeAfter": "('SHA-256', data);\n  console.log(buf.byteLength);\n})();",
    "answer": ["digest"],
    "choices": ["digest", "hash", "sign", "encrypt"],
    "output": ">>> 32",
    "hint": "SHA-256 生成固定 256 位（即 32 字节）的 ArrayBuffer 哈希摘要。",
    "explanation": "注意 SHA-1 和 MD5 已被证明存在碰撞漏洞，安全场景请统一使用 SHA-256 或 SHA-512。"
  },
  {
    "title": "哈希字节流转十六进制字符串",
    "story": "将 Uint8Array 字节数组中的每个字节通过 .toString(16).padStart(2, '0') 转换为标准小写十六进制哈希串。",
    "codeBefore": "const bytes = new Uint8Array([15, 255]);\nconst hex = [...bytes].map(b => b.toString(16).",
    "codeAfter": "(2, '0')).join('');\nconsole.log(hex);",
    "answer": ["padStart"],
    "choices": ["padStart", "padEnd", "toFixed", "slice"],
    "output": ">>> 0fff",
    "hint": "数字 15 转为 16 进制是 'f'，必须用 .padStart(2, '0') 补齐为两位 '0f'，否则总长度会变短。",
    "explanation": "32 字节的 SHA-256 摘要转换后正好是 64 个十六进制字符。"
  },
  {
    "title": "HMAC 消息认证码签名与验签",
    "story": "使用 crypto.subtle.importKey 导入密钥后，调用 subtle.sign('HMAC', key, data) 生成防篡改消息签名。",
    "codeBefore": "const algo = '",
    "codeAfter": "';\nconsole.log('带密钥防篡改消息认证算法:', algo);",
    "answer": ["HMAC"],
    "choices": ["HMAC", "AES-GCM", "RSA-OAEP", "SHA-1"],
    "output": ">>> 带密钥防篡改消息认证算法: HMAC",
    "hint": "HMAC（Hash-based Message Authentication Code）结合共享密钥与哈希函数，确保消息来源可信且未被篡改。",
    "explanation": "验签时直接使用原生 crypto.subtle.verify()，底层自带恒定时间比对防计时攻击。"
  },
  {
    "title": "现代对称认证加密算法 AES-GCM",
    "story": "对敏感本地数据进行对称加密时，优先选用同时提供机密性与完整性防篡改校验的现代模式 AES-GCM。",
    "codeBefore": "const cipherMode = '",
    "codeAfter": "';\nconsole.log('推荐的现代对称认证加密模式:', cipherMode);",
    "answer": ["AES-GCM"],
    "choices": ["AES-GCM", "AES-ECB", "DES", "Base64"],
    "output": ">>> 推荐的现代对称认证加密模式: AES-GCM",
    "hint": "切忌使用不安全的 AES-ECB 模式（相同明文块会生成相同密文块，暴露数据轮廓）；AES-GCM 每次加密搭配 12 字节随机 IV（初始向量）。",
    "explanation": "加密与解密使用同一把密钥，适合本地敏感数据加密与服务端密钥加密存储。"
  },
  {
    "title": "非对称加密公钥与私钥职责",
    "story": "在 RSA / ECDSA 非对称加密体系中，用私钥进行数字签名，用对应的哪一把密钥公开分发供所有人验证签名？",
    "codeBefore": "const verifyKey = '",
    "codeAfter": "';\nconsole.log('公开分发用于验签与加密的密钥:', verifyKey);",
    "answer": ["公钥"],
    "choices": ["公钥", "私钥", "对称密钥", "盐值"],
    "output": ">>> 公开分发用于验签与加密的密钥: 公钥",
    "hint": "数字签名：私钥签名 -> 公钥验签（证明身份与不可抵赖）；加密通信：公钥加密 -> 私钥解密。",
    "explanation": "私钥必须严格保存在服务器安全隔离区或硬件安全模块（HSM）中，绝不对外暴露。"
  },
  {
    "title": "口令密钥派生算法 PBKDF2",
    "story": "不能直接把用户输入的短密码当作 AES 密钥，需使用 PBKDF2 结合随机盐值（Salt）与十万次以上迭代派生出高强度加密密钥。",
    "codeBefore": "const kdfAlgo = '",
    "codeAfter": "';\nconsole.log('Web Crypto 原生支持的口令派生算法:', kdfAlgo);",
    "answer": ["PBKDF2"],
    "choices": ["PBKDF2", "MD5", "ROT13", "CRC32"],
    "output": ">>> Web Crypto 原生支持的口令派生算法: PBKDF2",
    "hint": "高迭代次数的密钥派生函数（KDF）大幅增加暴力破解密码的计算成本。",
    "explanation": "Web Crypto API 原生支持 PBKDF2 和 HKDF 两种密钥派生算法。"
  },
  {
    "title": "不可导出密钥安全属性 extractable: false",
    "story": "使用 crypto.subtle.generateKey() 生成密钥时将 extractable 设为 false，即使页面遭遇 XSS 攻击也无法导出读取原始密钥字节。",
    "codeBefore": "const keyOpt = { ",
    "codeAfter": ": false };\nconsole.log('禁止 JS 代码导出原始密钥材料:', keyOpt.extractable);",
    "answer": ["extractable"],
    "choices": ["extractable", "exportable", "readable", "public"],
    "output": ">>> 禁止 JS 代码导出原始密钥材料: false",
    "hint": "CryptoKey 对象可直接存入 IndexedDB 持久化保存，且全程不暴露原始密钥字节。",
    "explanation": "这是浏览器端实现硬件级安全密钥隔离的强大特性。"
  },
  {
    "title": "端到端加密概念 E2EE",
    "story": "消息在发送方设备上加密，只有接收方设备拥有私钥解密，连中转消息服务器都无法窥探明文内容的通信模式缩写是什么？",
    "codeBefore": "const e2ee = '",
    "codeAfter": "';\nconsole.log('端到端加密通信缩写:', e2ee);",
    "answer": ["E2EE"],
    "choices": ["E2EE", "TLS", "VPN", "CDN"],
    "output": ">>> 端到端加密通信缩写: E2EE",
    "hint": "普通 HTTPS（TLS）只保护客户端到服务器之间的传输通道；E2EE（End-to-End Encryption）确保中间服务器也看不到明文。",
    "explanation": "Signal、WhatsApp 等高隐私即时通讯工具均采用 E2EE 架构。"
  },
  {
    "title": "Base64URL 编码安全字符替换",
    "story": "标准 Base64 包含 '+'、'/' 和 '=' 字符在网址中需要转义，Base64URL 将 '+' 替换为 '-'，将 '/' 替换为 '_' 并去掉末尾 '='。",
    "codeBefore": "const b64 = 'a+b/c=';\nconst b64url = b64.replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');\nconsole.log(b64url);",
    "answer": ["b64url"],
    "choices": ["b64url", "b64", "'a+b/c='", "null"],
    "output": ">>> a-b_c",
    "hint": "JWT 令牌的三段编码全部采用无填充的 Base64URL 格式，可直接安全放入 URL 参数或 HTTP 请求头。",
    "explanation": "现代浏览器还新增了 Uint8Array.prototype.toBase64({ alphabet: 'base64url' }) 原生支持。"
  },

  // ================= 第四十三章：JWT 结构解析与现代身份鉴权 =================
  {
    "title": "解码 JWT 载荷信息 Payload",
    "story": "JWT 由 Header.Payload.Signature 三部分组成，前端可直接对第二段（索引 1）执行 Base64 解码读取用户 ID 和过期时间。",
    "codeBefore": "const token = 'eyJhbGciOiJIUzI1NiJ9.eyJ1aWQiOjQyfQ.sig';\nconst payload = JSON.parse(atob(token.split('.')[",
    "codeAfter": "]));\nconsole.log(payload.uid);",
    "answer": ["1"],
    "choices": ["1", "0", "2", "3"],
    "output": ">>> 42",
    "hint": "索引 0 是 Header（算法类型），索引 1 是 Payload（业务声明），索引 2 是 Signature（防篡改签名）。",
    "explanation": "切记：Payload 仅做了编码而非加密，任何人都能解码查看，严禁在 JWT 中存放密码或手机号等敏感隐私！"
  },
  {
    "title": "校验 JWT 过期时间声明 exp",
    "story": "JWT 标准声明 exp（Expiration Time）使用的是以“秒”为单位的 Unix 时间戳，与 Date.now() 毫秒比较时需先乘以 1000。",
    "codeBefore": "const expSec = 2000000000;\nconst nowMs = 1700000000000;\nconst isValid = nowMs ",
    "codeAfter": " expSec * 1000;\nconsole.log(isValid);",
    "answer": ["<"],
    "choices": ["<", ">", "===", "!=="],
    "output": ">>> true",
    "hint": "前端在发起请求前先检查 exp 是否即将过期，可提前静默刷新令牌避免接口报错。",
    "explanation": "注意单位差异：JWT 的 exp 和 iat（签发时间）是秒级整数，JS 的 Date.now() 是毫秒级整数。"
  },
  {
    "title": "双令牌无感刷新机制 Access + Refresh Token",
    "story": "短期有效的 Access Token（如 15 分钟）用于日常接口鉴权，过期后使用长期有效的哪一种令牌换取新的 Access Token？",
    "codeBefore": "const longToken = '",
    "codeAfter": " Token';\nconsole.log('用于无感续签的长期令牌:', longToken);",
    "answer": ["Refresh"],
    "choices": ["Refresh", "Access", "Basic", "Guest"],
    "output": ">>> 用于无感续签的长期令牌: Refresh Token",
    "hint": "Refresh Token 应存放在带 HttpOnly + Secure 属性的 Cookie 中，既实现长久免登录又降低令牌泄露风险。",
    "explanation": "同时支持服务端在后台随时吊销某个用户的 Refresh Token 强制其下线。"
  },
  {
    "title": "OAuth 2.0 授权码模式防劫持 PKCE",
    "story": "单页应用（SPA）和移动端在使用 OAuth 2.0 授权码登录时，通过生成随机 code_verifier 及其 SHA-256 哈希 code_challenge 防范授权码拦截攻击，该扩展标准缩写是什么？",
    "codeBefore": "const oauthExt = '",
    "codeAfter": "';\nconsole.log('现代 SPA 第三方登录必备安全扩展:', oauthExt);",
    "answer": ["PKCE"],
    "choices": ["PKCE", "SAML", "LDAP", "SMTP"],
    "output": ">>> 现代 SPA 第三方登录必备安全扩展: PKCE",
    "hint": "PKCE（Proof Key for Code Exchange）彻底取代了已废弃的不安全隐式授权模式（Implicit Flow）。",
    "explanation": "因为纯前端无法安全保存 client_secret，所以必须使用 PKCE 动态证明请求发起者身份。"
  },
  {
    "title": "并发请求 401 令牌刷新队列防重复刷新",
    "story": "当页面同时发出 5 个接口且都返回 401 过期时，应只发起一次刷新令牌请求，让其余 4 个请求挂起等待刷新完成后重放。",
    "codeBefore": "let refreshingPromise = null;\nasync function getFreshToken() {\n  if (",
    "codeAfter": "refreshingPromise) {\n    refreshingPromise = Promise.resolve('new_token').finally(() => { refreshingPromise = null; });\n  }\n  return refreshingPromise;\n}\ngetFreshToken().then(t => console.log(t));",
    "answer": ["!"],
    "choices": ["!", "not ", "~", "^"],
    "output": ">>> new_token",
    "hint": "用一个模块级变量缓存正在进行中的刷新 Promise，实现多个并发调用共享同一个异步结果（请求合并）。",
    "explanation": "如果同时发出 5 次刷新请求，启用了 Refresh Token Rotation（单次有效轮换）的后端会把后 4 次判为重放攻击导致用户被迫掉线！"
  },
  {
    "title": "HTTP 请求头 Bearer 认证格式",
    "story": "在请求头 Authorization 中携带 JWT 令牌时，令牌前必须加上哪一个标准认证方案前缀及空格？",
    "codeBefore": "const token = 'abc.def.ghi';\nconst authHeader = `",
    "codeAfter": " ${token}`;\nconsole.log(authHeader);",
    "answer": ["Bearer"],
    "choices": ["Bearer", "Basic", "Token", "JWT"],
    "output": ">>> Bearer abc.def.ghi",
    "hint": "RFC 6750 规定的标准格式为 Authorization: Bearer <token>（注意 Bearer 首字母大写且后面有一个空格）。",
    "explanation": "Basic 方案则是将 username:password 进行 Base64 编码后附在后面。"
  },
  {
    "title": "基于角色的访问控制 RBAC",
    "story": "通过给用户分配角色（如 'admin'、'editor'、'viewer'），再由角色关联权限集合的权限管理模型缩写是什么？",
    "codeBefore": "const authModel = '",
    "codeAfter": "';\nconsole.log('基于角色的权限控制模型缩写:', authModel);",
    "answer": ["RBAC"],
    "choices": ["RBAC", "ABAC", "ACL", "CORS"],
    "output": ">>> 基于角色的权限控制模型缩写: RBAC",
    "hint": "RBAC（Role-Based Access Control）解耦了“用户”与“具体权限”，新增员工只需赋予对应角色即可。",
    "explanation": "前端需同时做“路由级守卫拦截”和“按钮级权限指令隐藏”，但最终安全校验必须在后端接口完成。"
  },
  {
    "title": "通行密钥无密码登录 WebAuthn / Passkeys",
    "story": "利用手机指纹、FaceID 或硬件安全密钥基于非对称公钥密码学实现无密码防钓鱼登录的 W3C 标准 API 叫什么？",
    "codeBefore": "const standard = '",
    "codeAfter": "';\nconsole.log('现代无密码生物识别认证标准:', standard);",
    "answer": ["WebAuthn"],
    "choices": ["WebAuthn", "OAuth", "WebRTC", "WebGL"],
    "output": ">>> 现代无密码生物识别认证标准: WebAuthn",
    "hint": "WebAuthn（Passkeys 通行密钥）将域名绑定进加密签名挑战中，即使遇到高仿钓鱼网站也绝不会泄露凭证。",
    "explanation": "通过 navigator.credentials.create() 注册凭证，navigator.credentials.get() 完成认证。"
  },
  {
    "title": "跨域携带 Cookie 凭证配置 credentials",
    "story": "使用 fetch 发起跨域请求且需要自动携带目标域名的 Cookie 时，必须将 credentials 选项设为哪一个值？",
    "codeBefore": "const fetchOpt = { ",
    "codeAfter": ": 'include' };\nconsole.log('跨域请求携带 Cookie 配置:', fetchOpt.credentials);",
    "answer": ["credentials"],
    "choices": ["credentials", "withCredentials", "cookies", "auth"],
    "output": ">>> 跨域请求携带 Cookie 配置: include",
    "hint": "fetch 默认 credentials 为 'same-origin'（仅同源发送 Cookie），跨域发送需设为 'include'，且后端响应头 Access-Control-Allow-Origin 不能为 '*'。",
    "explanation": "在 Axios 中对应的配置项名为 withCredentials: true。"
  },
  {
    "title": "单点登录 SSO 核心思想",
    "story": "用户在统一认证中心登录一次后，即可无缝访问旗下多个互相信任的子系统（如邮箱、云盘、文档），无需重复输入密码，该机制缩写是什么？",
    "codeBefore": "const sso = '",
    "codeAfter": "';\nconsole.log('多系统一次登录全网通行机制:', sso);",
    "answer": ["SSO"],
    "choices": ["SSO", "MFA", "OTP", "JWT"],
    "output": ">>> 多系统一次登录全网通行机制: SSO",
    "hint": "SSO（Single Sign-On，单点登录）常见实现协议包括 OIDC（OpenID Connect）、OAuth 2.0 和 SAML。",
    "explanation": "MFA（Multi-Factor Authentication）则是多因素认证（如密码 + 手机动态验证码）。"
  },

  // ================= 第四十四章：WebSocket、SSE 与长连接心跳保活 =================
  {
    "title": "WebSocket 加密协议前缀 wss://",
    "story": "在 HTTPS 网页中建立安全的加密 WebSocket 连接时，URL 必须使用哪一个协议前缀？",
    "codeBefore": "const wsUrl = '",
    "codeAfter": "://game.hero.dev/ws';\nconsole.log(wsUrl);",
    "answer": ["wss"],
    "choices": ["wss", "ws", "https", "tcp"],
    "output": ">>> wss://game.hero.dev/ws",
    "hint": "ws:// 对应明文 HTTP，wss:// 对应 TLS 加密的 HTTPS（HTTPS 页面内禁止连接明文 ws://）。",
    "explanation": "WebSocket 通过一次 HTTP/1.1 Upgrade 握手升级为全双工持久化 TCP 长连接。"
  },
  {
    "title": "检查 WebSocket 连接已就绪状态 OPEN",
    "story": "调用 ws.send() 发送消息前，应确认 ws.readyState 等于 WebSocket.OPEN（数值常量 1）。",
    "codeBefore": "const OPEN = 1;\nconst readyState = 1;\nif (readyState ",
    "codeAfter": " OPEN) {\n  console.log('连接已就绪，安全发送消息');\n}",
    "answer": ["==="],
    "choices": ["===", "!==", "<", ">"],
    "output": ">>> 连接已就绪，安全发送消息",
    "hint": "四种状态值：0 CONNECTING（连接中）、1 OPEN（已连接）、2 CLOSING（关闭中）、3 CLOSED（已关闭）。",
    "explanation": "在非 OPEN 状态下直接调用 ws.send() 会抛出 InvalidStateError 异常。"
  },
  {
    "title": "心跳保活机制 Ping / Pong 防断连",
    "story": "移动网络或 Nginx 反向代理在连接空闲 60 秒后会自动断开静默 TCP 连接，客户端需每隔 30 秒发送轻量心跳包维持连接活性。",
    "codeBefore": "const heartbeat = JSON.stringify({ type: '",
    "codeAfter": "' });\nconsole.log(heartbeat);",
    "answer": ["ping"],
    "choices": ["ping", "close", "error", "abort"],
    "output": ">>> {\"type\":\"ping\"}",
    "hint": "客户端定时发送 ping，服务端收到后回复 pong；若超过指定超时时间未收到 pong，客户端立刻判定为假死断线并触发重连。",
    "explanation": "心跳机制能及时发现因切换 Wi-Fi/4G 或拔网线导致的“半开连接（Half-Open Connection）”。"
  },
  {
    "title": "指数退避断线重连算法",
    "story": "WebSocket 意外断开后，采用 1s -> 2s -> 4s -> 8s（上限 30s）的指数退避延迟自动重连，避免服务器重启瞬间被海量重连打垮。",
    "codeBefore": "const attempt = 3;\nconst delaySec = Math.min(2 ",
    "codeAfter": " attempt, 30);\nconsole.log('第3次重连等待秒数:', delaySec);",
    "answer": ["**"],
    "choices": ["**", "*", "+", "/"],
    "output": ">>> 第3次重连等待秒数: 8",
    "hint": "使用 Math.min(2 ** attempt, maxDelay) 既实现指数级退避，又设置最大等待上限防止等太久。",
    "explanation": "一旦重连成功触发 onopen 事件，记得立刻把 attempt 计数器重置为 0。"
  },
  {
    "title": "服务器单向推送事件流 SSE",
    "story": "当只需要服务器向浏览器单向实时推送流式数据（如 AI 大模型打字机输出、股票行情）时，使用基于标准 HTTP 的 EventSource API。",
    "codeBefore": "const sseApi = 'new ",
    "codeAfter": "(\"/api/stream\")';\nconsole.log(sseApi);",
    "answer": ["EventSource"],
    "choices": ["EventSource", "WebSocket", "FetchStream", "SocketIO"],
    "output": ">>> new EventSource(\"/api/stream\")",
    "hint": "SSE（Server-Sent Events）响应头为 Content-Type: text/event-stream，原生支持断线自动重连和断点续传（Last-Event-ID）。",
    "explanation": "注意原生 EventSource 只支持 GET 请求；需要发送 POST 请求体（如聊天提问）时通常用 fetch + ReadableStream 解析 SSE 数据流。"
  },
  {
    "title": "解析 SSE 数据行前缀 data:",
    "story": "SSE 协议规定每条消息以 'data: ' 开头、以双换行 '\\n\\n' 结束，解析时需剥离开头的 'data: ' 前缀。",
    "codeBefore": "const line = 'data: {\"token\":\"你好\"}';\nconst jsonStr = line.",
    "codeAfter": "('data: ', '');\nconsole.log(JSON.parse(jsonStr).token);",
    "answer": ["replace"],
    "choices": ["replace", "split", "trim", "padStart"],
    "output": ">>> 你好",
    "hint": "流式输出结束时，OpenAI 兼容接口通常会发送一条标志性的 'data: [DONE]' 消息。",
    "explanation": "由于网络分包，单次读取到的流块可能包含半条或多条 SSE 消息，解析器需按 '\\n' 缓冲拼接完整行。"
  },
  {
    "title": "跨标签页广播通道 BroadcastChannel",
    "story": "使用浏览器原生的 BroadcastChannel('app_sync') 在同源的多个标签页之间直接零延迟广播消息，无需经过服务器中转。",
    "codeBefore": "const api = 'new ",
    "codeAfter": "(\"hero_channel\")';\nconsole.log(api);",
    "answer": ["BroadcastChannel"],
    "choices": ["BroadcastChannel", "MessageChannel", "EventSource", "WebSocket"],
    "output": ">>> new BroadcastChannel(\"hero_channel\")",
    "hint": "比监听 localStorage 的 storage 事件更现代、支持直接传递结构化对象（无需手动 JSON 序列化）。",
    "explanation": "非常适合多标签页同步登录状态、购物车数量或全局主题切换。"
  },
  {
    "title": "点对点音视频与数据通道 WebRTC",
    "story": "浏览器之间无需经过中心服务器中转即可直接建立低延迟音视频通话与 P2P 文件传输的原生技术标准叫什么？",
    "codeBefore": "const p2pTech = '",
    "codeAfter": "';\nconsole.log('浏览器点对点实时音视频与数据通信标准:', p2pTech);",
    "answer": ["WebRTC"],
    "choices": ["WebRTC", "WebSocket", "WebGPU", "WebAudio"],
    "output": ">>> 浏览器点对点实时音视频与数据通信标准: WebRTC",
    "hint": "WebRTC（Web Real-Time Communication）使用 RTCPeerConnection 建立连接，通过 RTCDataChannel 传输任意低延迟数据。",
    "explanation": "除视频会议外，还广泛用于云游戏串流和去中心化局域网快传工具。"
  },
  {
    "title": "请求顺序编号防乱序响应竞态",
    "story": "快速连续搜索两次时，若第 1 次慢请求比第 2 次快请求更晚返回，通过递增 reqId 只采纳最后一次请求的结果。",
    "codeBefore": "let latestId = 0;\nfunction handleResponse(reqId, data) {\n  if (reqId ",
    "codeAfter": " latestId) return '丢弃过期响应';\n  return data;\n}\nlatestId = 2;\nconsole.log(handleResponse(1, '旧数据'));",
    "answer": ["!=="],
    "choices": ["!==", "===", "<=", ">="],
    "output": ">>> 丢弃过期响应",
    "hint": "每次发起新请求时递增 latestId，回调返回时若发现 reqId !== latestId 说明已有更新的请求发出，直接忽略旧结果。",
    "explanation": "配合 AbortController 取消旧请求，双管齐下彻底解决异步竞态条件（Race Condition）。"
  },
  {
    "title": "WebSocket 二进制传输类型 binaryType",
    "story": "游戏或音视频通过 WebSocket 接收二进制帧时，将 ws.binaryType 设为 'arraybuffer' 可直接拿到高效的 ArrayBuffer 视图。",
    "codeBefore": "const wsCfg = { ",
    "codeAfter": ": 'arraybuffer' };\nconsole.log('WebSocket 二进制数据接收格式:', wsCfg.binaryType);",
    "answer": ["binaryType"],
    "choices": ["binaryType", "dataType", "responseType", "encoding"],
    "output": ">>> WebSocket 二进制数据接收格式: arraybuffer",
    "hint": "默认值为 'blob'，设为 'arraybuffer' 后可直接用 Uint8Array 或 DataView 零拷贝解析自定义二进制协议。",
    "explanation": "相比文本 JSON，二进制协议体积可缩小 60%~80%，大幅降低实时联机延迟。"
  },

  // ================= 第四十五章：HTTP/2、HTTP/3 与浏览器缓存策略 =================
  {
    "title": "HTTP/2 核心性能飞跃：多路复用 Multiplexing",
    "story": "HTTP/1.1 存在队头阻塞且浏览器限制同域名最多 6 个并发连接；HTTP/2 在单个 TCP 连接上通过二进制分帧并行交错传输多个请求响应，该特性叫什么？",
    "codeBefore": "const h2Feature = '",
    "codeAfter": "';\nconsole.log('HTTP/2 单连接并行传输核心特性:', h2Feature);",
    "answer": ["多路复用"],
    "choices": ["多路复用", "长轮询", "短连接", "明文传输"],
    "output": ">>> HTTP/2 单连接并行传输核心特性: 多路复用",
    "hint": "多路复用（Multiplexing）彻底消除了 HTTP 层的队头阻塞，且不再需要为了突破 6 连接限制而做域名分片。",
    "explanation": "此外 HTTP/2 还引入了 HPACK 头部压缩，大幅减少重复 Cookie 和请求头的带宽开销。"
  },
  {
    "title": "HTTP/3 底层传输协议 QUIC（基于 UDP）",
    "story": "HTTP/2 仍受限于底层 TCP 丢包重传导致的传输层队头阻塞；HTTP/3 改用基于 UDP 的哪一个现代传输协议实现 0-RTT 快速建连与独立流丢包恢复？",
    "codeBefore": "const proto = '",
    "codeAfter": "';\nconsole.log('HTTP/3 底层基于 UDP 的传输协议:', proto);",
    "answer": ["QUIC"],
    "choices": ["QUIC", "SCTP", "ICMP", "FTP"],
    "output": ">>> HTTP/3 底层基于 UDP 的传输协议: QUIC",
    "hint": "QUIC 内置 TLS 1.3 加密，并支持连接迁移（手机从 Wi-Fi 切换到 5G 时连接 ID 不变，下载和视频不断线）。",
    "explanation": "在弱网高丢包移动环境下，HTTP/3 的加载速度显著优于 HTTP/2。"
  },
  {
    "title": "强缓存响应头 Cache-Control: max-age",
    "story": "设置 Cache-Control: public, max-age=3600，让浏览器在 3600 秒内直接从本地内存或磁盘读取资源，完全不向服务器发送任何请求（状态码 200 from cache）。",
    "codeBefore": "const directive = '",
    "codeAfter": "=3600';\nconsole.log('强缓存有效期指令:', directive);",
    "answer": ["max-age"],
    "choices": ["max-age", "no-store", "must-revalidate", "etag"],
    "output": ">>> 强缓存有效期指令: max-age",
    "hint": "Cache-Control: no-store 表示彻底禁止任何缓存（适合网银敏感页面）；no-cache 表示跳过强缓存直接进入协商缓存校验。",
    "explanation": "注意：no-cache 并不是“不缓存”，而是“每次使用前必须先向服务器验证是否过期”。"
  },
  {
    "title": "协商缓存内容指纹 ETag 与 If-None-Match",
    "story": "当强缓存过期后，浏览器在请求头带上 If-None-Match 发送上次收到的 ETag 指纹；若文件未修改，服务器返回状态码 304 Not Modified 复用本地缓存。",
    "codeBefore": "const notModifiedCode = ",
    "codeAfter": ";\nconsole.log('协商缓存命中复用状态码:', notModifiedCode);",
    "answer": ["304"],
    "choices": ["304", "200", "204", "403"],
    "output": ">>> 协商缓存命中复用状态码: 304",
    "hint": "304 响应不包含响应体（Body），仅返回响应头，几乎不消耗下载流量。",
    "explanation": "ETag 基于文件内容哈希生成，比仅精确到秒的 Last-Modified 时间戳更准确。"
  },
  {
    "title": "资源预加载指令 <link rel=\"preload\">",
    "story": "告诉浏览器当前页面立刻高优先级提前下载关键字体或首屏核心脚本，避免等到解析 CSS 时才发现需要下载导致渲染延迟。",
    "codeBefore": "const relVal = '",
    "codeAfter": "';\nconsole.log('当前页关键资源高优预加载指令:', relVal);",
    "answer": ["preload"],
    "choices": ["preload", "prefetch", "preconnect", "dns-prefetch"],
    "output": ">>> 当前页关键资源高优预加载指令: preload",
    "hint": "preload 用于“当前页面马上要用”的关键资源（需配合 as=\"font\" 或 as=\"script\"）；prefetch 则利用空闲带宽预取“用户下一步可能跳转的页面”资源。",
    "explanation": "另外 preconnect 可以提前完成第三方 API 域名的 DNS 解析 + TCP + TLS 握手。"
  },
  {
    "title": "CORS 预检请求方法 OPTIONS",
    "story": "当浏览器发起带自定义请求头（如 Authorization）或 Content-Type 为 application/json 的跨域请求前，会自动先发送哪一种方法的预检请求（Preflight）？",
    "codeBefore": "const preflightMethod = '",
    "codeAfter": "';\nconsole.log('CORS 跨域预检请求方法:', preflightMethod);",
    "answer": ["OPTIONS"],
    "choices": ["OPTIONS", "HEAD", "GET", "TRACE"],
    "output": ">>> CORS 跨域预检请求方法: OPTIONS",
    "hint": "服务器通过设置 Access-Control-Max-Age: 86400 可以缓存预检结果，避免每次业务请求都多发一次 OPTIONS。",
    "explanation": "只有符合特定条件的“简单请求”（如纯表单 GET/POST 且无自定义头）才会跳过 OPTIONS 预检。"
  },
  {
    "title": "现代无损高压缩算法 Brotli（br）",
    "story": "在请求头 Accept-Encoding: gzip, deflate, br 中，哪一种由 Google 推出的压缩算法对 JS/CSS 文本的压缩率比传统 Gzip 还要高 15%~20%？",
    "codeBefore": "const encoding = '",
    "codeAfter": "';\nconsole.log('高压缩率现代 HTTP 内容编码:', encoding);",
    "answer": ["br"],
    "choices": ["br", "gzip", "tar", "zip"],
    "output": ">>> 高压缩率现代 HTTP 内容编码: br",
    "hint": "Brotli（编码标识为 br）内置了常见 Web 关键字静态字典，在 HTTPS 环境下几乎所有现代浏览器均已支持。",
    "explanation": "构建时提前生成 .br 和 .gz 静态压缩文件，Nginx 开启 brotli_static 可零 CPU 开销直接发送。"
  },
  {
    "title": "Service Worker 离线缓存与 PWA",
    "story": "运行在浏览器独立后台线程中的可编程网络代理，能够拦截页面 fetch 请求并管理 Cache Storage 实现弱网秒开与离线可用（PWA），该技术叫什么？",
    "codeBefore": "const sw = '",
    "codeAfter": "';\nconsole.log('实现离线应用 PWA 的可编程网络代理:', sw);",
    "answer": ["Service Worker"],
    "choices": ["Service Worker", "Web Worker", "Shared Worker", "Worklet"],
    "output": ">>> 实现离线应用 PWA 的可编程网络代理: Service Worker",
    "hint": "Service Worker 独立于网页生命周期运行，即使关闭页面也能接收推送通知（Push API），且要求必须在 HTTPS 环境下注册。",
    "explanation": "Google 官方的 Workbox 库封装了常见的缓存策略模板。"
  },
  {
    "title": "边缘计算节点 CDN 加速原理",
    "story": "将静态资源分发缓存到全球各地离用户物理距离最近的边缘服务器节点，大幅降低网络往返延迟（RTT），该网络缩写是什么？",
    "codeBefore": "const cdn = '",
    "codeAfter": "';\nconsole.log('内容分发网络缩写:', cdn);",
    "answer": ["CDN"],
    "choices": ["CDN", "DNS", "VPN", "LAN"],
    "output": ">>> 内容分发网络缩写: CDN",
    "hint": "CDN（Content Delivery Network）通过智能 DNS 调度把用户引导至最近的边缘节点获取缓存副本。",
    "explanation": "同时还能有效分担源站服务器带宽压力并抵御流量攻击。"
  },
  {
    "title": "四百五十关安全与网络宗师试炼",
    "story": "🛡️ 恭喜抵达第 450 关安全与网络巅峰！融合字符编码、数组映射与十六进制格式化，将 [202, 254, 186, 190] 转为小写十六进制协议魔数 'cafebabe'！",
    "codeBefore": "const magicBytes = [202, 254, 186, 190];\nconst hexMagic = magicBytes.map(b => b.toString(16).",
    "codeAfter": "(2, '0')).join('');\nconsole.log('450关二进制魔数校验:', hexMagic);",
    "answer": ["padStart"],
    "choices": ["padStart", "padEnd", "repeat", "slice"],
    "output": ">>> 450关二进制魔数校验: cafebabe",
    "hint": "202 -> ca, 254 -> fe, 186 -> ba, 190 -> be，用 .padStart(2, '0') 补齐两位后拼接即得 cafebabe！",
    "explanation": "🛡️ 荣耀突破！你已完整征服全部 45 章 · 450 道 JavaScript 全栈试炼！仅剩最后 50 关即可登上 500 关传奇宗师巅峰！"
  }
);
