import { buildSync } from "esbuild";
import { Script } from "node:vm";
import { fileURLToPath } from "node:url";

// 直接编译源码，在隔离的全局环境中注入宿主提供的 React 与 DOM。
export function compileClient(contents) {
  const result = buildSync({
    stdin: { contents, resolveDir: fileURLToPath(new URL("../src/", import.meta.url)) },
    bundle: true,
    write: false,
    format: "cjs",
    external: ["react", "react-dom"],
    loader: { ".css": "text" },
  });
  const script = new Script(result.outputFiles[0].text);
  return ({ React, ...globals } = {}) => {
    const module = { exports: {} };
    script.runInNewContext({
      module, exports: module.exports, ...globals,
      require(name) {
        if (name === "react") return React;
        if (name === "react-dom") return { createPortal: (content) => content };
        throw new Error("Unexpected dependency: " + name);
      },
    });
    return module.exports;
  };
}
