<div align="center">

<img src="https://raw.githubusercontent.com/uiwwsw/hangulscript/main/site/icon.svg" alt="HangulScript logo" width="80" height="80">

<h1>HangulScript · 한글스크립트</h1>

<p>A Korean programming language: write code in Hangul sentences, get TypeScript-level type checking, run it as JavaScript.</p>

[![npm](https://img.shields.io/npm/v/@uiwwsw/hangulscript?style=flat-square)](https://www.npmjs.com/package/@uiwwsw/hangulscript)
[![license](https://img.shields.io/github/license/uiwwsw/hangulscript?style=flat-square)](https://github.com/uiwwsw/hangulscript/blob/main/LICENSE)
[![CI](https://img.shields.io/github/actions/workflow/status/uiwwsw/hangulscript/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/uiwwsw/hangulscript/actions/workflows/ci.yml)
[![node](https://img.shields.io/node/v/@uiwwsw/hangulscript?style=flat-square)](https://nodejs.org/)
[![built on TypeScript](https://img.shields.io/badge/built%20on-TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://github.com/microsoft/TypeScript)

[Playground](https://hangulscript.vercel.app/) · [Docs (English)](https://hangulscript.vercel.app/en/) · [Grammar (Korean)](LANGUAGE.md) · [VS Code extension](extensions/vscode/README.md) · [npm](https://www.npmjs.com/package/@uiwwsw/hangulscript) · [Changelog](CHANGELOG.md) · [한국어](README.ko.md)

</div>

## What it is

HangulScript is a Korean-language programming language that compiles to TypeScript. You write `.hgs` files in Korean sentences; the compiler turns them into TypeScript, type-checks them with the TypeScript compiler, and emits `.js` and `.d.ts`.

```text
이름은 "세상"이다

인사(누구: 문자열)를 정의한다:
    돌려주기 "안녕, " + 누구 + "!"

출력(인사(이름))
```

That reads as "name is 'world'; define greet(who: string): return 'Hello, ' + who + '!'; print(greet(name))".

## Why use it

- **Korean sentences, TypeScript type safety.** Checking is done by the TypeScript compiler in strict mode, so type errors are caught to the same standard.
- **Works with the JavaScript ecosystem.** Output is ES module `.js` plus `.d.ts`, so npm packages work as they are and TypeScript projects can import it. React and Vue projects use it through a Vite plugin.
- **Real editor tooling.** The VS Code extension provides syntax highlighting, formatting, diagnostics, type information, go to definition and completion.
- **Nothing to install to try it.** Run code in the online playground and share it by link.
- **61 built-in Korean functions** for lists, sets, dictionaries, sorting, strings and validation.

## What works now

- `ksc run file.hgs`: run directly in Node.js
- `ksc build`: emit `.js` and `.d.ts` (`--typescript` emits TypeScript)
- `ksc --check`: type-check only
- Node loader `@uiwwsw/hangulscript/register`
- Vite plugin `@uiwwsw/hangulscript/vite`: fails the build on syntax or type errors
- 61 Korean built-in functions (lists, sets, dictionaries, copying, sorting, numbers, strings, validation, UI)
- VS Code extension: syntax highlighting, document formatting, diagnostics, type information, go to definition, scoped completion, snippets
- Online playground: runs code for up to 2 seconds in an isolated iframe and Worker, with share links

## Not yet / planned

- A standalone parser, type checker and runtime (today: line-based rules plus TypeScript)
- Source maps that point at the original `.hgs`
- LSP, full property completion, auto import, rename, debugger, VS Code for the web
- Natural-language expressions such as "3 더하기 5는?" ("what is 3 plus 5?"); only a design proposal exists
- Tab indentation, multi-line expressions
- Korean aliases for every JavaScript API, database and external API integrations
- Isolation and time limits for `ksc run` (use it only with code you trust)
- Incremental builds, watch, building dependencies outside the entry folder
- A 1.0 compatibility promise. This is 0.x, so grammar and APIs may change

## Install

Requires Node.js 20.19 or later.

```bash
npm install --save-dev @uiwwsw/hangulscript
```

`hello.hgs`:

```text
이름은 "세상"이다

인사(누구: 문자열)를 정의한다:
    돌려주기 "안녕, " + 누구 + "!"

출력(인사(이름))
```

```bash
npx ksc run hello.hgs
```

## Docs

- [English overview](https://hangulscript.vercel.app/en/)
- [Full README in Korean (grammar, functions, API, React and Vue, performance, sharing, releases)](https://github.com/uiwwsw/hangulscript/blob/main/docs/README-full.md)
- [Official docs (Korean)](https://hangulscript.vercel.app/docs/)
- [Roadmap (Korean)](https://github.com/uiwwsw/hangulscript/blob/main/docs/ROADMAP.md)
- [Architecture and dependencies (Korean)](https://github.com/uiwwsw/hangulscript/blob/main/docs/architecture.md)

## License

[MIT](https://github.com/uiwwsw/hangulscript/blob/main/LICENSE)
