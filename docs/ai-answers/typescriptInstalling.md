{
  "extends": "@tsconfig/node20/tsconfig.json",
  "compilerOptions": {
    "rootDir": "src",
    "outDir": "dist"
  }
}

(detectron2) > node -v
v26.13.1

修改tsconfig.json

---

你当前的 `tsconfig.json` 继承的是 Node 20 的配置，但你的 Node.js 版本是 **v26.13.1**。最直接的修改是把 `extends` 指向与 Node 26 匹配的基础配置，这样 TypeScript 的编译目标（target）和库（lib）设置才能与运行时能力对齐。

### 修改方案

将 `extends` 字段改为 `@tsconfig/node26`，并先安装对应的包：

```bash
npm i -D @tsconfig/node26
```

修改后的 `tsconfig.json`：

```json
{
  "extends": "@tsconfig/node26/tsconfig.json",
  "compilerOptions": {
    "rootDir": "src",
    "outDir": "dist"
  }
}
```

### 为什么这样改

`@tsconfig/node26` 是社区维护的官方基础配置，专为 Node 26 设计。它默认设置了：
- `target: "es2025"`：与 Node 26 支持的 ECMAScript 版本匹配
- `module: "nodenext"`：符合现代 Node.js 的模块解析方式
- `lib` 包含 `es2025` 及一些新的集合类型 API

相比继续使用 Node 20 的配置，这样能让 TypeScript 正确识别 Node 26 原生支持的语法和 API，避免类型检查时误报“属性不存在”之类的错误。

### 补充提醒

你的 `rootDir` 和 `outDir` 保持不变即可，它们控制的是源码和输出目录，与 Node 版本无关。改完后建议运行一次 `npx tsc --showConfig` 确认配置已生效。另外，Node 26 本身对 TypeScript 有实验性的类型剥离支持，但如果你依赖 `tsconfig.json` 中的 `paths` 别名或需要完整的类型检查，仍然建议使用 `tsc` 或 `tsx` 来编译/运行。
