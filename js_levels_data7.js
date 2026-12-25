window.BUILTIN_JS_LEVELS_DATA.chapters.push(
  "第三十一章：幻影蓝图（虚拟 DOM 与渲染协调原理）",
  "第三十二章：钩子魔法阵（React Hooks 状态与副作用机制）",
  "第三十三章：神经响应网（Vue 3 响应式系统核心原理）",
  "第三十四章：全局中枢塔（现代前端状态管理与单向数据流）",
  "第三十五章：组件交响曲（高阶通信模式与渲染性能调优）"
);

window.BUILTIN_JS_LEVELS_DATA.levels.push(
  // ================= 第三十一章：虚拟 DOM 与渲染协调原理 =================
  {
    "title": "创建虚拟 DOM 节点对象 h()",
    "story": "编写极简虚拟节点工厂函数 h(type, props, children)，返回描述 UI 结构的纯 JS 对象。",
    "codeBefore": "function h(type, props, children) {\n  return { ",
    "codeAfter": ", props, children };\n}\nconst vnode = h('div', { id: 'app' }, ['Hello']);\nconsole.log(vnode.type, vnode.props.id);",
    "answer": ["type"],
    "choices": ["type", "tag", "dom", "node"],
    "output": ">>> div app",
    "hint": "虚拟 DOM（Virtual DOM）本质上就是用轻量级 JavaScript 对象树来描述真实 DOM 结构。",
    "explanation": "React.createElement() 与 Vue 的 h() 函数底层都是生成这样的 VNode 描述对象。"
  },
  {
    "title": "列表渲染唯一标识 key 的作用",
    "story": "在 Diff 算法对比同级列表节点时，使用唯一的 key 属性精准识别节点复用，避免错误就地复用状态。",
    "codeBefore": "const items = [{ id: 'u1', name: '亚瑟' }, { id: 'u2', name: '林克' }];\nconst keys = items.map(item => item.",
    "codeAfter": ");\nconsole.log(keys);",
    "answer": ["id"],
    "choices": ["id", "name", "index", "key"],
    "output": ">>> [\"u1\",\"u2\"]",
    "hint": "在会增删、排序的动态列表中，切忌使用数组下标 index 作为 key，必须使用业务唯一 ID。",
    "explanation": "用 index 作 key 在头部插入元素时会导致后续所有节点错位，引发输入框内容串位等 Bug。"
  },
  {
    "title": "声明式 UI 公式 UI = f(state)",
    "story": "现代前端框架的核心哲学是声明式渲染：界面视图永远是当前应用状态（state）的纯函数映射。",
    "codeBefore": "const renderView = state => `当前血量: ${state.",
    "codeAfter": "}`;\nconsole.log(renderView({ hp: 85 }));",
    "answer": ["hp"],
    "choices": ["hp", "dom", "view", "html"],
    "output": ">>> 当前血量: 85",
    "hint": "声明式编程只需关心“状态变了界面应该长什么样”，框架自动负责对比差异并更新真实 DOM。",
    "explanation": "彻底告别了传统 jQuery 时代手动查找节点并拼接修改 DOM 的命令式繁琐操作。"
  },
  {
    "title": "Diff 算法同层比较策略",
    "story": "传统树编辑距离算法复杂度为 O(n³)，前端虚拟 DOM 通过“只做同层级比较、跨层直接重建”将其优化为 O(n)。",
    "codeBefore": "const oldType = 'div', newType = 'span';\nconst action = oldType ",
    "codeAfter": " newType ? 'UNMOUNT_AND_CREATE' : 'PATCH_PROPS';\nconsole.log(action);",
    "answer": ["!=="],
    "choices": ["!==", "===", "&&", "||"],
    "output": ">>> UNMOUNT_AND_CREATE",
    "hint": "当同位置新旧节点标签类型不同（如 div 变成 span）时，Diff 算法直接销毁旧子树并新建子树。",
    "explanation": "这符合 Web 界面极少把整个页面节点跨层级移动的实际规律。"
  },
  {
    "title": "Props 属性差异比对 Patch",
    "story": "对比新旧属性对象，找出数值发生变化需要更新的属性键名。",
    "codeBefore": "const prev = { hp: 100, lv: 1 }, next = { hp: 80, lv: 1 };\nconst changed = Object.keys(next).filter(k => prev[k] ",
    "codeAfter": " next[k]);\nconsole.log(changed);",
    "answer": ["!=="],
    "choices": ["!==", "===", ">", "<"],
    "output": ">>> [\"hp\"]",
    "hint": "只更新真正发生变化的属性（hp），未变化的属性（lv）保持不动以减少 DOM 操作。",
    "explanation": "现代编译型框架（如 Vue 3 的 PatchFlags、SolidJS）甚至在编译阶段就标记好了动态节点。"
  },
  {
    "title": "批量异步更新队列 Batching",
    "story": "连续多次修改状态时，利用 queueMicrotask 将多次渲染合并为一次统一更新，避免重复无效渲染。",
    "codeBefore": "let scheduled = false;\nfunction scheduleRender() {\n  if (scheduled) return;\n  scheduled = true;\n  ",
    "codeAfter": "(() => {\n    scheduled = false;\n    console.log('合并执行一次渲染');\n  });\n}\nscheduleRender(); scheduleRender(); scheduleRender();",
    "answer": ["queueMicrotask"],
    "choices": ["queueMicrotask", "setTimeout", "eval", "alert"],
    "output": ">>> 合并执行一次渲染",
    "hint": "无论同步代码里连续触发多少次状态变更，微任务调度器确保同一轮只执行一次渲染。",
    "explanation": "React 18 的 Automatic Batching 和 Vue 的 nextTick 队列均基于此原理。"
  },
  {
    "title": "JSX 本质编译结果转换",
    "story": "浏览器并不直接认识 JSX 标签语法，Babel/SWC 编译器会将其转译为嵌套的函数调用表达式。",
    "codeBefore": "const jsxConcept = '语法糖';\nconst createEl = (tag, text) => `<${tag}>${text}</${tag}>`;\nconsole.log(",
    "codeAfter": "('h1', '冒险岛'));",
    "answer": ["createEl"],
    "choices": ["createEl", "jsx", "html", "render"],
    "output": ">>> <h1>冒险岛</h1>",
    "hint": "JSX 只是函数调用的声明式语法糖，因此可以在 JSX 花括号内自由使用 JS 表达式。",
    "explanation": "React 17+ 新版 JSX 转换会自动引入 react/jsx-runtime 中的 _jsx 函数。"
  },
  {
    "title": "受控组件数据源单一真相",
    "story": "在受控表单组件中，输入框的显示值严格由 state 驱动，用户输入时通过 onChange 回调同步更新 state。",
    "codeBefore": "let inputState = '';\nfunction onChange(eventVal) {\n  ",
    "codeAfter": " = eventVal;\n}\nonChange('亚瑟');\nconsole.log(inputState);",
    "answer": ["inputState"],
    "choices": ["inputState", "value", "dom", "props"],
    "output": ">>> 亚瑟",
    "hint": "受控组件（Controlled Component）让 React/Vue 状态成为表单数据的唯一数据源（Single Source of Truth）。",
    "explanation": "非受控组件则由 DOM 自身维护状态，通常配合 ref 在提交时一次性读取值。"
  },
  {
    "title": "文档片段 Fragment 避免多余包裹层",
    "story": "组件需要返回多个同级兄弟元素时，使用空标签 <>...</> 或 Fragment 避免在 DOM 中生成无意义的额外 div。",
    "codeBefore": "const fragSyntax = '",
    "codeAfter": "';\nconsole.log('JSX 空片段简写语法:', fragSyntax);",
    "answer": ["<>...</>"],
    "choices": ["<>...</>", "<div>...</div>", "[]...[]", "()...()"],
    "output": ">>> JSX 空片段简写语法: <>...</>",
    "hint": "当列表渲染需要给 Fragment 绑定 key 属性时，必须完整写出 <Fragment key={id}>。",
    "explanation": "Vue 3 同样原生支持多根节点模板（Fragment），无需外层多余包裹标签。"
  },
  {
    "title": "传送门组件 Portal 跨层级挂载",
    "story": "编写全局模态弹窗（Modal）或悬浮提示时，使用 Portal 将组件 DOM 渲染到 document.body 根节点下以脱离父级 overflow:hidden 裁剪。",
    "codeBefore": "const portalName = '",
    "codeAfter": "';\nconsole.log('跨层级 DOM 挂载机制:', portalName);",
    "answer": ["Portal"],
    "choices": ["Portal", "Teleport", "Bridge", "Outlet"],
    "output": ">>> 跨层级 DOM 挂载机制: Portal",
    "hint": "React 中叫 createPortal(children, domNode)，Vue 3 中对应的内置组件叫 <Teleport to=\"body\">。",
    "explanation": "虽然真实 DOM 挂载在 body 下，但组件的状态和事件冒泡依然沿组件树正常传递。"
  },

  // ================= 第三十二章：React Hooks 状态与副作用机制 =================
  {
    "title": "手写极简 useState 闭包状态钩子",
    "story": "理解 useState 底层原理：利用模块外部数组 hooks[] 和索引 cursor 在多次函数渲染间持久化保存状态。",
    "codeBefore": "let stateStore;\nfunction useState(init) {\n  stateStore = stateStore ?? init;\n  const setState = v => { stateStore = v; };\n  return [",
    "codeAfter": ", setState];\n}\nconst [hp, setHp] = useState(100);\nsetHp(80);\nconsole.log(useState(100)[0]);",
    "answer": ["stateStore"],
    "choices": ["stateStore", "init", "setState", "0"],
    "output": ">>> 80",
    "hint": "Hooks 之所以规定“只能在顶层调用、不能写在 if 条件里”，正是因为底层完全依赖调用顺序下标来对应每个状态。",
    "explanation": "每次组件重新执行渲染时，useState 会从对应的下标槽位取出最新的状态值。"
  },
  {
    "title": "函数式状态更新防闭包陈旧值",
    "story": "连续两次基于前一次状态递增计数时，向 setCount 传入更新函数 prev => prev + 1。",
    "codeBefore": "let count = 0;\nconst setCount = updater => { count = typeof updater === 'function' ? updater(count) : updater; };\nsetCount(",
    "codeAfter": " => prev + 1);\nsetCount(prev => prev + 1);\nconsole.log(count);",
    "answer": ["prev"],
    "choices": ["prev", "count", "0", "next"],
    "output": ">>> 2",
    "hint": "直接写 setCount(count + 1) 两次都会读取当前渲染帧的旧 count=0；传入函数 prev => prev + 1 总能拿到最新状态。",
    "explanation": "当新状态依赖旧状态计算得出时，永远优先使用函数式更新。"
  },
  {
    "title": "不可变更新对象状态展开语法",
    "story": "更新对象状态时必须创建新对象引用（{ ...hero, hp: 50 }），直接修改原对象属性不会触发视图重渲染。",
    "codeBefore": "const hero = { name: '凯', hp: 100 };\nconst nextHero = { ",
    "codeAfter": "hero, hp: 50 };\nconsole.log(hero !== nextHero && nextHero.hp === 50);",
    "answer": ["..."],
    "choices": ["...", "*", "&", "new "],
    "output": ">>> true",
    "hint": "React 通过 Object.is(oldState, newState) 浅比较引用地址是否变化来决定是否触发更新。",
    "explanation": "数组状态同理，应使用 [...arr, newItem]、arr.filter() 或 arr.map() 返回新数组。"
  },
  {
    "title": "useEffect 依赖数组空数组 [] 语义",
    "story": "将 useEffect 的第二个参数依赖数组设为空数组 []，表示该副作用仅在组件首次挂载（Mount）时执行一次。",
    "codeBefore": "const deps = ",
    "codeAfter": ";\nconsole.log('仅在首次挂载执行一次的依赖配置:', JSON.stringify(deps));",
    "answer": ["[]"],
    "choices": ["[]", "null", "undefined", "[0]"],
    "output": ">>> 仅在首次挂载执行一次的依赖配置: []",
    "hint": "不传依赖数组表示每次渲染都执行；传 [] 表示仅挂载时执行；传 [a, b] 表示当 a 或 b 变化时重新执行。",
    "explanation": "务必把副作用内部用到的响应式变量诚实地列入依赖数组中。"
  },
  {
    "title": "useEffect 清理函数防内存泄漏",
    "story": "在 useEffect 中启动定时器或订阅事件时，必须 return 一个清理函数，在组件卸载或下次副作用执行前销毁资源。",
    "codeBefore": "function effect() {\n  const id = setInterval(() => {}, 1000);\n  ",
    "codeAfter": " () => clearInterval(id);\n}\nconst cleanup = effect();\ncleanup();\nconsole.log('定时器资源已安全清理');",
    "answer": ["return"],
    "choices": ["return", "finally", "yield", "break"],
    "output": ">>> 定时器资源已安全清理",
    "hint": "useEffect 回调返回的函数即为清理函数（Cleanup Function）。",
    "explanation": "忘记清理定时器、WebSocket 或全局事件监听是单页应用内存泄漏的首要原因。"
  },
  {
    "title": "useRef 跨渲染保存可变引用",
    "story": "使用 useRef({ current: 0 }) 保存定时器 ID 或 DOM 引用，修改 .current 属性不会触发组件重新渲染。",
    "codeBefore": "const timerRef = { ",
    "codeAfter": ": null };\ntimerRef.current = 123;\nconsole.log(timerRef.current);",
    "answer": ["current"],
    "choices": ["current", "value", "state", "ref"],
    "output": ">>> 123",
    "hint": "useRef 返回一个在整个组件生命周期内引用地址保持不变的普通对象 { current: initialValue }。",
    "explanation": "适合存储无需触发 UI 刷新的实例变量（如上一次的值、定时器句柄、DOM 元素节点）。"
  },
  {
    "title": "useMemo 缓存昂贵计算结果",
    "story": "使用 useMemo(() => heavyFilter(list), [list]) 缓存计算结果，只有当依赖 list 变化时才重新计算。",
    "codeBefore": "const hookName = '",
    "codeAfter": "';\nconsole.log('缓存计算值 Hook:', hookName);",
    "answer": ["useMemo"],
    "choices": ["useMemo", "useCallback", "useEffect", "useRef"],
    "output": ">>> 缓存计算值 Hook: useMemo",
    "hint": "记忆区分：useMemo 缓存“函数的返回值”，useCallback 缓存“函数引用本身”。",
    "explanation": "在配合 React.memo 子组件优化时，useCallback 可防止因父组件重建函数导致子组件无谓重渲染。"
  },
  {
    "title": "useReducer 管理复杂状态机流转",
    "story": "当组件包含多个相互关联的子状态及复杂动作时，使用 useReducer(reducer, initState) 通过 dispatch(action) 驱动状态变更。",
    "codeBefore": "function reducer(state, action) {\n  if (action.type === 'HEAL') return { hp: state.hp + action.val };\n  return state;\n}\nconsole.log(reducer({ hp: 50 }, { type: '",
    "codeAfter": "', val: 30 }).hp);",
    "answer": ["HEAL"],
    "choices": ["HEAL", "ATTACK", "RESET", "INIT"],
    "output": ">>> 80",
    "hint": "Reducer 必须是纯函数：接收 (当前状态, 动作对象)，返回全新的状态对象。",
    "explanation": "集中管理状态流转逻辑让复杂的表单向导和游戏战斗状态机更易测试。"
  },
  {
    "title": "自定义 Hook 复用有状态逻辑",
    "story": "按照 React 规范，提取可复用的窗口尺寸监听或网络请求逻辑时，函数名必须以哪三个小写字母开头？",
    "codeBefore": "const prefix = '",
    "codeAfter": "';\nconsole.log('自定义 Hook 强制命名前缀:', prefix);",
    "answer": ["use"],
    "choices": ["use", "with", "get", "on"],
    "output": ">>> 自定义 Hook 强制命名前缀: use",
    "hint": "例如 useWindowSize()、useFetch()、useLocalStorage()。",
    "explanation": "只有以 use 开头命名，React Linter 才能自动检查其内部是否正确遵守了 Hooks 调用规则。"
  },
  {
    "title": "React 19 乐观更新 useOptimistic",
    "story": "点赞或发送消息时不等服务器慢响应，先在界面上立刻乐观展示成功状态，若接口失败再自动回滚，这种体验优化模式叫什么？",
    "codeBefore": "const uiPattern = '",
    "codeAfter": "更新';\nconsole.log('零延迟交互体验模式:', uiPattern);",
    "answer": ["乐观"],
    "choices": ["乐观", "悲观", "阻塞", "轮询"],
    "output": ">>> 零延迟交互体验模式: 乐观更新",
    "hint": "乐观更新（Optimistic UI）假设绝大多数网络请求都会成功，提前反馈给用户以消除卡顿感。",
    "explanation": "现代社交应用点赞、待办事项勾选和即时聊天消息发送全部采用乐观更新。"
  },

  // ================= 第三十三章：Vue 3 响应式系统核心原理 =================
  {
    "title": "Vue 3 响应式基础类型包装 ref()",
    "story": "在 Vue 3 Composition API 中，使用 ref(0) 包装基本类型数值，在 JS 脚本中读写其值必须通过哪一个属性？",
    "codeBefore": "const count = { value: 0 };\ncount.",
    "codeAfter": "++;\nconsole.log(count.value);",
    "answer": ["value"],
    "choices": ["value", "current", "data", "state"],
    "output": ">>> 1",
    "hint": "JS 基本类型（数字、字符串）按值传递无法直接 Proxy 拦截，因此 ref() 将其包装为带 .value 属性的响应式对象。",
    "explanation": "在 Vue 模板（<template>）中使用时会自动解包，无需写 .value。"
  },
  {
    "title": "深层对象响应式 reactive()",
    "story": "使用 reactive({ hero: { hp: 100 } }) 基于 ES6 Proxy 为嵌套对象创建深层响应式代理。",
    "codeBefore": "const state = new Proxy({ hp: 100 }, {\n  set(t, k, v) { t[k] = v; console.log('触发依赖更新:', v); return true; }\n});\nstate.",
    "codeAfter": " = 90;",
    "answer": ["hp"],
    "choices": ["hp", "value", "current", "data"],
    "output": ">>> 触发依赖更新: 90",
    "hint": "reactive() 直接代理整个对象，读写属性无需 .value，但注意对 reactive 对象直接解构会丢失响应性。",
    "explanation": "解构 reactive 对象时需使用 toRefs(state) 保持响应式连接。"
  },
  {
    "title": "依赖收集与派发更新 track & trigger",
    "story": "手写极简 Vue 3 响应式核心：读取属性时收集当前活跃副作用（track），修改属性时重新执行收集的副作用（trigger）。",
    "codeBefore": "let activeEffect = null;\nconst deps = new Set();\nconst obj = new Proxy({ atk: 10 }, {\n  get(t, k) { if (activeEffect) deps.add(activeEffect); return t[k]; },\n  set(t, k, v) { t[k] = v; deps.",
    "codeAfter": "(fn => fn()); return true; }\n});\nactiveEffect = () => console.log('总攻:', obj.atk * 2);\nactiveEffect();\nactiveEffect = null;\nobj.atk = 25;",
    "answer": ["forEach"],
    "choices": ["forEach", "map", "filter", "pop"],
    "output": ">>> 总攻: 20\n>>> 总攻: 50",
    "hint": "set 拦截器中遍历所有收集到的副作用函数 deps 并重新执行，即完成自动响应式更新。",
    "explanation": "你刚刚亲手运行了 Vue 3 响应式引擎最核心的“依赖收集 -> 派发更新”闭环！"
  },
  {
    "title": "计算属性 computed 惰性求值与缓存",
    "story": "computed() 依赖的响应式数据未发生变化时，多次读取计算属性会直接返回缓存结果而不重复执行计算函数。",
    "codeBefore": "let computeCount = 0;\nlet dirty = true, cached;\nfunction getComputed(getter) {\n  if (dirty) { cached = getter(); dirty = false; computeCount++; }\n  return ",
    "codeAfter": ";\n}\ngetComputed(() => 10 + 20);\ngetComputed(() => 10 + 20);\nconsole.log('实际计算次数:', computeCount);",
    "answer": ["cached"],
    "choices": ["cached", "dirty", "computeCount", "null"],
    "output": ">>> 实际计算次数: 1",
    "hint": "computed 内部通过 dirty 脏标记实现缓存，只有当上游依赖触发 trigger 时才重新把 dirty 设为 true。",
    "explanation": "这就是为什么在模板中多次引用计算属性比直接调用普通方法性能更好的原因。"
  },
  {
    "title": "自动追踪依赖侦听器 watchEffect",
    "story": "与需要显式指定侦听源的 watch 不同，哪一个 API 会立即执行一次并在执行过程中自动收集所有用到的响应式依赖？",
    "codeBefore": "const apiName = '",
    "codeAfter": "';\nconsole.log('自动收集依赖的侦听器:', apiName);",
    "answer": ["watchEffect"],
    "choices": ["watchEffect", "watch", "computed", "effect"],
    "output": ">>> 自动收集依赖的侦听器: watchEffect",
    "hint": "watchEffect 类似于 React 的 useEffect，但无需手动填写依赖数组，全自动追踪！",
    "explanation": "如果需要拿到变化前后的旧值（oldValue）和新值（newValue），则使用 watch(source, (newVal, oldVal) => ...)。"
  },
  {
    "title": "异步 DOM 更新队列 nextTick",
    "story": "修改响应式状态后，Vue 不会立刻同步更新 DOM，需 await 哪一个函数等待本轮 DOM 更新完成后再获取最新节点高度？",
    "codeBefore": "const tickFn = '",
    "codeAfter": "';\nconsole.log('等待 DOM 刷新完成的 API:', tickFn);",
    "answer": ["nextTick"],
    "choices": ["nextTick", "useEffect", "setTimeout", "flushSync"],
    "output": ">>> 等待 DOM 刷新完成的 API: nextTick",
    "hint": "await nextTick() 内部利用 Promise.resolve().then() 微任务在浏览器渲染前拿到更新后的真实 DOM。",
    "explanation": "这是修改数据后立刻操作焦点（input.focus()）或测量列表滚动高度的标准写法。"
  },
  {
    "title": "浅层响应式 shallowRef 优化大对象",
    "story": "保存大型图表实例或十万行只读数据时，使用 shallowRef() 仅追踪 .value 本身的替换，避免深层递归代理性能开销。",
    "codeBefore": "const api = '",
    "codeAfter": "';\nconsole.log('大型不可变数据性能优化 API:', api);",
    "answer": ["shallowRef"],
    "choices": ["shallowRef", "reactive", "ref", "toRaw"],
    "output": ">>> 大型不可变数据性能优化 API: shallowRef",
    "hint": "shallowRef 只对 .value 整体重新赋值响应，修改 .value.xxx 不会触发深层代理开销。",
    "explanation": "在集成 ECharts、Three.js 3D 场景实例时必须使用 shallowRef。"
  },
  {
    "title": "还原原始普通对象 toRaw",
    "story": "当需要将 reactive 代理对象传给第三方库或进行密集纯计算时，使用 toRaw(proxyObj) 取出底层原始对象消除代理拦截开销。",
    "codeBefore": "const api = '",
    "codeAfter": "';\nconsole.log('获取 Proxy 底层原始对象:', api);",
    "answer": ["toRaw"],
    "choices": ["toRaw", "markRaw", "unref", "toRefs"],
    "output": ">>> 获取 Proxy 底层原始对象: toRaw",
    "hint": "markRaw(obj) 则是永久标记某个对象永远不要被转为响应式代理。",
    "explanation": "对大型数组做高频率排序或数值计算前先 toRaw() 可提升显著性能。"
  },
  {
    "title": "跨层级依赖注入 provide & inject",
    "story": "祖先组件通过 provide('theme', 'dark') 提供数据，任意深度的后代组件直接通过哪一个函数接收，避免逐层 Props 透传？",
    "codeBefore": "const consumerFn = '",
    "codeAfter": "';\nconsole.log('后代组件接收祖先注入数据的 API:', consumerFn);",
    "answer": ["inject"],
    "choices": ["inject", "provide", "useContext", "consume"],
    "output": ">>> 后代组件接收祖先注入数据的 API: inject",
    "hint": "Vue 的 provide / inject 对应 React 的 Context.Provider / useContext。",
    "explanation": "建议配合 Symbol 作为注入键名（InjectionKey）以彻底避免多插件间的命名冲突。"
  },
  {
    "title": "组件自定义事件派发 defineEmits",
    "story": "子组件遵循“数据向下流动（Props），事件向上通知（Emits）”原则，通过调用 emit('update', val) 通知父组件。",
    "codeBefore": "const emitCall = 'emit(\"update\", 100)';\nconsole.log(emitCall.startsWith('",
    "codeAfter": "'));",
    "answer": ["emit"],
    "choices": ["emit", "dispatch", "props", "send"],
    "output": ">>> true",
    "hint": "单向数据流让数据修改源头清晰可追踪，子组件绝不直接修改父组件传入的 Props。",
    "explanation": "v-model 双向绑定本质上就是 :modelValue 属性 + @update:modelValue 事件的语法糖。"
  },

  // ================= 第三十四章：现代前端状态管理与单向数据流 =================
  {
    "title": "手写 Redux 极简 Store 核心",
    "story": "实现标准 Redux Store：维护 state，每次 dispatch(action) 时通过 reducer 计算新状态并通知监听器。",
    "codeBefore": "function createStore(reducer, init) {\n  let state = init;\n  return {\n    getState: () => state,\n    dispatch(action) { state = ",
    "codeAfter": "(state, action); }\n  };\n}\nconst store = createStore((s, a) => a.type === 'ADD' ? s + 1 : s, 10);\nstore.dispatch({ type: 'ADD' });\nconsole.log(store.getState());",
    "answer": ["reducer"],
    "choices": ["reducer", "state", "action", "dispatch"],
    "output": ">>> 11",
    "hint": "Store 内部调用 reducer(当前state, action) 算出下一个状态快照。",
    "explanation": "整个 Redux 核心架构仅需十几行代码即可完整表达！"
  },
  {
    "title": "Pinia / Zustand 极简状态库设计",
    "story": "现代轻量状态库（如 Pinia、Zustand）去除了繁琐的 Action 样板代码，直接在 Store 中定义 state、getters 和修改状态的 actions 方法。",
    "codeBefore": "const useHeroStore = {\n  hp: 100,\n  takeDamage(dmg) { this.",
    "codeAfter": " -= dmg; }\n};\nuseHeroStore.takeDamage(25);\nconsole.log(useHeroStore.hp);",
    "answer": ["hp"],
    "choices": ["hp", "dmg", "state", "this"],
    "output": ">>> 75",
    "hint": "Pinia 支持在 action 方法中直接通过 this 修改状态，同时完美支持 TypeScript 自动类型推导。",
    "explanation": "相比 Vuex 必须区分同步 Mutation 和异步 Action，Pinia 统一为同步/异步通用的 Actions。"
  },
  {
    "title": "状态范式化扁平设计 Normalization",
    "story": "存储多对多关联数据时，像数据库一样用 { byId: { '1': {...} }, allIds: ['1'] } 扁平存储，实现 O(1) 毫秒级按 ID 查找与更新。",
    "codeBefore": "const entities = { byId: { u1: { name: '亚瑟' } }, allIds: ['u1'] };\nconsole.log(entities.",
    "codeAfter": "['u1'].name);",
    "answer": ["byId"],
    "choices": ["byId", "allIds", "list", "find"],
    "output": ">>> 亚瑟",
    "hint": "深层嵌套数组会导致修改一个深层字段时必须层层浅拷贝复制，且查找复杂度高达 O(n)。",
    "explanation": "Redux Toolkit 的 createEntityAdapter 正是围绕这一范式化结构设计的。"
  },
  {
    "title": "派生状态选择器 Selector 记忆化",
    "story": "不要在 Store 中冗余存储“已过滤列表”或“总价”，而应通过 Selector 函数从基础状态动态派生计算。",
    "codeBefore": "const state = { items: [{ price: 10, qty: 2 }, { price: 5, qty: 4 }] };\nconst selectTotal = s => s.items.reduce((sum, i) => sum + i.price * i.",
    "codeAfter": ", 0);\nconsole.log(selectTotal(state));",
    "answer": ["qty"],
    "choices": ["qty", "price", "items", "sum"],
    "output": ">>> 40",
    "hint": "冗余存储派生状态极易导致原数据更新后派生数据忘记同步的“状态撕裂”Bug。",
    "explanation": "搭配 Reselect（createSelector）还能对复杂 Selector 进行参数记忆化缓存。"
  },
  {
    "title": "有限状态机 FSM 消除非法状态组合",
    "story": "用明确的状态枚举 status: 'idle' | 'loading' | 'success' | 'error' 替代多个布尔变量（isLoading、isError），彻底杜绝“既 loading 又 error”的矛盾状态。",
    "codeBefore": "const transitions = { idle: { FETCH: 'loading' }, loading: { OK: '",
    "codeAfter": "', FAIL: 'error' } };\nconsole.log(transitions['loading']['OK']);",
    "answer": ["success"],
    "choices": ["success", "idle", "loading", "done"],
    "output": ">>> success",
    "hint": "有限状态机（Finite State Machine，如 XState）规定系统在任意时刻只能处于唯一合法状态，且只能按预定事件流转。",
    "explanation": "在复杂支付流程、音视频播放器和游戏角色 AI 状态切换中极为可靠。"
  },
  {
    "title": "服务端状态缓存 SWR 策略",
    "story": "SWR（Stale-While-Revalidate）策略：先立刻展示本地缓存的旧数据让界面秒开，同时后台静默发起请求刷新最新数据。",
    "codeBefore": "const strategy = '",
    "codeAfter": "';\nconsole.log('TanStack Query / SWR 核心缓存策略:', strategy);",
    "answer": ["Stale-While-Revalidate"],
    "choices": ["Stale-While-Revalidate", "Cache-Only", "Network-First", "No-Cache"],
    "output": ">>> TanStack Query / SWR 核心缓存策略: Stale-While-Revalidate",
    "hint": "SWR 源自 HTTP Cache-Control 扩展指令，现已成为现代前端管理接口数据的主流范式。",
    "explanation": "把接口数据交给 TanStack Query（React Query）或 SWR 管理后，全局 Store 体积通常能缩减 70% 以上。"
  },
  {
    "title": "URL 作为状态容器 SearchParams",
    "story": "把列表页码、搜索关键词和筛选条件保存在 URL 查询参数（?page=2&tag=js）中，让用户刷新页面或分享链接时完美还原当前视图。",
    "codeBefore": "const url = new URL('https://app.dev');\nconsole.log(url.",
    "codeAfter": ".get('page'));",
    "answer": ["searchParams"],
    "choices": ["searchParams", "params", "query", "hash"],
    "output": ">>> 2",
    "hint": "善用 URL 管理筛选与分页状态，还能天然支持浏览器前进/后退按钮切换历史筛选。",
    "explanation": "这是资深全栈工程师区分“本地临时状态”与“可分享导航状态”的重要准则。"
  },
  {
    "title": "时间旅行调试 Time-Travel Debugging",
    "story": "因为每次状态变更都产生不可变新快照，保存状态历史数组即可随时前后跳转查看任意历史时刻的界面。",
    "codeBefore": "const snapshots = [{ hp: 100 }, { hp: 70 }, { hp: 20 }];\nlet cursor = 2;\ncursor--; // 回退一步\nconsole.log(snapshots[",
    "codeAfter": "].hp);",
    "answer": ["cursor"],
    "choices": ["cursor", "0", "2", "snapshots"],
    "output": ">>> 70",
    "hint": "不可变数据结构（Immutability）让历史快照不会被后续操作篡改，从而轻松实现时间旅行调试。",
    "explanation": "Redux DevTools 的核心原理正是记录每一条 Action 与对应的状态快照。"
  },
  {
    "title": "中间件拦截异步副作用 Thunk",
    "story": "编写 Redux Thunk 中间件核心逻辑：当 dispatch 收到的是函数而非普通对象时，注入 dispatch 和 getState 并执行该函数。",
    "codeBefore": "const thunkMiddleware = ({ dispatch, getState }) => next => action =>\n  typeof action === '",
    "codeAfter": "' ? action(dispatch, getState) : next(action);\nconsole.log(thunkMiddleware({ dispatch: () => {}, getState: () => 42 })(() => {})((d, g) => g()));",
    "answer": ["function"],
    "choices": ["function", "object", "string", "boolean"],
    "output": ">>> 42",
    "hint": "只有 3 行代码的 Redux Thunk 中间件，让异步请求也能统一通过 dispatch 触发。",
    "explanation": "如果 action 不是函数，就调用 next(action) 交给下一个中间件或 Reducer。"
  },
  {
    "title": "细粒度信号响应式 Signals",
    "story": "新一代框架（SolidJS、Angular Signals、Preact）采用的细粒度响应式原语，无需虚拟 DOM Diff 即可直接精准更新单个文本节点。",
    "codeBefore": "const primitive = '",
    "codeAfter": "';\nconsole.log('细粒度响应式更新原语:', primitive);",
    "answer": ["Signals"],
    "choices": ["Signals", "Fibers", "Zones", "Streams"],
    "output": ">>> 细粒度响应式更新原语: Signals",
    "hint": "Signals（信号）在读取时自动建立精确的订阅图，数据变更时直达绑定该信号的最小 DOM 节点。",
    "explanation": "实现了组件函数只执行一次、更新复杂度与组件树大小无关的 O(1) 级渲染性能。"
  },

  // ================= 第三十五章：高阶通信模式与渲染性能调优 =================
  {
    "title": "虚拟列表滚动 Virtual Scrolling",
    "story": "渲染 10 万条数据列表时，只渲染当前可视窗口内的十几条 DOM 节点，上下区域用空白占位撑开滚动条，这项技术叫什么？",
    "codeBefore": "const tech = '",
    "codeAfter": "';\nconsole.log('十万级长列表渲染优化技术:', tech);",
    "answer": ["虚拟列表"],
    "choices": ["虚拟列表", "分页加载", "懒加载", "骨架屏"],
    "output": ">>> 十万级长列表渲染优化技术: 虚拟列表",
    "hint": "虚拟列表（Virtual List / Windowing）始终保持页面真实 DOM 节点数在几十个以内，滚动帧率稳如 60fps。",
    "explanation": "核心计算公式：startIndex = Math.floor(scrollTop / itemHeight)。"
  },
  {
    "title": "并发模式过渡更新 useTransition",
    "story": "在搜索框输入过滤海量数据时，把输入框文字更新标为高优先级，把列表过滤渲染包裹在 startTransition 中标记为可中断的低优先级过渡。",
    "codeBefore": "const hookName = '",
    "codeAfter": "';\nconsole.log('React 18 并发低优先级过渡 Hook:', hookName);",
    "answer": ["useTransition"],
    "choices": ["useTransition", "useMemo", "useLayoutEffect", "useId"],
    "output": ">>> React 18 并发低优先级过渡 Hook: useTransition",
    "hint": "在并发渲染（Concurrent Rendering）下，用户继续打字时会立刻中断未完成的低优先级列表渲染，保证输入零卡顿。",
    "explanation": "配合 isPending 标志还能在过渡期间展示微妙的加载指示。"
  },
  {
    "title": "空闲时间片调度 requestIdleCallback",
    "story": "将埋点日志上报等非紧急后台任务放入浏览器每一帧渲染结束后的空闲时间片中执行。",
    "codeBefore": "const idleApi = '",
    "codeAfter": "';\nconsole.log('浏览器帧空闲调度 API:', idleApi);",
    "answer": ["requestIdleCallback"],
    "choices": ["requestIdleCallback", "requestAnimationFrame", "setImmediate", "setTimeout"],
    "output": ">>> 浏览器帧空闲调度 API: requestIdleCallback",
    "hint": "回调参数 deadline.timeRemaining() 会告诉当前帧还剩多少毫秒空闲时间可用。",
    "explanation": "React Fiber 架构的时间切片（Time Slicing）调度器正是受此思想启发设计的。"
  },
  {
    "title": "错误边界 Error Boundary 隔离崩溃",
    "story": "使用错误边界组件捕获子树渲染期间抛出的 JS 异常，展示友好的降级备用 UI（Fallback），防止整个页面白屏。",
    "codeBefore": "const componentPattern = '",
    "codeAfter": "';\nconsole.log('防止局部报错导致全站白屏的组件机制:', componentPattern);",
    "answer": ["Error Boundary"],
    "choices": ["Error Boundary", "Suspense", "StrictMode", "Profiler"],
    "output": ">>> 防止局部报错导致全站白屏的组件机制: Error Boundary",
    "hint": "Error Boundary 类似于组件树层面的 try-catch，将故障隔离在单个卡片或侧边栏内。",
    "explanation": "注意：错误边界无法捕获事件处理器内部和异步 setTimeout 中的错误，这些仍需常规 try-catch。"
  },
  {
    "title": "异步加载边界 Suspense",
    "story": "配合动态 import() 懒加载组件或异步数据源，在等待加载期间声明式展示 fallback 骨架屏占位。",
    "codeBefore": "const boundary = '",
    "codeAfter": "';\nconsole.log('声明式异步加载等待边界:', boundary);",
    "answer": ["Suspense"],
    "choices": ["Suspense", "Portal", "Fragment", "Context"],
    "output": ">>> 声明式异步加载等待边界: Suspense",
    "hint": "<Suspense fallback={<Spinner />}><LazyChart /></Suspense> 让异步加载状态控制变得极度简洁。",
    "explanation": "Vue 3 同样提供了同名的内置 <Suspense> 组件支持异步 setup() 依赖。"
  },
  {
    "title": "核心网页指标 LCP（最大内容绘制）",
    "story": "衡量页面首屏主要内容加载完成速度的 Google Core Web Vitals 核心性能指标缩写是什么？",
    "codeBefore": "const metric = '",
    "codeAfter": "';\nconsole.log('衡量首屏加载速度的核心指标:', metric);",
    "answer": ["LCP"],
    "choices": ["LCP", "CLS", "INP", "TTFB"],
    "output": ">>> 衡量首屏加载速度的核心指标: LCP",
    "hint": "LCP（Largest Contentful Paint，最大内容绘制）优秀标准是控制在 2.5 秒以内。",
    "explanation": "另外两大核心指标是 INP（交互到下一次绘制，衡量响应速度）和 CLS（累积布局偏移，衡量视觉稳定性）。"
  },
  {
    "title": "消除布局偏移 CLS 优化图片尺寸",
    "story": "为 <img> 标签显式设置 width 和 height 属性（或 CSS aspect-ratio），提前预留占位空间防止图片加载后把下方文字挤下去。",
    "codeBefore": "const metric = '",
    "codeAfter": "';\nconsole.log('衡量页面元素意外跳动的指标:', metric);",
    "answer": ["CLS"],
    "choices": ["CLS", "LCP", "FCP", "FPS"],
    "output": ">>> 衡量页面元素意外跳动的指标: CLS",
    "hint": "CLS（Cumulative Layout Shift，累积布局偏移）优秀标准应小于 0.1。",
    "explanation": "动态插入顶部横幅广告或未指定高度的图片是导致 CLS 恶化的常见原因。"
  },
  {
    "title": "无头组件模式 Headless UI",
    "story": "只封装无障碍键盘交互、焦点管理与状态逻辑，完全不绑定任何 CSS 样式，把渲染外观完全交给调用者的组件设计模式叫什么？",
    "codeBefore": "const pattern = '",
    "codeAfter": "组件';\nconsole.log('逻辑与样式彻底分离的组件模式:', pattern);",
    "answer": ["Headless"],
    "choices": ["Headless", "Presentational", "Controlled", "Static"],
    "output": ">>> 逻辑与样式彻底分离的组件模式: Headless组件",
    "hint": "代表库如 Radix UI、Headless UI 和 TanStack Table，非常适合搭配 Tailwind CSS 自由定制品牌设计。",
    "explanation": "彻底解决了传统 UI 组件库“样式覆盖难、升级破坏自定义皮肤”的痛点。"
  },
  {
    "title": "渲染模式对比：SSR 与 CSR",
    "story": "在服务器上先将组件渲染为完整 HTML 字符串再发给浏览器，既利于 SEO 搜索引擎抓取又加快首屏可见速度的模式缩写是什么？",
    "codeBefore": "const renderMode = '",
    "codeAfter": "';\nconsole.log('服务端渲染模式缩写:', renderMode);",
    "answer": ["SSR"],
    "choices": ["SSR", "CSR", "SPA", "PWA"],
    "output": ">>> 服务端渲染模式缩写: SSR",
    "hint": "SSR（Server-Side Rendering，服务端渲染）到达浏览器后还需经历 Hydration（注水）绑定事件监听器。",
    "explanation": "Next.js 和 Nuxt 是现代全栈 SSR / SSG（静态站点生成）框架的代表。"
  },
  {
    "title": "三百五十关前端架构大师加冕",
    "story": "🚀 恭喜抵达第 350 关框架架构巅峰！融合虚拟 DOM 过滤、不可变排序与高阶归约，计算高优组件渲染总权重，晋升前端架构师！",
    "codeBefore": "const vnodes = [{ tag: 'Header', weight: 100 }, { tag: 'Ad', weight: 20 }, { tag: 'Main', weight: 250 }];\nconst totalWeight = vnodes\n  .filter(v => v.weight >= 100)\n  .",
    "codeAfter": "((sum, v) => sum + v.weight, 0);\nconsole.log('350关核心架构总权重:', totalWeight);",
    "answer": ["reduce"],
    "choices": ["reduce", "map", "find", "every"],
    "output": ">>> 350关核心架构总权重: 350",
    "hint": "先用 .filter() 保留 weight >= 100 的核心组件（100 和 250），再用 .reduce() 求和得 350。",
    "explanation": "🚀 荣耀突破！你已完整征服全部 35 章 · 350 道 JavaScript 全栈试炼！虚拟 DOM、Hooks、Vue 响应式与状态架构已尽在掌握！"
  }
);
