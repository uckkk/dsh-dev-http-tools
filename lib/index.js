import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "Web 技术";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "list_webtech",
    description: "列出 Web 技术 条目。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: [{"id":"html","name":"HTML","en":"HTML"},{"id":"css","name":"CSS","en":"CSS"},{"id":"javascript-web","name":"JavaScript","en":"JavaScript"},{"id":"wasm","name":"WebAssembly","en":"WebAssembly"},{"id":"webgpu","name":"WebGPU","en":"WebGPU"},{"id":"webcomponent","name":"Web 组件","en":"Web Components"},{"id":"pwa","name":"渐进式应用","en":"PWA"},{"id":"ssr","name":"服务端渲染","en":"SSR"},{"id":"graphql","name":"GraphQL","en":"GraphQL"},{"id":"rest","name":"REST","en":"REST"}] }))(args),
  }));
  ctx.tools.register(defineTool({
    name: "get_webtech",
    description: "按 id 或名称查询 Web 技术 条目详情。",
    parameters: {"id":{"type":"string","required":true,"description":"条目 id 或名称"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const all = [
    { id: "html", name: "HTML", en: "HTML", desc: "网页结构语言。" },
    { id: "css", name: "CSS", en: "CSS", desc: "网页样式。" },
    { id: "javascript-web", name: "JavaScript", en: "JavaScript", desc: "网页交互脚本。" },
    { id: "wasm", name: "WebAssembly", en: "WebAssembly", desc: "浏览器高性能字节码。" },
    { id: "webgpu", name: "WebGPU", en: "WebGPU", desc: "浏览器 GPU 接口。" },
    { id: "webcomponent", name: "Web 组件", en: "Web Components", desc: "可复用组件标准。" },
    { id: "pwa", name: "渐进式应用", en: "PWA", desc: "可安装的网页应用。" },
    { id: "ssr", name: "服务端渲染", en: "SSR", desc: "服务器渲染页面。" },
    { id: "graphql", name: "GraphQL", en: "GraphQL", desc: "声明式 API 查询。" },
    { id: "rest", name: "REST", en: "REST", desc: "资源化 API 风格。" }
  ]; const it = all.find((x) => x.id === a.id || x.name === a.id); if (!it) return { output: null }; return { output: it }; })(args),
  }));
}

export { apply, inject, name };
