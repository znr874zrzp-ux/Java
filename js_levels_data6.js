window.BUILTIN_JS_LEVELS_DATA.chapters.push(
  "第二十六章：界面操纵术（浏览器 DOM 核心与节点操作）",
  "第二十七章：神经反射弧（DOM 事件流、委托与观察器）",
  "第二十八章：秩序契约（TypeScript 基础与接口类型）",
  "第二十九章：泛型锻造炉（TypeScript 泛型与工具类型）",
  "第三十章：类型体操圣殿（TS 高级类型推断与三百关加冕）"
);

window.BUILTIN_JS_LEVELS_DATA.levels.push(
  // ================= 第二十六章：浏览器 DOM 核心与节点操作 =================
  {
    "title": "CSS 选择器查询单个元素 querySelector",
    "story": "使用 document.querySelector() 通过 CSS 选择器精准定位页面上第一个匹配的元素。",
    "codeBefore": "const api = 'document.",
    "codeAfter": "(\".hero-card\")';\nconsole.log(api);",
    "answer": ["querySelector"],
    "choices": ["querySelector", "getElement", "selectOne", "find"],
    "output": ">>> document.querySelector(\".hero-card\")",
    "hint": "querySelector() 返回第一个匹配的 Element 对象（找不到返回 null），querySelectorAll() 返回所有匹配的 NodeList。",
    "explanation": "它支持任意合法的 CSS 选择器（如 #id、.class、div > p[data-active]）。"
  },
  {
    "title": "安全设置纯文本内容 textContent",
    "story": "更新节点文本时，优先使用哪一个属性替代 innerHTML，既性能更快又能天然防御 XSS 脚本注入？",
    "codeBefore": "const el = { textContent: '' };\nel.",
    "codeAfter": " = '<b>勇者</b>';\nconsole.log(el.textContent);",
    "answer": ["textContent"],
    "choices": ["textContent", "innerHTML", "outerHTML", "value"],
    "output": ">>> <b>勇者</b>",
    "hint": "textContent 会把所有内容当成纯文本原样显示，不会解析执行其中的 HTML 标签。",
    "explanation": "这是防范恶意用户输入触发 XSS 跨站脚本攻击的第一道防线。"
  },
  {
    "title": "切换样式类名 classList.toggle",
    "story": "点击按钮开关深色模式时，使用 element.classList.toggle('dark') 自动添加或移除类名。",
    "codeBefore": "const classes = new Set();\nconst toggle = cls => classes.has(cls) ? classes.delete(cls) : classes.add(cls);\ntoggle('dark');\nconsole.log('classList.",
    "codeAfter": ":', classes.has('dark'));",
    "answer": ["toggle"],
    "choices": ["toggle", "switch", "flip", "change"],
    "output": ">>> classList.toggle: true",
    "hint": "classList 提供 .add()、.remove()、.toggle() 和 .contains() 四个核心方法。",
    "explanation": "比手动拼接字符串修改 el.className 更加安全优雅。"
  },
  {
    "title": "读取自定义数据属性 dataset",
    "story": "HTML 标签上写有 data-hero-id=\"42\"，在 JS 中通过 el.dataset.heroId 读取（自动转为驼峰命名）。",
    "codeBefore": "const el = { dataset: { heroId: '42' } };\nconsole.log(el.",
    "codeAfter": ".heroId);",
    "answer": ["dataset"],
    "choices": ["dataset", "data", "attrs", "props"],
    "output": ">>> 42",
    "hint": "所有以 data- 开头的自定义 HTML 属性都会自动映射收集到元素的 .dataset 对象中。",
    "explanation": "注意短横线命名（data-user-role）在 dataset 中会自动转换为小驼峰（dataset.userRole）。"
  },
  {
    "title": "批量插入节点文档碎片 DocumentFragment",
    "story": "循环创建 1000 个列表项时，先挂载到轻量容器 DocumentFragment 中再一次性插入 DOM，避免触发 1000 次页面重排。",
    "codeBefore": "const fragApi = 'document.create",
    "codeAfter": "()';\nconsole.log(fragApi);",
    "answer": ["DocumentFragment"],
    "choices": ["DocumentFragment", "ShadowRoot", "VirtualDOM", "NodeList"],
    "output": ">>> document.createDocumentFragment()",
    "hint": "DocumentFragment 存在于内存中而不属于主 DOM 树，插入后其子节点会一次性转移到目标容器中。",
    "explanation": "批量操作 DOM 时减少回流（Reflow）与重绘（Repaint）的核心优化手段。"
  },
  {
    "title": "现代精准插入位置 insertAdjacentHTML",
    "story": "使用 el.insertAdjacentHTML('beforeend', html) 在元素内部末尾追加 HTML 片段而不破坏已有子元素事件。",
    "codeBefore": "const pos = '",
    "codeAfter": "';\nconsole.log('内部末尾插入位置参数:', pos);",
    "answer": ["beforeend"],
    "choices": ["beforeend", "afterend", "beforebegin", "afterbegin"],
    "output": ">>> 内部末尾插入位置参数: beforeend",
    "hint": "四个位置：beforebegin（元素前）、afterbegin（内部开头）、beforeend（内部末尾）、afterend（元素后）。",
    "explanation": "直接写 el.innerHTML += '...' 会销毁并重建所有已有子元素，导致绑定的事件监听器全部丢失。"
  },
  {
    "title": "获取元素布局尺寸边界 getBoundingClientRect",
    "story": "调用 el.getBoundingClientRect() 获取元素相对于浏览器视口（Viewport）的 top、left、width、height 精确坐标。",
    "codeBefore": "const method = '",
    "codeAfter": "';\nconsole.log('获取视口精确几何矩形:', method);",
    "answer": ["getBoundingClientRect"],
    "choices": ["getBoundingClientRect", "getClientRect", "offsetRect", "getBounds"],
    "output": ">>> 获取视口精确几何矩形: getBoundingClientRect",
    "hint": "返回包含 top、right、bottom、left、width、height 的 DOMRect 对象。",
    "explanation": "广泛用于实现自定义悬浮提示框（Tooltip）定位、拖拽碰撞检测和吸顶导航。"
  },
  {
    "title": "向上查找最近匹配祖先元素 closest",
    "story": "在事件委托中，点击按钮内部的图标时，使用 e.target.closest('.btn') 向上精确找到按钮本身。",
    "codeBefore": "const api = 'e.target.",
    "codeAfter": "(\".btn\")';\nconsole.log(api);",
    "answer": ["closest"],
    "choices": ["closest", "parent", "findUp", "parents"],
    "output": ">>> e.target.closest(\".btn\")",
    "hint": ".closest(选择器) 从当前元素开始逐级向上遍历祖先节点，返回第一个匹配的元素（找不到返回 null）。",
    "explanation": "这是编写健壮事件委托处理器的黄金搭档。"
  },
  {
    "title": "克隆 DOM 节点 cloneNode(true)",
    "story": "调用 node.cloneNode(true) 深拷贝整个 DOM 子树（包含所有后代节点），传入 false 则只克隆外层空壳。",
    "codeBefore": "const deepFlag = ",
    "codeAfter": ";\nconsole.log('深克隆所有子节点参数:', deepFlag);",
    "answer": ["true"],
    "choices": ["true", "false", "1", "'deep'"],
    "output": ">>> 深克隆所有子节点参数: true",
    "hint": "cloneNode(true) 会复制节点及其全部后代，但不会复制通过 addEventListener 绑定的事件监听器。",
    "explanation": "配合 HTML <template> 标签克隆模板是高性能渲染列表的经典做法。"
  },
  {
    "title": "计算最终生效样式 getComputedStyle",
    "story": "使用 window.getComputedStyle(el) 获取元素经过 CSS 级联计算后的真实渲染样式（而非仅内联 style）。",
    "codeBefore": "const fnName = '",
    "codeAfter": "';\nconsole.log('读取最终计算样式 API:', fnName);",
    "answer": ["getComputedStyle"],
    "choices": ["getComputedStyle", "getStyle", "currentStyle", "styleMap"],
    "output": ">>> 读取最终计算样式 API: getComputedStyle",
    "hint": "el.style 只能读到写在 HTML 标签 style=\"...\" 里的内联样式，外部 CSS 文件样式必须用 getComputedStyle。",
    "explanation": "返回只读的 CSSStyleDeclaration 对象。"
  },

  // ================= 第二十七章：DOM 事件流、委托与观察器 =================
  {
    "title": "事件流三个阶段顺序",
    "story": "DOM 事件传播依次经历：捕获阶段（Capture） -> 目标阶段（Target） -> 哪一个最后阶段？",
    "codeBefore": "const phases = ['捕获阶段', '目标阶段', '",
    "codeAfter": "阶段'];\nconsole.log(phases.join(' -> '));",
    "answer": ["冒泡"],
    "choices": ["冒泡", "下沉", "穿透", "广播"],
    "output": ">>> 捕获阶段 -> 目标阶段 -> 冒泡阶段",
    "hint": "事件从最具体的子元素逐级向上传播到 document 根节点的阶段称为冒泡（Bubbling）。",
    "explanation": "addEventListener 默认在冒泡阶段触发，传入第三个参数 true 可改为在捕获阶段触发。"
  },
  {
    "title": "阻止默认浏览器行为 preventDefault",
    "story": "拦截表单提交或超链接跳转的默认刷新页面行为，调用事件对象的哪一个方法？",
    "codeBefore": "const call = 'e.",
    "codeAfter": "()';\nconsole.log('阻止默认行为:', call);",
    "answer": ["preventDefault"],
    "choices": ["preventDefault", "stopPropagation", "returnFalse", "cancel"],
    "output": ">>> 阻止默认行为: e.preventDefault()",
    "hint": "e.preventDefault() 阻止浏览器默认动作（如表单刷新、右键菜单），e.stopPropagation() 阻止事件继续向上冒泡。",
    "explanation": "单页应用（SPA）路由拦截点击链接时必须调用 e.preventDefault()。"
  },
  {
    "title": "事件委托核心原理 Event Delegation",
    "story": "给父容器 ul 绑定一个点击事件，利用冒泡机制统一处理上千个子 li 项点击，降低内存消耗并支持动态新增子项。",
    "codeBefore": "const pattern = '",
    "codeAfter": "';\nconsole.log('高性能列表事件绑定模式:', pattern);",
    "answer": ["事件委托"],
    "choices": ["事件委托", "事件捕获", "事件轮询", "事件降级"],
    "output": ">>> 高性能列表事件绑定模式: 事件委托",
    "hint": "事件委托（Event Delegation）又名事件代理，核心依赖事件冒泡与 e.target。",
    "explanation": "即使后续通过 JS 动态追加新的 <li> 节点，也无需重新绑定事件。"
  },
  {
    "title": "一次性事件监听器 { once: true }",
    "story": "在 addEventListener 第三个参数传入 { once: true }，让监听器触发一次后自动卸载销毁。",
    "codeBefore": "const options = { ",
    "codeAfter": ": true };\nconsole.log('自动销毁监听器选项:', options.once);",
    "answer": ["once"],
    "choices": ["once", "single", "capture", "passive"],
    "output": ">>> 自动销毁监听器选项: true",
    "hint": "省去了在回调函数内部手动调用 removeEventListener 的繁琐代码。",
    "explanation": "非常适合监听新手引导弹窗关闭或动画结束事件（transitionend）。"
  },
  {
    "title": "流畅滚动优化 { passive: true }",
    "story": "在 touchstart 或 wheel 滚动事件中设置 { passive: true }，告诉浏览器不会调用 preventDefault()，使页面滚动丝滑不卡顿。",
    "codeBefore": "const scrollOpt = { ",
    "codeAfter": ": true };\nconsole.log('滚动性能优化选项:', scrollOpt.passive);",
    "answer": ["passive"],
    "choices": ["passive", "once", "capture", "smooth"],
    "output": ">>> 滚动性能优化选项: true",
    "hint": "浏览器无需等待 JS 事件回调执行完毕即可立即合成滚动帧，大幅降低滚动延迟。",
    "explanation": "现代 Chrome 和 Edge 已默认将 document 上的 touch/wheel 事件设为 passive: true。"
  },
  {
    "title": "派发自定义事件 CustomEvent",
    "story": "使用 new CustomEvent('hero:levelup', { detail: { lv: 10 } }) 创建携带自定义载荷数据的事件。",
    "codeBefore": "const ev = new ",
    "codeAfter": "('levelup', { detail: { lv: 10 } });\nconsole.log(ev.type, ev.detail.lv);",
    "answer": ["CustomEvent"],
    "choices": ["CustomEvent", "Event", "MessageEvent", "SignalEvent"],
    "output": ">>> levelup 10",
    "hint": "CustomEvent 必须通过 detail 属性传递自定义数据对象。",
    "explanation": "在微前端或跨组件通信中，原生 CustomEvent 是零依赖解耦利器。"
  },
  {
    "title": "交叉观察器 IntersectionObserver",
    "story": "实现图片懒加载与无限滚动列表时，使用哪个高性能原生观察器监测元素是否进入视口？",
    "codeBefore": "const observerName = '",
    "codeAfter": "';\nconsole.log('视口可见性观察器:', observerName);",
    "answer": ["IntersectionObserver"],
    "choices": ["IntersectionObserver", "ResizeObserver", "MutationObserver", "ScrollObserver"],
    "output": ">>> 视口可见性观察器: IntersectionObserver",
    "hint": "相比监听 scroll 事件反复调用 getBoundingClientRect()，IntersectionObserver 由浏览器异步调度且零卡顿。",
    "explanation": "通过回调参数 entry.isIntersecting 即可判断元素是否进入可视区域。"
  },
  {
    "title": "DOM 变化观察器 MutationObserver",
    "story": "使用哪个观察器异步监听 DOM 树节点的增删、属性修改或文本内容变化？",
    "codeBefore": "const observerName = '",
    "codeAfter": "';\nconsole.log('DOM 变更观察器:', observerName);",
    "answer": ["MutationObserver"],
    "choices": ["MutationObserver", "IntersectionObserver", "ResizeObserver", "ChangeObserver"],
    "output": ">>> DOM 变更观察器: MutationObserver",
    "hint": "MutationObserver 会在微任务队列中批量汇总所有 DOM 变动通知，性能远超已废弃的 MutationEvents。",
    "explanation": "Vue 的 $nextTick 早期降级方案以及浏览器插件监测网页动态渲染均依赖它。"
  },
  {
    "title": "尺寸变化观察器 ResizeObserver",
    "story": "当响应式图表容器（而非整个 window 窗口）宽高发生变化时，使用哪个观察器精准自适应重绘？",
    "codeBefore": "const observerName = '",
    "codeAfter": "';\nconsole.log('元素尺寸观察器:', observerName);",
    "answer": ["ResizeObserver"],
    "choices": ["ResizeObserver", "IntersectionObserver", "MutationObserver", "WindowObserver"],
    "output": ">>> 元素尺寸观察器: ResizeObserver",
    "hint": "window.resize 只能监听整个浏览器窗口变化，侧边栏折叠导致的容器缩放必须用 ResizeObserver。",
    "explanation": "ECharts、Monaco Editor 等组件自适应容器大小均采用此 API。"
  },
  {
    "title": "浏览器渲染帧动画 requestAnimationFrame",
    "story": "编写 60fps/120fps 丝滑游戏循环时，使用哪一个 API 让动画更新与显示器刷新率精准同步？",
    "codeBefore": "const rafApi = '",
    "codeAfter": "';\nconsole.log('屏幕刷新率同步动画 API:', rafApi);",
    "answer": ["requestAnimationFrame"],
    "choices": ["requestAnimationFrame", "setTimeout", "setInterval", "queueMicrotask"],
    "output": ">>> 屏幕刷新率同步动画 API: requestAnimationFrame",
    "hint": "requestAnimationFrame（简称 rAF）在浏览器下一次重绘前执行，且在后台隐藏标签页时自动暂停省电。",
    "explanation": "相比 setInterval 固定毫秒数容易掉帧撕裂，rAF 是网页游戏与流畅动画的唯一标准。"
  },

  // ================= 第二十八章：TypeScript 基础与接口类型 =================
  {
    "title": "TypeScript 基础类型注解冒号 :",
    "story": "在 TypeScript 中，使用冒号为变量标注静态类型（如 let hp: number = 100）。",
    "codeBefore": "const tsCode = 'let hp",
    "codeAfter": " number = 100;';\nconsole.log(tsCode);",
    "answer": [":"],
    "choices": [":", "->", "as", "="],
    "output": ">>> let hp: number = 100;",
    "hint": "TypeScript 是 JavaScript 的超集，编译后所有类型注解都会被擦除为纯 JS 运行。",
    "explanation": "基本原始类型包括 number、string、boolean、null、undefined、symbol 和 bigint。"
  },
  {
    "title": "联合类型运算符 |",
    "story": "定义玩家 ID 既可以是数字 number 也可以是字符串 string（Union Type）。",
    "codeBefore": "const tsType = 'type PlayerId = number ",
    "codeAfter": " string;';\nconsole.log(tsType);",
    "answer": ["|"],
    "choices": ["|", "&", "||", "+"],
    "output": ">>> type PlayerId = number | string;",
    "hint": "竖线 | 在 TS 类型系统中表示联合类型（或关系）。",
    "explanation": "使用联合类型值前，通常需要通过 typeof 进行类型收窄（Type Narrowing）。"
  },
  {
    "title": "交叉类型运算符 &",
    "story": "使用与号 & 将基础属性类型和装备加成类型合并为拥有全部属性的新类型（Intersection Type）。",
    "codeBefore": "const tsType = 'type FullHero = BaseStats ",
    "codeAfter": " GearBonus;';\nconsole.log(tsType);",
    "answer": ["&"],
    "choices": ["&", "|", "+", "&&"],
    "output": ">>> type FullHero = BaseStats & GearBonus;",
    "hint": "交叉类型 A & B 要求值同时满足 A 和 B 的所有属性契约。",
    "explanation": "常用于组合多个 Mixin 对象类型或扩展接口属性。"
  },
  {
    "title": "安全未知类型 unknown vs any",
    "story": "接收外部接口返回的未知数据时，优先使用哪个比 any 更安全的顶层类型（使用前必须先做类型校验）？",
    "codeBefore": "const safeTopType = '",
    "codeAfter": "';\nconsole.log('类型安全的未知类型:', safeTopType);",
    "answer": ["unknown"],
    "choices": ["unknown", "any", "never", "void"],
    "output": ">>> 类型安全的未知类型: unknown",
    "hint": "any 会彻底关闭类型检查（病毒式传染），而 unknown 强制你在调用属性前先进行 typeof 或 instanceof 收窄。",
    "explanation": "工程规范中通常配置 ESLint 规则禁止滥用 any，推荐用 unknown。"
  },
  {
    "title": "永不返回类型 never",
    "story": "一个永远抛出异常或包含死循环、永远无法正常执行到终点的函数，其返回值类型标注为什么？",
    "codeBefore": "const bottomType = '",
    "codeAfter": "';\nconsole.log('永不返回函数类型:', bottomType);",
    "answer": ["never"],
    "choices": ["never", "void", "null", "undefined"],
    "output": ">>> 永不返回函数类型: never",
    "hint": "void 表示函数正常结束但没有返回值（返回 undefined）；never 表示函数永远不会正常结束。",
    "explanation": "never 在联合类型穷尽性检查（Exhaustiveness Checking）中非常有用。"
  },
  {
    "title": "接口可选属性修饰符 ?",
    "story": "在 interface Hero 中，使用问号 ? 标注 guild（公会名）为可选属性，允许省略不填。",
    "codeBefore": "const iface = 'interface Hero { name: string; guild",
    "codeAfter": ": string; }';\nconsole.log(iface);",
    "answer": ["?"],
    "choices": ["?", "!", "*", "~"],
    "output": ">>> interface Hero { name: string; guild?: string; }",
    "hint": "属性名后加问号 prop?: Type 等价于 prop?: Type | undefined。",
    "explanation": "读取可选属性时配合可选链 hero.guild?.toUpperCase() 完美契合。"
  },
  {
    "title": "只读属性修饰符 readonly",
    "story": "在接口字段前加上 readonly 关键字，禁止创建后修改勇者的出生 UID。",
    "codeBefore": "const iface = 'interface Hero { ",
    "codeAfter": " uid: number; }';\nconsole.log(iface);",
    "answer": ["readonly"],
    "choices": ["readonly", "const", "final", "static"],
    "output": ">>> interface Hero { readonly uid: number; }",
    "hint": "readonly 会在编译阶段拦截任何对 uid 的重新赋值操作。",
    "explanation": "还可以使用 readonly string[] 或 ReadonlyArray<string> 创建只读数组类型。"
  },
  {
    "title": "自定义类型守卫谓词 is",
    "story": "编写类型守卫函数 function isMage(h: Hero): h is Mage，在返回 true 的分支中自动收窄类型。",
    "codeBefore": "const guard = 'function isMage(h: Hero): h ",
    "codeAfter": " Mage { return \"mp\" in h; }';\nconsole.log(guard.includes(' is '));",
    "answer": ["is"],
    "choices": ["is", "as", "extends", "typeof"],
    "output": ">>> true",
    "hint": "返回值标注 参数名 is 目标类型 称为用户自定义类型谓词（Type Predicate）。",
    "explanation": "在过滤数组 arr.filter(isMage) 时，TS 也能自动推断出过滤后数组为 Mage[] 类型。"
  },
  {
    "title": "常量断言 as const",
    "story": "在对象或数组字面量后加上 as const，将所有属性递归锁定为最精确的只读字面量类型。",
    "codeBefore": "const assertion = 'const ROLES = [\"战\", \"法\"] ",
    "codeAfter": " const;';\nconsole.log(assertion);",
    "answer": ["as"],
    "choices": ["as", "is", "to", "for"],
    "output": ">>> const ROLES = [\"战\", \"法\"] as const;",
    "hint": "不加 as const 时 ROLES 类型是宽泛的 string[]；加上后变为精确只读元组 readonly [\"战\", \"法\"]。",
    "explanation": "配合 typeof ROLES[number] 可以直接从常量数组自动派生出联合类型 '战' | '法'。"
  },
  {
    "title": "满足契约运算符 satisfies",
    "story": "使用 TS 4.9 引入的 satisfies 运算符，既校验对象符合 Config 类型，又保留每个字段推算出的最精确具体类型。",
    "codeBefore": "const kw = '",
    "codeAfter": "';\nconsole.log('TS 4.9 精确类型校验运算符:', kw);",
    "answer": ["satisfies"],
    "choices": ["satisfies", "implements", "extends", "as"],
    "output": ">>> TS 4.9 精确类型校验运算符: satisfies",
    "hint": "使用 as 强转会掩盖缺失字段错误，而 satisfies 既做严格检查又不丢失字面量类型推导。",
    "explanation": "在编写主题配色表和路由配置对象时非常实用。"
  },

  // ================= 第二十九章：TypeScript 泛型与内置工具类型 =================
  {
    "title": "泛型函数类型参数 <T>",
    "story": "编写通用身份函数 function identity<T>(arg: T): T，让输入类型与输出类型自动保持一致。",
    "codeBefore": "const fnSig = 'function identity",
    "codeAfter": "(arg: T): T { return arg; }';\nconsole.log(fnSig);",
    "answer": ["<T>"],
    "choices": ["<T>", "[T]", "(T)", "{T}"],
    "output": ">>> function identity<T>(arg: T): T { return arg; }",
    "hint": "泛型（Generics）相当于类型层面的变量，尖括号 <T> 捕获调用时传入的具体类型。",
    "explanation": "调用 identity(42) 时 T 自动推断为 number，调用 identity('hi') 时自动推断为 string。"
  },
  {
    "title": "泛型约束关键字 extends",
    "story": "使用 <T extends { length: number }> 约束泛型 T 必须拥有 length 属性。",
    "codeBefore": "const constraint = 'function logLen<T ",
    "codeAfter": " { length: number }>(x: T) {}';\nconsole.log(constraint);",
    "answer": ["extends"],
    "choices": ["extends", "implements", "is", "in"],
    "output": ">>> function logLen<T extends { length: number }>(x: T) {}",
    "hint": "在泛型尖括号中，extends 表示“必须满足右侧类型结构的子集约束”。",
    "explanation": "这样就可以安全地传入 string、Array 或自定义带 length 的对象，同时拒绝传入 number。"
  },
  {
    "title": "全可选工具类型 Partial<T>",
    "story": "在更新用户资料接口 updateHero(id, patch) 中，使用哪个内置工具类型把 Hero 的所有属性变为可选？",
    "codeBefore": "const utilType = '",
    "codeAfter": "<Hero>';\nconsole.log('全部属性变可选:', utilType);",
    "answer": ["Partial"],
    "choices": ["Partial", "Required", "Optional", "Pick"],
    "output": ">>> Partial<Hero>",
    "hint": "Partial<T> 将 T 的所有属性加上 ? 变为可选，反义词 Required<T> 则把所有可选属性变为必填。",
    "explanation": "非常适合局部更新（PATCH）接口的入参类型定义。"
  },
  {
    "title": "挑选指定属性 Pick<T, K>",
    "story": "从完整的 User 接口中只挑选出 'id' 和 'name' 两个字段组成精简卡片类型。",
    "codeBefore": "const cardType = '",
    "codeAfter": "<User, \"id\" | \"name\">';\nconsole.log(cardType);",
    "answer": ["Pick"],
    "choices": ["Pick", "Omit", "Extract", "Select"],
    "output": ">>> Pick<User, \"id\" | \"name\">",
    "hint": "Pick<源类型, 保留的键联合> 从对象类型中挑选指定子集。",
    "explanation": "当接口只需要展示少数几个摘要字段时非常干净。"
  },
  {
    "title": "剔除敏感属性 Omit<T, K>",
    "story": "从 User 类型中剔除 'password' 密码字段，生成安全返回给前端的 PublicUser 类型。",
    "codeBefore": "const safeUser = '",
    "codeAfter": "<User, \"password\">';\nconsole.log(safeUser);",
    "answer": ["Omit"],
    "choices": ["Omit", "Pick", "Exclude", "Drop"],
    "output": ">>> Omit<User, \"password\">",
    "hint": "Omit<源类型, 排除的键联合> 与 Pick 正好相反，用于排除不需要的字段。",
    "explanation": "在创建表单类型 Omit<Hero, 'id' | 'createdAt'> 时也极为常用。"
  },
  {
    "title": "键值映射字典类型 Record<K, V>",
    "story": "使用 Record<Role, number> 定义键为职业枚举、值为基础攻击力的映射字典类型。",
    "codeBefore": "const mapType = '",
    "codeAfter": "<\"warrior\" | \"mage\", number>';\nconsole.log(mapType);",
    "answer": ["Record"],
    "choices": ["Record", "Map", "Dict", "Object"],
    "output": ">>> Record<\"warrior\" | \"mage\", number>",
    "hint": "Record<Keys, Type> 会强制要求对象包含 Keys 联合类型中的每一个键，漏写任何职业都会编译报错。",
    "explanation": "比宽泛的 { [key: string]: number } 拥有更强的完备性检查。"
  },
  {
    "title": "提取函数返回值类型 ReturnType<T>",
    "story": "无需重复手写接口，使用 ReturnType<typeof createStore> 自动提取工厂函数的返回值类型。",
    "codeBefore": "const stateType = 'type State = ",
    "codeAfter": "<typeof createStore>;';\nconsole.log(stateType);",
    "answer": ["ReturnType"],
    "choices": ["ReturnType", "Parameters", "InstanceType", "ResultType"],
    "output": ">>> type State = ReturnType<typeof createStore>;",
    "hint": "ReturnType<函数类型> 提取返回值类型；Parameters<函数类型> 则提取参数列表元组类型。",
    "explanation": "注意必须先用 typeof 把值层面的函数转为类型层面的函数签名再传入。"
  },
  {
    "title": "提取异步解包类型 Awaited<T>",
    "story": "使用 TS 4.5 内置的 Awaited<Promise<string>> 自动递归解包出 Promise 内部的真实结果类型 string。",
    "codeBefore": "const unwrapped = '",
    "codeAfter": "<Promise<Hero[]>>';\nconsole.log(unwrapped);",
    "answer": ["Awaited"],
    "choices": ["Awaited", "Unwrap", "ResolveType", "PromiseType"],
    "output": ">>> Awaited<Promise<Hero[]>>",
    "hint": "常与 ReturnType 组合写 Awaited<ReturnType<typeof fetchHero>> 获取异步接口的最终数据类型。",
    "explanation": "即使嵌套多层 Promise<Promise<number>> 也能一层层彻底解包。"
  },
  {
    "title": "联合类型差集 Exclude<T, U>",
    "story": "从联合类型 'a' | 'b' | 'c' 中排除 'a'，使用哪个作用于联合类型的内置工具类型？",
    "codeBefore": "const subUnion = '",
    "codeAfter": "<\"a\" | \"b\" | \"c\", \"a\">';\nconsole.log(subUnion);",
    "answer": ["Exclude"],
    "choices": ["Exclude", "Omit", "Extract", "Pick"],
    "output": ">>> Exclude<\"a\" | \"b\" | \"c\", \"a\">",
    "hint": "记忆区分：Omit 剔除“对象属性”，Exclude 剔除“联合类型成员”；Extract 则提取联合类型交集。",
    "explanation": "NonNullable<T> 底层就是通过 Exclude<T, null | undefined> 实现的。"
  },
  {
    "title": "键名提取运算符 keyof",
    "story": "使用 keyof Hero 获取 Hero 接口所有属性名组成的字符串字面量联合类型。",
    "codeBefore": "const keyOp = 'type HeroKeys = ",
    "codeAfter": " Hero;';\nconsole.log(keyOp);",
    "answer": ["keyof"],
    "choices": ["keyof", "typeof", "in", "keys"],
    "output": ">>> type HeroKeys = keyof Hero;",
    "hint": "编写通用属性读取函数 function getProp<T, K extends keyof T>(obj: T, key: K) 时必用 keyof。",
    "explanation": "它能确保传入的 key 字符串严格受限于对象真实存在的属性名。"
  },

  // ================= 第三十章：TS 高级类型推断与三百关加冕 =================
  {
    "title": "类型层面条件判断 T extends U ? X : Y",
    "story": "条件类型（Conditional Types）使用三元表达式根据类型关系动态计算输出类型。",
    "codeBefore": "const condType = 'type IsString<T> = T ",
    "codeAfter": " string ? true : false;';\nconsole.log(condType);",
    "answer": ["extends"],
    "choices": ["extends", "is", "===", "instanceof"],
    "output": ">>> type IsString<T> = T extends string ? true : false;",
    "hint": "条件类型永远采用 T extends U ? 真分支类型 : 假分支类型 语法。",
    "explanation": "当 T 是裸类型参数且传入联合类型时，条件类型还会自动触发分布式计算（Distributive Conditional Types）。"
  },
  {
    "title": "条件类型内部推断关键字 infer",
    "story": "在条件类型中声明待推断的局部变量 R，例如 T extends (...args: any[]) => infer R ? R : never。",
    "codeBefore": "const myReturn = 'type MyReturn<T> = T extends (...a: any[]) => ",
    "codeAfter": " R ? R : never;';\nconsole.log(myReturn);",
    "answer": ["infer"],
    "choices": ["infer", "typeof", "keyof", "extract"],
    "output": ">>> type MyReturn<T> = T extends (...a: any[]) => infer R ? R : never;",
    "hint": "infer 只能在条件类型的 extends 子句中使用，相当于在类型模式匹配中挖一个占位坑位。",
    "explanation": "这正是 TypeScript 官方内置 ReturnType<T> 的真实源码实现！"
  },
  {
    "title": "映射类型遍历键名 [K in keyof T]",
    "story": "手写 Readonly<T> 源码：使用映射类型遍历 T 的每一个键 K 并加上 readonly 修饰。",
    "codeBefore": "const mapped = 'type MyReadonly<T> = { readonly [K ",
    "codeAfter": " keyof T]: T[K] };';\nconsole.log(mapped);",
    "answer": ["in"],
    "choices": ["in", "of", "extends", "is"],
    "output": ">>> type MyReadonly<T> = { readonly [K in keyof T]: T[K] };",
    "hint": "映射类型（Mapped Types）使用 [K in 联合类型] 批量生成对象属性。",
    "explanation": "通过 -readonly 或 -? 还可以批量移除原属性上的只读或可选修饰符。"
  },
  {
    "title": "模板字面量类型组合",
    "story": "使用反引号模板字面量类型将事件名与 'on' 前缀自动拼接为 'onClick' | 'onHover'。",
    "codeBefore": "const tplType = 'type Handler = `on",
    "codeAfter": "`;';\nconsole.log(tplType);",
    "answer": ["${Capitalize<EventName>}"],
    "choices": ["${Capitalize<EventName>}", "{EventName}", "$EventName", "[EventName]"],
    "output": ">>> type Handler = `on${Capitalize<EventName>}`;",
    "hint": "TS 内置了 Uppercase、Lowercase、Capitalize（首字母大写）和 Uncapitalize 四个字符串类型体操工具。",
    "explanation": "传入联合类型时，模板字面量类型会自动执行笛卡尔积组合生成所有合法事件处理器名称。"
  },
  {
    "title": "可辨识联合类型 Discriminated Union",
    "story": "给不同动作对象设置共同的字面量标签字段 kind: 'attack' | 'heal'，在 switch(action.kind) 中实现完美类型收窄。",
    "codeBefore": "const pattern = '",
    "codeAfter": "';\nconsole.log('Redux Action 与状态机核心模式:', pattern);",
    "answer": ["可辨识联合类型"],
    "choices": ["可辨识联合类型", "交叉类型", "类型断言", "类型擦除"],
    "output": ">>> Redux Action 与状态机核心模式: 可辨识联合类型",
    "hint": "每个分支对象都有一个同名但取值不同的字面量字段（如 type 或 kind）作为“判别式”。",
    "explanation": "在对应 case 分支中，TS 会自动解锁该分支专属的属性提示而绝不会误报属性不存在。"
  },
  {
    "title": "映射类型键名重映射 as",
    "story": "在 TS 4.1+ 映射类型中，使用 [K in keyof T as `get${Capitalize<string & K>}`] 批量生成 Getter 方法名。",
    "codeBefore": "const remap = 'type Getters<T> = { [K in keyof T ",
    "codeAfter": " `get${string & K}`]: () => T[K] };';\nconsole.log(remap.includes(' as '));",
    "answer": ["as"],
    "choices": ["as", "to", "is", "=>"],
    "output": ">>> true",
    "hint": "键名重映射（Key Remapping）在映射方括号内部使用 as 子句转换键名，返回 never 时还能直接过滤掉该属性。",
    "explanation": "这是高阶类型体操中转换 API 字段命名风格（如蛇形转驼峰）的终极武器。"
  },
  {
    "title": "递归类型定义 DeepReadonly",
    "story": "类型别名内部允许引用自身，实现深度递归只读类型 DeepReadonly<T>。",
    "codeBefore": "const deep = 'type DeepReadonly<T> = { readonly [K in keyof T]: T[K] extends object ? ",
    "codeAfter": "<T[K]> : T[K] };';\nconsole.log(deep.includes('DeepReadonly<T[K]>'));",
    "answer": ["DeepReadonly"],
    "choices": ["DeepReadonly", "Readonly", "Partial", "Record"],
    "output": ">>> true",
    "hint": "当属性值 T[K] 依然是对象时，递归调用 DeepReadonly<T[K]> 继续深入锁定。",
    "explanation": "类似地，递归类型还可用于实现 DeepPartial、嵌套路径提示（Paths<T>）等高级库类型。"
  },
  {
    "title": "数组元素类型提取 T[number]",
    "story": "使用索引访问类型 ItemList[number] 一行提取数组或元组中所有元素的联合类型。",
    "codeBefore": "const elemType = 'type Item = string[]",
    "codeAfter": ";';\nconsole.log(elemType);",
    "answer": ["[number]"],
    "choices": ["[number]", "[0]", ".element", "<T>"],
    "output": ">>> type Item = string[][number];",
    "hint": "因为数组和元组是用数字索引访问的，所以 T[number] 就能取出所有位置元素的类型。",
    "explanation": "在推导状态机配置或表格列定义数组中极为简洁高效。"
  },
  {
    "title": "结构化类型系统（鸭子类型）",
    "story": "TypeScript 采用结构化类型系统（Structural Typing）：只要两个类型内部属性结构兼容，即使类名不同也可互相赋值。",
    "codeBefore": "const system = '",
    "codeAfter": "类型系统';\nconsole.log('TS 类型兼容性原则:', system);",
    "answer": ["结构化"],
    "choices": ["结构化", "名义化", "动态化", "弱类型"],
    "output": ">>> TS 类型兼容性原则: 结构化类型系统",
    "hint": "Java/C# 采用名义化类型（Nominal Typing，类名不同即不兼容），而 TS 关注的是对象“长什么样”。",
    "explanation": "如果需要模拟名义化类型防止 userId 和 orderId 混传，可通过交叉私有品牌字段（Brand Type）实现。"
  },
  {
    "title": "三百关传奇全栈宗师终极加冕",
    "story": "🌌 史诗终章！欢迎抵达第 300 关传奇全栈宗师巅峰圣殿！融合正则表达式提取、Set 去重、ES2023 不可变排序 .toSorted()、数组反转 .toReversed() 与字符拼接，从 'TYPESCRIPT_MASTER_300' 中提炼所有不重复的大写字母并按字母表逆序拼接，加冕为全栈传奇宗师！",
    "codeBefore": "const crest = 'TYPESCRIPT_MASTER_300';\nconst seal = [...new Set(crest.match(/[A-Z]/g))].toSorted().",
    "codeAfter": "().join('');\nconsole.log('传奇全栈宗师圣印:', seal);",
    "answer": ["toReversed"],
    "choices": ["toReversed", "toSorted", "flat", "slice"],
    "output": ">>> 传奇全栈宗师圣印: TSRPMIECA",
    "hint": "先用 .toSorted() 升序排列字母，再用 ES2023 的不可变反转方法 .toReversed() 逆序并拼接成最终圣印。",
    "explanation": "🌌 传奇加冕！你已完整征服全部 30 章 · 300 道 JavaScript & TypeScript 闯关试炼！从第一行 console.log() 启程，历经函数式编程、原型与 this 绑定、异步事件循环、二进制与算法、Web 存储与 Fetch、设计模式、浏览器 DOM 到 TypeScript 高级类型体操，你已拥有独立设计与驾驭大型全栈工程的宗师实力！"
  }
);
