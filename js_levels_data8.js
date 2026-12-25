window.BUILTIN_JS_LEVELS_DATA.chapters.push(
  "第三十六章：极速构建引擎（Vite、Rollup 与编译原理）",
  "第三十七章：巨石阵架构（包管理、锁文件与 Monorepo 规范）",
  "第三十八章：钢铁防线（Vitest / Jest 单元测试与 Mock 实战）",
  "第三十九章：显微透视镜（DevTools 调试与内存泄漏排查）",
  "第四十章：自动化流水线（Git 工作流、CI/CD 与四百关加冕）"
);

window.BUILTIN_JS_LEVELS_DATA.levels.push(
  // ================= 第三十六章：Vite、Rollup 与编译原理 =================
  {
    "title": "Vite 开发环境秒开核心机制",
    "story": "传统打包器（Webpack）启动前必须把整个项目打包成 Bundle，而 Vite 在开发环境下直接利用浏览器原生的哪项能力实现按需编译？",
    "codeBefore": "const coreTech = '原生 ",
    "codeAfter": "';\nconsole.log('Vite 开发服务器秒开原理:', coreTech);",
    "answer": ["ES Modules"],
    "choices": ["ES Modules", "CommonJS", "WebAssembly", "ServiceWorker"],
    "output": ">>> Vite 开发服务器秒开原理: 原生 ES Modules",
    "hint": "浏览器遇到 <script type=\"module\"> 会直接发起 HTTP 请求加载所需模块，Vite 只需拦截请求按需转译当前文件。",
    "explanation": "因此无论项目有多大，Vite 冷启动服务器的时间始终保持在几百毫秒以内。"
  },
  {
    "title": "Vite 依赖预构建底层高速引擎 esbuild",
    "story": "Vite 使用 Go 语言编写的超高速打包器预构建 node_modules 依赖，速度比纯 JS 工具快 10~100 倍，该工具叫什么？",
    "codeBefore": "const fastBundler = '",
    "codeAfter": "';\nconsole.log('Go 语言编写的极速转译器:', fastBundler);",
    "answer": ["esbuild"],
    "choices": ["esbuild", "babel", "webpack", "parcel"],
    "output": ">>> Go 语言编写的极速转译器: esbuild",
    "hint": "esbuild 不仅把 CommonJS 第三方库转换为 ESM，还把分散的几百个小文件合并为单个模块减少 HTTP 请求风暴。",
    "explanation": "生产环境打包时 Vite 默认使用 Rollup（或新一代 Rust 引擎 Rolldown）以获得更完善的 Tree-Shaking 与代码分包。"
  },
  {
    "title": "模块热替换 HMR 保留应用状态",
    "story": "修改 CSS 或组件代码后，无需整页刷新即可局部替换更新模块并保留当前表单输入或弹窗状态，这项技术缩写是什么？",
    "codeBefore": "const hmr = '",
    "codeAfter": "';\nconsole.log('局部无刷新更新技术缩写:', hmr);",
    "answer": ["HMR"],
    "choices": ["HMR", "SSR", "CSR", "CDN"],
    "output": ">>> 局部无刷新更新技术缩写: HMR",
    "hint": "HMR（Hot Module Replacement，模块热替换）让开发调试反馈循环缩短至毫秒级。",
    "explanation": "底层通过 import.meta.hot API 接收更新边界通知并替换旧模块实例。"
  },
  {
    "title": "环境变量安全暴露前缀 VITE_",
    "story": "为防止不小心把服务器数据库密码泄露到前端打包产物中，Vite 规定只有以什么前缀开头的环境变量才会暴露给客户端代码？",
    "codeBefore": "const prefix = '",
    "codeAfter": "';\nconsole.log('客户端安全环境变量前缀:', prefix);",
    "answer": ["VITE_"],
    "choices": ["VITE_", "PUBLIC_", "ENV_", "SECRET_"],
    "output": ">>> 客户端安全环境变量前缀: VITE_",
    "hint": "只有 VITE_ 开头的变量才能通过 import.meta.env.VITE_XXX 读取，其余变量仅在构建脚本中可见。",
    "explanation": "切勿将任何敏感私钥（如数据库密码、第三方支付私钥）加上 VITE_ 前缀。"
  },
  {
    "title": "源码映射文件 Source Map 定位报错",
    "story": "生产环境代码经过压缩混淆后变成一行乱码，生成哪一种映射文件可在调试时把压缩报错行号还原回原始 TS/JSX 源码位置？",
    "codeBefore": "const mapExt = '",
    "codeAfter": "';\nconsole.log('源码映射文件后缀:', mapExt);",
    "answer": [".map"],
    "choices": [".map", ".dts", ".min", ".lock"],
    "output": ">>> 源码映射文件后缀: .map",
    "hint": "Source Map（.js.map）记录了转换后代码与源代码之间的行列位置映射表。",
    "explanation": "安全最佳实践：构建生成的 .map 文件应上传至 Sentry 等错误监控平台，而不要直接公开部署在生产静态服务器上暴露源码。"
  },
  {
    "title": "文件指纹哈希内容缓存 Content Hash",
    "story": "构建产物文件名带有内容哈希（如 app.8f9d2a.js），文件内容不变时哈希不变可永久命中浏览器强缓存，一旦修改哈希立刻变化自动更新。",
    "codeBefore": "const cacheStrategy = '",
    "codeAfter": "';\nconsole.log('前端静态资源永久缓存核心机制:', cacheStrategy);",
    "answer": ["内容哈希"],
    "choices": ["内容哈希", "时间戳", "随机版本号", "禁用缓存"],
    "output": ">>> 前端静态资源永久缓存核心机制: 内容哈希",
    "hint": "配合服务器配置 Cache-Control: max-age=31536000, immutable 可实现极致加载速度。",
    "explanation": "只有入口 index.html 应设为 no-cache 协商缓存，确保用户总能拿到最新的哈希资源清单。"
  },
  {
    "title": "语法降级垫片 Polyfill 概念",
    "story": "为旧版浏览器补充原生尚未支持的新 API（如 Array.prototype.at 或 structuredClone）的兼容代码库统称为什么？",
    "codeBefore": "const compatTerm = '",
    "codeAfter": "';\nconsole.log('浏览器新特性兼容垫片:', compatTerm);",
    "answer": ["Polyfill"],
    "choices": ["Polyfill", "Minifier", "Linter", "Bundler"],
    "output": ">>> 浏览器新特性兼容垫片: Polyfill",
    "hint": "Polyfill（腻子/垫片）负责填平不同浏览器版本之间的 API 差异（代表库如 core-js）。",
    "explanation": "而新语法结构（如可选链 ?. 或箭头函数 =>）则由编译器（Babel / SWC）转译降级。"
  },
  {
    "title": "抽象语法树 AST 代码分析与转换",
    "story": "Babel、ESLint、Prettier 和 TypeScript 编译器在解析代码时，都会先把源码字符串解析成什么树形数据结构？",
    "codeBefore": "const treeAbbr = '",
    "codeAfter": "';\nconsole.log('编译器核心中间数据结构:', treeAbbr);",
    "answer": ["AST"],
    "choices": ["AST", "DOM", "BOM", "JSON"],
    "output": ">>> 编译器核心中间数据结构: AST",
    "hint": "AST（Abstract Syntax Tree，抽象语法树）以结构化节点表示变量声明、函数调用和表达式层级。",
    "explanation": "编译器工作三部曲：Parse（解析为 AST） -> Transform（遍历修改 AST） -> Generate（生成目标代码）。"
  },
  {
    "title": "开发服务器跨域代理 Proxy 配置",
    "story": "本地开发前端运行在 localhost:5173，后端接口在 localhost:8080，在 vite.config.js 中配置哪个字段转发 /api 请求解决开发期跨域？",
    "codeBefore": "const serverCfg = { ",
    "codeAfter": ": { '/api': 'http://localhost:8080' } };\nconsole.log(serverCfg.proxy['/api']);",
    "answer": ["proxy"],
    "choices": ["proxy", "cors", "rewrite", "alias"],
    "output": ">>> http://localhost:8080",
    "hint": "跨域限制（CORS）仅存在于浏览器之间，由本地 Vite Node 服务器代为转发请求给后端则不受浏览器同源策略限制。",
    "explanation": "设置 changeOrigin: true 还能自动修改请求头中的 Host 字段以匹配目标服务器。"
  },
  {
    "title": "路径别名配置 Alias 告别深层相对路径",
    "story": "配置 '@' 指向 '/src' 目录，让 import '@/utils/auth' 替代繁琐的 '../../../../utils/auth'。",
    "codeBefore": "const resolveCfg = { ",
    "codeAfter": ": { '@': '/src' } };\nconsole.log(resolveCfg.alias['@']);",
    "answer": ["alias"],
    "choices": ["alias", "paths", "root", "base"],
    "output": ">>> /src",
    "hint": "配置 vite.config.js 的 resolve.alias 后，记得同步在 tsconfig.json 的 compilerOptions.paths 中声明以获得 IDE 智能跳转。",
    "explanation": "清晰的绝对路径别名让跨目录重构移动文件变得轻松无比。"
  },

  // ================= 第三十七章：包管理、锁文件与 Monorepo 规范 =================
  {
    "title": "语义化版本符号 ^（插入符）规则",
    "story": "在 package.json 中写 \"^1.2.3\"，允许自动升级到兼容的最新次版本号或修订号（即 >=1.2.3 且 <2.0.0），绝不升级破坏性的主版本号。",
    "codeBefore": "const semverRange = '",
    "codeAfter": "1.2.3';\nconsole.log('允许次版本与修订号升级:', semverRange);",
    "answer": ["^"],
    "choices": ["^", "~", "*", "="],
    "output": ">>> 允许次版本与修订号升级: ^1.2.3",
    "hint": "波浪号 ~1.2.3 只允许升级修订号（1.2.x）；插入符 ^1.2.3 允许升级次版本号和修订号（1.x.x）。",
    "explanation": "语义化版本格式：主版本号(破坏性变更).次版本号(向下兼容新功能).修订号(向下兼容Bug修复)。"
  },
  {
    "title": "生产依赖与开发依赖区分 devDependencies",
    "story": "安装 TypeScript、Vitest、ESLint 等仅在开发和构建阶段使用的工具时，应安装到 package.json 的哪一个字段中？",
    "codeBefore": "const field = '",
    "codeAfter": "';\nconsole.log('仅开发构建期使用的依赖字段:', field);",
    "answer": ["devDependencies"],
    "choices": ["devDependencies", "dependencies", "peerDependencies", "optionalDependencies"],
    "output": ">>> 仅开发构建期使用的依赖字段: devDependencies",
    "hint": "使用 npm install -D eslint 或 pnpm add -D vitest 即可将其写入 devDependencies。",
    "explanation": "生产服务器部署时运行 npm install --omit=dev 可跳过开发依赖，大幅缩小容器体积。"
  },
  {
    "title": "锁文件 Lockfile 锁定依赖树",
    "story": "package-lock.json 或 pnpm-lock.yaml 记录了整个依赖树每个包的精确版本号与哈希校验值，必须提交到 Git 仓库以确保团队环境 100% 一致。",
    "codeBefore": "const ciCmd = 'npm ",
    "codeAfter": "';\nconsole.log('CI 环境严格按锁文件安装命令:', ciCmd);",
    "answer": ["ci"],
    "choices": ["ci", "install", "update", "audit"],
    "output": ">>> CI 环境严格按锁文件安装命令: npm ci",
    "hint": "在自动化构建流水线中运行 npm ci（Clean Install）比 npm install 更快，且若锁文件与 package.json 不一致会直接报错提醒。",
    "explanation": "切勿手动修改 lockfile，也不要把它放进 .gitignore。"
  },
  {
    "title": "新一代高速包管理器 pnpm 硬链接机制",
    "story": "pnpm 通过全局内容寻址存储（Content-Addressable Store）配合操作系统硬链接，让 100 个项目共享同一份依赖包，节省数十 GB 磁盘空间。",
    "codeBefore": "const pm = '",
    "codeAfter": "';\nconsole.log('解决幽灵依赖与磁盘冗余的包管理器:', pm);",
    "answer": ["pnpm"],
    "choices": ["pnpm", "npm", "bower", "grunt"],
    "output": ">>> 解决幽灵依赖与磁盘冗余的包管理器: pnpm",
    "hint": "pnpm 采用非扁平化的严格 node_modules 结构，彻底杜绝了未在 package.json 声明却能意外 import 的“幽灵依赖”隐患。",
    "explanation": "目前已广泛成为现代前端与 Monorepo 项目的首选包管理器。"
  },
  {
    "title": "对等依赖 peerDependencies 避免多实例冲突",
    "story": "编写 React 或 Vue 组件库插件时，把 react 声明在哪个依赖字段中，要求宿主项目自行提供统一版本的 React 实例？",
    "codeBefore": "const depField = '",
    "codeAfter": "';\nconsole.log('插件库声明宿主环境依赖字段:', depField);",
    "answer": ["peerDependencies"],
    "choices": ["peerDependencies", "dependencies", "devDependencies", "bundledDependencies"],
    "output": ">>> 插件库声明宿主环境依赖字段: peerDependencies",
    "hint": "如果组件库把 react 装进自己的 dependencies，会导致页面同时存在两份 React 实例，直接引发 Hooks 报错。",
    "explanation": "peerDependencies 明确声明“我需要宿主环境安装了兼容版本的某个核心库”。"
  },
  {
    "title": "Monorepo 多包工作区 Workspace",
    "story": "在一个 Git 仓库内同时管理 apps/web、apps/admin 和 packages/ui 共享组件库，通过 pnpm-workspace.yaml 声明工作区协议。",
    "codeBefore": "const wsProto = '",
    "codeAfter": ":*';\nconsole.log('Monorepo 内部包本地引用协议:', wsProto);",
    "answer": ["workspace"],
    "choices": ["workspace", "file", "link", "local"],
    "output": ">>> Monorepo 内部包本地引用协议: workspace:*",
    "hint": "在 package.json 中写 \"@myorg/ui\": \"workspace:*\" 会直接链接本地源码包，修改公共组件库实时生效。",
    "explanation": "发布到 npm 时，pnpm 会自动把 workspace:* 替换为当前真实的语义化版本号。"
  },
  {
    "title": "一次性执行远程 CLI 工具 npx / pnpm dlx",
    "story": "无需全局安装脚手架，使用 npx create-vite@latest 直接下载并运行最新版命令行工具。",
    "codeBefore": "const runner = '",
    "codeAfter": "';\nconsole.log('免全局安装临时运行包命令:', runner);",
    "answer": ["npx"],
    "choices": ["npx", "npm", "nvm", "node"],
    "output": ">>> 免全局安装临时运行包命令: npx",
    "hint": "npx 会优先查找本地项目的 ./node_modules/.bin/ 命令，找不到时再临时从仓库下载运行。",
    "explanation": "避免了全局环境里残留一堆过时脚手架工具。"
  },
  {
    "title": "开源软件许可证 MIT 宽松协议",
    "story": "只需保留原作者版权声明和许可声明即可自由用于商业闭源项目的最流行开源许可证是什么？",
    "codeBefore": "const license = '",
    "codeAfter": "';\nconsole.log('最宽松主流前端开源协议:', license);",
    "answer": ["MIT"],
    "choices": ["MIT", "GPL-3.0", "AGPL", "Proprietary"],
    "output": ">>> 最宽松主流前端开源协议: MIT",
    "hint": "React、Vue、Vite、Node.js 等绝大多数现代前端开源项目均采用 MIT 许可证。",
    "explanation": "注意 GPL 具有强传染性，商业闭源项目引入 GPL 协议依赖需格外谨慎。"
  },
  {
    "title": "Node.js 版本管理工具 nvm / fnm",
    "story": "在项目根目录放置 .nvmrc 文件指定 Node 版本号（如 22），团队成员切换目录时一键切换对应的 Node.js 运行时版本。",
    "codeBefore": "const rcFile = '",
    "codeAfter": "';\nconsole.log('项目 Node 版本锁定配置文件:', rcFile);",
    "answer": [".nvmrc"],
    "choices": [".nvmrc", ".npmrc", ".eslintrc", ".babelrc"],
    "output": ">>> 项目 Node 版本锁定配置文件: .nvmrc",
    "hint": "配合 fnm（Fast Node Manager）或 nvm，进入项目目录运行 nvm use 即可秒切版本。",
    "explanation": ".npmrc 则用于配置 npm/pnpm 的镜像源地址和严格对等依赖策略。"
  },
  {
    "title": "安全漏洞扫描审计 npm audit",
    "story": "定期运行 npm audit（或 pnpm audit）扫描项目依赖树中是否存在已知的 CVE 安全漏洞。",
    "codeBefore": "const cmd = 'npm ",
    "codeAfter": "';\nconsole.log('依赖安全漏洞扫描命令:', cmd);",
    "answer": ["audit"],
    "choices": ["audit", "doctor", "check", "scan"],
    "output": ">>> 依赖安全漏洞扫描命令: npm audit",
    "hint": "运行 npm audit --audit-level=high 可在 CI 流水线中拦截高危安全漏洞。",
    "explanation": "结合 GitHub Dependabot 还能自动创建升级修复安全漏洞的 Pull Request。"
  },

  // ================= 第三十八章：Vitest / Jest 单元测试与 Mock 实战 =================
  {
    "title": "测试套件分组 describe 与用例 test",
    "story": "使用 describe('模块名', () => { ... }) 将相关测试用例归类分组，内部使用 test() 或 it() 编写具体断言。",
    "codeBefore": "const suiteFn = '",
    "codeAfter": "';\nconsole.log('测试套件分组函数名:', suiteFn);",
    "answer": ["describe"],
    "choices": ["describe", "suite", "group", "context"],
    "output": ">>> 测试套件分组函数名: describe",
    "hint": "清晰的 describe 嵌套结构能让测试报告像一份可读的功能规格说明书。",
    "explanation": "Vitest 与 Jest 拥有几乎完全兼容的 API（describe、it、expect、vi/jest）。"
  },
  {
    "title": "基本值相等断言 toBe vs toEqual",
    "story": "比较两个对象或数组内部字段值是否深度相等时，必须使用 .toEqual()，而 .toBe() 仅比较引用地址是否同一对象。",
    "codeBefore": "const a = { hp: 100 }, b = { hp: 100 };\n// expect(a).toEqual(b) 通过，expect(a).toBe(b) 失败\nconsole.log('对象深度相等断言:', '",
    "codeAfter": "');",
    "answer": ["toEqual"],
    "choices": ["toEqual", "toBe", "toStrict", "toMatch"],
    "output": ">>> 对象深度相等断言: toEqual",
    "hint": ".toBe() 底层使用的是 Object.is() 严格引用比较，适合断言数字、字符串和布尔值。",
    "explanation": "断言对象或数组内容相等永远使用 .toEqual() 或更严格的 .toStrictEqual()。"
  },
  {
    "title": "断言函数抛出异常 toThrow",
    "story": "测试无效输入是否按预期抛出错误时，必须把函数调用包裹在箭头函数里传给 expect(() => fn()).toThrow()。",
    "codeBefore": "const matcher = '",
    "codeAfter": "';\nconsole.log('异常抛出断言匹配器:', matcher);",
    "answer": ["toThrow"],
    "choices": ["toThrow", "toCatch", "toError", "toReject"],
    "output": ">>> 异常抛出断言匹配器: toThrow",
    "hint": "如果直接写 expect(fn()).toThrow()，fn() 会在传给 expect 之前就提前崩溃导致测试失败。",
    "explanation": "测试异步 Promise 拒绝则使用 await expect(asyncFn()).rejects.toThrow('错误信息')。"
  },
  {
    "title": "创建间谍函数 vi.fn() 记录调用次数",
    "story": "使用 vi.fn()（Jest 中为 jest.fn()）创建一个 Mock 回调函数，测试事件触发后该回调是否被精确调用了一次。",
    "codeBefore": "let callCount = 0;\nconst mockFn = () => { callCount++; };\nmockFn();\nconsole.log('toHaveBeenCalledTimes:', ",
    "codeAfter": ");",
    "answer": ["callCount"],
    "choices": ["callCount", "0", "mockFn", "true"],
    "output": ">>> toHaveBeenCalledTimes: 1",
    "hint": "Mock 函数会自动记录每次调用的参数列表（mock.calls）和返回值。",
    "explanation": "通过 expect(callback).toHaveBeenCalledWith('参数1') 还能精确验证传参是否正确。"
  },
  {
    "title": "监听对象已有方法 vi.spyOn",
    "story": "使用 vi.spyOn(console, 'error') 监听对象原有方法的调用情况，同时保留或临时替换其实现。",
    "codeBefore": "const spyApi = 'vi.",
    "codeAfter": "(obj, \"method\")';\nconsole.log(spyApi);",
    "answer": ["spyOn"],
    "choices": ["spyOn", "mock", "watch", "stub"],
    "output": ">>> vi.spyOn(obj, \"method\")",
    "hint": "测试结束后调用 spy.mockRestore() 即可将方法恢复原状，避免污染后续测试用例。",
    "explanation": "在 vitest.config.ts 中配置 restoreMocks: true 可以自动在每个用例结束后清理所有 Spy。"
  },
  {
    "title": "测试生命周期钩子 beforeEach",
    "story": "在每个测试用例运行前自动重置测试数据状态，确保测试用例之间完全独立、互不干扰。",
    "codeBefore": "const hook = '",
    "codeAfter": "';\nconsole.log('每个用例执行前的初始化钩子:', hook);",
    "answer": ["beforeEach"],
    "choices": ["beforeEach", "beforeAll", "afterEach", "setup"],
    "output": ">>> 每个用例执行前的初始化钩子: beforeEach",
    "hint": "执行顺序：beforeAll -> (beforeEach -> test -> afterEach) 循环 -> afterAll。",
    "explanation": "测试用例之间保持隔离性（Isolation）是编写可靠单元测试的第一原则。"
  },
  {
    "title": "模拟虚拟时钟 vi.useFakeTimers",
    "story": "测试防抖（Debounce）或 60 秒倒计时组件时，启用虚拟时钟配合 vi.advanceTimersByTime(5000) 瞬间快进时间，无需真实干等 5 秒。",
    "codeBefore": "const timerApi = 'vi.",
    "codeAfter": "()';\nconsole.log('启用虚拟时钟加速定时器测试:', timerApi);",
    "answer": ["useFakeTimers"],
    "choices": ["useFakeTimers", "fastForward", "mockTime", "skipTimers"],
    "output": ">>> 启用虚拟时钟加速定时器测试: vi.useFakeTimers()",
    "hint": "虚拟时钟接管了 setTimeout、setInterval 和 Date.now()，让异步定时测试在几毫秒内确定性完成。",
    "explanation": "测试完记得调用 vi.useRealTimers() 恢复真实系统时钟。"
  },
  {
    "title": "测试金字塔模型分层比例",
    "story": "软件测试金字塔从底层到顶层依次为：单元测试（Unit） -> 集成测试（Integration） -> 哪一种模拟真实用户浏览器操作的顶层测试？",
    "codeBefore": "const topLayer = '",
    "codeAfter": " 测试';\nconsole.log('模拟真实浏览器全链路交互的测试:', topLayer);",
    "answer": ["E2E"],
    "choices": ["E2E", "Smoke", "Stress", "Static"],
    "output": ">>> 模拟真实浏览器全链路交互的测试: E2E 测试",
    "hint": "E2E（End-to-End，端到端测试，代表工具如 Playwright、Cypress）运行速度最慢但覆盖最真实。",
    "explanation": "健康的项目应拥有大量快速的单元测试、适量的集成测试和关键核心路径的 E2E 测试。"
  },
  {
    "title": "网络请求拦截模拟工具 MSW",
    "story": "使用 MSW（Mock Service Worker）在网络层拦截 fetch/axios 请求并返回模拟响应，无需入侵修改业务请求代码。",
    "codeBefore": "const tool = '",
    "codeAfter": "';\nconsole.log('基于 Service Worker 的无侵入 API 模拟库:', tool);",
    "answer": ["MSW"],
    "choices": ["MSW", "Axios", "Puppeteer", "Storybook"],
    "output": ">>> 基于 Service Worker 的无侵入 API 模拟库: MSW",
    "hint": "同一套 MSW Mock 规则既能在浏览器开发调试时复用，也能在 Vitest 单元测试中直接运行。",
    "explanation": "这是目前前端社区最推崇的接口 Mock 最佳实践。"
  },
  {
    "title": "代码测试覆盖率指标 Coverage",
    "story": "运行 vitest run --coverage 生成测试覆盖率报告，包含语句、分支（Branch）、函数和行覆盖率四大维度。",
    "codeBefore": "const flag = '--",
    "codeAfter": "';\nconsole.log('生成单元测试覆盖率报告参数:', flag);",
    "answer": ["coverage"],
    "choices": ["coverage", "report", "metrics", "audit"],
    "output": ">>> 生成单元测试覆盖率报告参数: --coverage",
    "hint": "核心工具函数和状态机建议保持 80% 以上的分支覆盖率，同时注意测试质量比单纯追求 100% 数字更重要。",
    "explanation": "现代 Vitest 默认使用 V8 引擎原生覆盖率收集器（@vitest/coverage-v8），速度极快。"
  },

  // ================= 第三十九章：DevTools 调试与内存泄漏排查 =================
  {
    "title": "代码断点关键字 debugger",
    "story": "在代码中直接写下 debugger; 语句，当浏览器开发者工具处于打开状态时，执行到该行会自动暂停进入断点调试。",
    "codeBefore": "const stmt = '",
    "codeAfter": ";';\nconsole.log('触发浏览器断点暂停的原生关键字:', stmt);",
    "answer": ["debugger"],
    "choices": ["debugger", "breakpoint", "pause", "halt"],
    "output": ">>> 触发浏览器断点暂停的原生关键字: debugger;",
    "hint": "在调试复杂闭包或异步回调时，写一行 debugger; 比在 Sources 面板里翻找文件打断点快得多。",
    "explanation": "提交代码前记得删除 debugger; 语句（ESLint 的 no-debugger 规则会自动帮你拦截）。"
  },
  {
    "title": "条件断点 Conditional Breakpoint",
    "story": "在循环 1000 次的代码行号上右键选择“Add conditional breakpoint”，输入条件 i === 999，让程序只在第 999 次迭代时才暂停。",
    "codeBefore": "const bpType = '",
    "codeAfter": "断点';\nconsole.log('高频循环精准定位 Bug 的调试利器:', bpType);",
    "answer": ["条件"],
    "choices": ["条件", "日志", "异常", "DOM"],
    "output": ">>> 高频循环精准定位 Bug 的调试利器: 条件断点",
    "hint": "还有“Logpoint（日志断点）”，无需修改源码和重新编译就能在运行到某行时自动打印变量值。",
    "explanation": "善用条件断点和日志断点能大幅减少满屏 console.log 的污染。"
  },
  {
    "title": "性能火焰图分析 Flame Chart",
    "story": "在 DevTools 的 Performance（性能）面板录制操作后，查看自上而下展示函数调用栈与耗时宽度的图表叫什么？",
    "codeBefore": "const chartName = '",
    "codeAfter": "图';\nconsole.log('定位长任务 CPU 瓶颈的可视化图表:', chartName);",
    "answer": ["火焰"],
    "choices": ["火焰", "饼状", "散点", "雷达"],
    "output": ">>> 定位长任务 CPU 瓶颈的可视化图表: 火焰图",
    "hint": "在火焰图（Flame Chart）中，横向宽度越宽的函数代表占用 CPU 执行时间越长，带有红色三角标记的超过 50ms 的任务即为长任务（Long Task）。",
    "explanation": "消除超过 50ms 的主线程长任务是提升页面交互响应速度（INP 指标）的关键。"
  },
  {
    "title": "堆内存快照对比 Heap Snapshot",
    "story": "排查单页应用内存泄漏时，在 Memory（内存）面板在操作前后各拍摄一张堆内存快照（Heap Snapshot），通过对比查看未被回收的残留对象。",
    "codeBefore": "const toolName = '",
    "codeAfter": "';\nconsole.log('排查 JS 内存泄漏的核心工具:', toolName);",
    "answer": ["Heap Snapshot"],
    "choices": ["Heap Snapshot", "Network Log", "Storage View", "CSS Overview"],
    "output": ">>> 排查 JS 内存泄漏的核心工具: Heap Snapshot",
    "hint": "常见四大内存泄漏元凶：意外的全局变量、未清理的定时器/事件监听器、脱离 DOM 树的游离节点引用（Detached DOM）、闭包持有超大数组。",
    "explanation": "在快照搜索框中搜索 'Detached' 可以一键找出已从页面移除却仍被 JS 变量引用的游离 DOM 节点。"
  },
  {
    "title": "表格化打印对象数组 console.table",
    "story": "调试包含多个对象的数组时，使用 console.table(users) 在控制台渲染出可排序的整齐数据表格。",
    "codeBefore": "const logApi = 'console.",
    "codeAfter": "(users)';\nconsole.log(logApi);",
    "answer": ["table"],
    "choices": ["table", "grid", "dir", "group"],
    "output": ">>> console.table(users)",
    "hint": "console.time('label') 与 console.timeEnd('label') 则可以成对测量代码块耗时。",
    "explanation": "还可以传入第二个参数列数组 console.table(users, ['id', 'name']) 只展示关心的列。"
  },
  {
    "title": "强制垃圾回收机制标记-清除算法",
    "story": "现代 V8 引擎垃圾回收器主要采用哪一种算法从根对象（GC Roots）出发标记可达对象并清除不可达内存？",
    "codeBefore": "const gcAlgo = '",
    "codeAfter": "';\nconsole.log('V8 垃圾回收核心算法:', gcAlgo);",
    "answer": ["标记-清除"],
    "choices": ["标记-清除", "引用计数", "冒泡排序", "贪心算法"],
    "output": ">>> V8 垃圾回收核心算法: 标记-清除",
    "hint": "早期 IE 曾使用“引用计数”导致循环引用无法回收；现代 V8 采用“标记-清除（Mark-Sweep）”+ 分代回收，两个孤立对象互相引用也能安全回收。",
    "explanation": "V8 将堆内存划分为新生代（存活时间短的对象，使用 Scavenge 算法极速清理）和老生代。"
  },
  {
    "title": "网络瀑布流分析 Waterfall",
    "story": "在 Network（网络）面板中，查看每个请求从 DNS 解析、TCP 建连、SSL 握手、TTFB 首字节等待到内容下载的时间条图叫什么？",
    "codeBefore": "const viewName = '",
    "codeAfter": "图';\nconsole.log('分析网络请求排队与延迟的时间图:', viewName);",
    "answer": ["瀑布"],
    "choices": ["瀑布", "甘特", "拓扑", "折线"],
    "output": ">>> 分析网络请求排队与延迟的时间图: 瀑布图",
    "hint": "TTFB（Time To First Byte）过长说明后端接口计算或数据库查询慢；Content Download 过长说明返回体积太大未开启 Gzip/Brotli 压缩。",
    "explanation": "如果出现长串阶梯状串行请求，应合并接口或使用 Promise.all 并发请求。"
  },
  {
    "title": "模拟弱网环境 Throttling",
    "story": "在 Network 面板顶部将网络状态从 No throttling 切换为 Slow 3G / 4G，测试弱网环境下骨架屏、加载态与超时重试是否健壮。",
    "codeBefore": "const feature = '",
    "codeAfter": "';\nconsole.log('模拟低速网络与低端 CPU 的测试功能:', feature);",
    "answer": ["Throttling"],
    "choices": ["Throttling", "Caching", "Blocking", "Proxying"],
    "output": ">>> 模拟低速网络与低端 CPU 的测试功能: Throttling",
    "hint": "在 Performance 面板中还可以开启 CPU 4x/6x slowdown 模拟低端手机运行性能。",
    "explanation": "在高速开发机上看不出的竞态条件（Race Condition）在弱网节流下往往立刻原形毕露。"
  },
  {
    "title": "保留跨页面跳转日志 Preserve log",
    "story": "调试表单提交或登录跳转瞬间一闪而过的报错时，勾选 Console 和 Network 面板的 Preserve log 选项保留页面刷新前的日志。",
    "codeBefore": "const option = '",
    "codeAfter": "';\nconsole.log('页面刷新跳转后保留调试日志选项:', option);",
    "answer": ["Preserve log"],
    "choices": ["Preserve log", "Disable cache", "Invert filter", "Group similar"],
    "output": ">>> 页面刷新跳转后保留调试日志选项: Preserve log",
    "hint": "勾选 Disable cache 则可以在打开 DevTools 期间禁用浏览器缓存，确保每次刷新都拉取最新资源。",
    "explanation": "排查 OAuth 登录重定向回调问题时 Preserve log 不可或缺。"
  },
  {
    "title": "终结对象回收注册表 FinalizationRegistry",
    "story": "ES2021 新增的 FinalizationRegistry 允许注册一个清理回调，当目标对象被垃圾回收器真正回收时自动执行通知。",
    "codeBefore": "const regName = '",
    "codeAfter": "';\nconsole.log('监听对象被垃圾回收事件的原生 API:', regName);",
    "answer": ["FinalizationRegistry"],
    "choices": ["FinalizationRegistry", "WeakRef", "GarbageCollector", "Destructor"],
    "output": ">>> 监听对象被垃圾回收事件的原生 API: FinalizationRegistry",
    "hint": "常与 WeakRef 配合使用，用于验证大对象是否真的被 GC 成功释放或清理关联的外部资源句柄。",
    "explanation": "注意垃圾回收时机由引擎自动决定，不应将关键业务逻辑依赖在回收回调上。"
  },

  // ================= 第四十章：Git 工作流、CI/CD 与四百关加冕 =================
  {
    "title": "约定式提交规范 Conventional Commits",
    "story": "规范化 Git 提交信息格式为 feat: 新增闯关地图、fix: 修复超时提示，其中表示修复缺陷的前缀是什么？",
    "codeBefore": "const commitMsg = '",
    "codeAfter": ": 修复沙箱异步输出捕获问题';\nconsole.log(commitMsg);",
    "answer": ["fix"],
    "choices": ["fix", "feat", "docs", "chore"],
    "output": ">>> fix: 修复沙箱异步输出捕获问题",
    "hint": "常见前缀：feat（新功能）、fix（修复Bug）、docs（文档）、refactor（重构）、perf（性能优化）、test（测试）、chore（构建杂务）。",
    "explanation": "规范的提交历史可让 semantic-release 等工具自动生成 CHANGELOG 更新日志并计算语义化版本号。"
  },
  {
    "title": "Git 本地提交钩子工具 Husky + lint-staged",
    "story": "在执行 git commit 前只针对本次暂存区（Staged）修改过的文件运行 ESLint 和 Prettier 检查，避免全量扫描耗时过长。",
    "codeBefore": "const stagedTool = '",
    "codeAfter": "';\nconsole.log('仅检查 Git 暂存区变更文件的工具:', stagedTool);",
    "answer": ["lint-staged"],
    "choices": ["lint-staged", "prettier", "webpack", "nodemon"],
    "output": ">>> 仅检查 Git 暂存区变更文件的工具: lint-staged",
    "hint": "搭配 Husky 绑定到 pre-commit 钩子，确保不规范的代码根本无法提交进仓库。",
    "explanation": "大幅提升团队代码审查（Code Review）效率，让审查者聚焦在业务逻辑而非缩进空格上。"
  },
  {
    "title": "CI 持续集成核心自动化检查门禁",
    "story": "每次发起 Pull Request 时，CI（Continuous Integration）流水线自动依次执行：安装依赖 -> 类型检查（tsc） -> 代码规范检查（lint） -> 单元测试 -> 构建验证。",
    "codeBefore": "const steps = ['install', 'typecheck', 'lint', '",
    "codeAfter": "', 'build'];\nconsole.log('CI 质量门禁核心步骤:', steps[3]);",
    "answer": ["test"],
    "choices": ["test", "deploy", "sleep", "format"],
    "output": ">>> CI 质量门禁核心步骤: test",
    "hint": "只有当全部质量门禁步骤均以退出码 0 通过时，才允许将代码合并到主分支。",
    "explanation": "CI 的核心价值是“尽早发现并拦截集成冲突与回归 Bug”。"
  },
  {
    "title": "GitHub Actions 缓存依赖加速构建",
    "story": "在 GitHub Actions 工作流中配置 actions/cache（或 setup-node 的 cache: 'pnpm'），复用依赖存储目录使构建时间缩短一半以上。",
    "codeBefore": "const setupCfg = { 'node-version': 22, ",
    "codeAfter": ": 'pnpm' };\nconsole.log('CI 自动缓存包管理器依赖:', setupCfg.cache);",
    "answer": ["cache"],
    "choices": ["cache", "store", "save", "zip"],
    "output": ">>> CI 自动缓存包管理器依赖: pnpm",
    "hint": "每次 CI 启动都是全新的临时虚拟机，缓存依赖下载目录能显著节省构建分钟数。",
    "explanation": "缓存键（Cache Key）通常绑定 pnpm-lock.yaml 的文件哈希值。"
  },
  {
    "title": "蓝绿部署与金丝雀灰度发布 Canary",
    "story": "新版本上线时先只放行 5% 的真实用户流量进入新版本观察错误率，确认稳定后再逐步扩大到 100%，这种发布策略叫什么？",
    "codeBefore": "const releaseStrategy = '",
    "codeAfter": "发布';\nconsole.log('渐进式小流量验证发布策略:', releaseStrategy);",
    "answer": ["金丝雀"],
    "choices": ["金丝雀", "停机", "全量", "覆盖"],
    "output": ">>> 渐进式小流量验证发布策略: 金丝雀发布",
    "hint": "金丝雀发布（Canary Release，又称灰度发布）能把潜在线上故障的影响范围控制在最小比例内。",
    "explanation": "蓝绿部署（Blue-Green Deployment）则是同时维护两套完整环境，通过切换负载均衡实现零停机切换与秒级回滚。"
  },
  {
    "title": "功能开关 Feature Flag 架构",
    "story": "将未完全开发完的新功能代码合并到主干，但通过远程配置开关控制是否对用户可见，实现“代码部署”与“功能发布”解耦。",
    "codeBefore": "const flags = { newBattleUI: false };\nconsole.log('新界面开关状态:', flags.",
    "codeAfter": ");",
    "answer": ["newBattleUI"],
    "choices": ["newBattleUI", "enabled", "debug", "prod"],
    "output": ">>> 新界面开关状态: false",
    "hint": "一旦上线后发现新功能存在严重 Bug，无需重新编译回滚代码，直接在配置中心关闭 Feature Flag 即可秒级降级。",
    "explanation": "主干开发（Trunk-Based Development）结合 Feature Flag 是高效能研发团队的核心实践。"
  },
  {
    "title": "使用 git bisect 二分查找定位引入 Bug 的提交",
    "story": "当发现某个功能在最近 100 个提交之间坏掉了，运行 git bisect start 配合好坏标记，仅需约 7 次二分检出即可精准锁定罪魁祸首提交。",
    "codeBefore": "const gitCmd = 'git ",
    "codeAfter": "';\nconsole.log('二分法排查历史 Bug 提交命令:', gitCmd);",
    "answer": ["bisect"],
    "choices": ["bisect", "blame", "log", "diff"],
    "output": ">>> 二分法排查历史 Bug 提交命令: git bisect",
    "hint": "git bisect run npm test 甚至可以全自动运行测试脚本，几秒钟内自动找出第一个导致测试失败的提交！",
    "explanation": "git blame 则是用来查看某一行代码最后是由谁在哪个提交中修改的。"
  },
  {
    "title": "生产环境严格禁用 console.log 清理",
    "story": "在 Vite / esbuild 生产构建配置中设置 drop: ['console', 'debugger']，自动剔除所有调试日志，防止泄漏敏感数据并减少内存持有。",
    "codeBefore": "const esbuildOpt = { ",
    "codeAfter": ": ['console', 'debugger'] };\nconsole.log('构建期自动剔除调试语句配置:', esbuildOpt.drop[0]);",
    "answer": ["drop"],
    "choices": ["drop", "remove", "strip", "clean"],
    "output": ">>> 构建期自动剔除调试语句配置: console",
    "hint": "保留在控制台的 console.log(大对象) 会导致浏览器一直持有该对象的引用而无法被垃圾回收。",
    "explanation": "生产环境只应保留必要的 console.error 或上报到专业监控平台。"
  },
  {
    "title": "Docker 多阶段构建前端静态镜像",
    "story": "第一阶段用 node:22-alpine 执行 pnpm build 生成 dist 静态文件，第二阶段仅把 dist 拷贝到极轻量的 nginx:alpine 镜像中对外提供服务。",
    "codeBefore": "const prodServer = '",
    "codeAfter": "';\nconsole.log('生产托管前端静态资源的轻量高性能服务器:', prodServer);",
    "answer": ["nginx"],
    "choices": ["nginx", "webpack", "vite", "nodemon"],
    "output": ">>> 生产托管前端静态资源的轻量高性能服务器: nginx",
    "hint": "多阶段构建最终生成的 Nginx 镜像体积仅约 20~30MB，且不包含任何源代码和 Node 依赖。",
    "explanation": "配合 try_files $uri $uri/ /index.html; 配置即可完美支持单页应用 HTML5 History 路由刷新。"
  },
  {
    "title": "四百关工程架构师巅峰加冕礼",
    "story": "🏆 震撼时刻！欢迎抵达第 400 关工程架构师巅峰王座！融合正则提取、Set 去重、ES2023 不可变排序 .toSorted() 与字符拼接，提炼出 'ENGINEERING_MASTER_400' 中所有不重复的大写字母并按字母表升序拼接，加冕为全栈工程架构师！",
    "codeBefore": "const title = 'ENGINEERING_MASTER_400';\nconst badge = [...new Set(title.match(/[A-Z]/g))].",
    "codeAfter": "().join('');\nconsole.log('四百关工程架构师徽章:', badge);",
    "answer": ["toSorted"],
    "choices": ["toSorted", "toReversed", "flat", "slice"],
    "output": ">>> 四百关工程架构师徽章: AEGIMNRST",
    "hint": "使用 .match(/[A-Z]/g) 提取大写字母，Set 去重后调用 .toSorted() 升序排列并用 .join('') 拼接。",
    "explanation": "🏆 史诗级通关！你已完整征服全部 40 章 · 400 道 JavaScript 闯关试炼！从基础语法、异步机制、TypeScript 类型体操、前端框架核心到现代工程化架构，你已拥有独当一面的资深架构师视野！"
  }
);
