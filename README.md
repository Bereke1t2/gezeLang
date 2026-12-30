<div align="center">

# ጌዜ ቋንቋ · GezeLang 🇪🇹⚡

**Write Python in Amharic and 14 other Ethiopian languages**

*ፕሮግራሚንግ በእናታችን ቋንቋ — Programming in our mother tongue across 15 Ethiopic dialects*

[![CI](https://github.com/Bereke1t2/gezeLang/actions/workflows/ci.yml/badge.svg)](https://github.com/Bereke1t2/gezeLang/actions/workflows/ci.yml)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Bereke1t2/gezeLang/blob/main/notebooks/Google_Colab_GezeLang_Demo.ipynb)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

[🌐 Website](https://Bereke1t2.github.io/gezeLang) ·
[▶ WASM Playground](https://Bereke1t2.github.io/gezeLang/playground.html) ·
[📓 Colab Notebook](https://colab.research.google.com/github/Bereke1t2/gezeLang/blob/main/notebooks/Google_Colab_GezeLang_Demo.ipynb) ·
[🏗️ Architecture](ARCHITECTURE.md) ·
[📖 Docs](https://Bereke1t2.github.io/gezeLang/docs/)

</div>

---

## ⚡ Key Architectural Highlights

- **🚀 Fast enough for big files**: transpiles a 1MB file in under 0.6s in pure Python, faster with the optional C lexer (numbers below).
- **🌐 WebAssembly-Powered Playground**: In-browser IDE supporting **15 Ethiopic dialects and regional languages** with real-time bidirectional conversion and in-browser WASM Python execution.
- **🔄 Bidirectional Reverse Transpiler (`Python ↔ GezeLang`)**: Convert existing Python codebases into Ethiopic script and check that the AST is unchanged after a round trip:
  $$\text{AST}(\text{Forward}(\text{Reverse}(C))) \equiv \text{AST}(C)$$
- **🗺️ V3 Source Maps**: RFC-compliant Base64 VLQ source maps allowing browser DevTools stepping and precise runtime traceback redirection to original `.amh` lines.
- **📓 Google Colab & Jupyter Kernel Magic**: Seamless `%load_ext gezelang` and `%%gezelang` cell magic sharing state with standard Python scientific libraries (NumPy, PyTorch, Pandas).
- **💡 Language Server Protocol (LSP)**: Complete JSON-RPC 2.0 language server (`gezeLang --lsp`) delivering real-time diagnostics, autocompletion, hover documentation, and go-to-definition.

---

## 🏗️ Architecture Overview

```mermaid
flowchart LR
    subgraph Sources ["1. Source Code"]
        ETH["Ethiopic Script (.amh, .geez, .tgr)"]
        PY["Standard Python (.py)"]
    end

    subgraph Core ["2. Transpiler Engine"]
        WASM["WebAssembly Core Engine"]
        LEX["OromLexer Scanner"]
        REV["ReverseLexer (Python → Ethiopic)"]
        ADAPT["15 Dialect Adapters"]
        PARSE["AST Parser & Normalizer"]
        SMAP["V3 Source Map (Base64 VLQ)"]
    end

    subgraph Ecosystem ["3. Tooling Ecosystem"]
        COLAB["Google Colab (%%gezelang)"]
        LSP["LSP Server (VS Code / Neovim)"]
        WEB["WASM Browser Playground"]
        CPY["CPython 3.9-3.14 Runtime"]
    end

    ETH --> WASM & LEX
    PY --> REV
    REV --> ETH
    ADAPT -.-> LEX & REV & WASM
    LEX --> PARSE
    PARSE --> SMAP
    PARSE --> CPY
    SMAP --> WEB & CPY
    PARSE --> COLAB & LSP
```

---

## 🚀 Interactive Google Colab Demo

Run GezeLang directly in your browser with zero installation:

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Bereke1t2/gezeLang/blob/main/notebooks/Google_Colab_GezeLang_Demo.ipynb)

```python
!pip install git+https://github.com/Bereke1t2/gezeLang.git
%load_ext gezelang

%%gezelang
ስራ ደምር(ሀ, ለ):
    መልስ ሀ + ለ

አሳይ(f"ውጤት: {ደምር(15, 27)}")
```

Functions and variables created in `%%gezelang` cells immediately persist in your notebook and can be called from standard Python cells!

---

## 📊 Benchmark

Run it yourself with `gezeLang --bench`. It transpiles a generated 1MB Amharic file. Three runs of each on one Linux laptop:

| Setup | Time for 1MB |
|---|---|
| Pure Python (default install) | 0.29s to 0.55s |
| With the C lexer compiled | 0.08s to 0.21s |

The C lexer is optional and is not built by `pip`. To use it, clone the repo and run:

```bash
gcc -O3 -shared -fPIC -o gezeLang/_fast_lexer.so gezeLang/_fast_lexer.c
pip install -e .
```

`tests/test_batch_perf.py` fails if a 1MB file takes 0.6s or more.

---

## 🇪🇹 15 Supported Ethiopic Dialects & Languages

GezeLang includes first-class support for 15 languages and regional variations:

| Dialect Key | Language / Region | Function (`def`) | Condition (`if`) | Return (`return`) |
|---|---|---|---|---|
| `amharic` | አማርኛ (Standard Amharic) | `ስራ` | `ከሆነ` | `መልስ` |
| `geez` | ግዕዝ (Classical Ge'ez) | `ግበር` | `ለእመ` | `አግብእ` |
| `tigrinya` | ትግርኛ (Tigrinya) | `ስራ` | `እንተድኣ` | `መልስ` |
| `gurage` | ጉራጊኛ (Gurage) | `ኤፑ` | `ተኾነ` | `አውጣ` |
| `amharic_gojjam` | የጎጃም አማርኛ (Gojjami) | `ስራ` | `እንደሆን` | `መልስ` |
| `amharic_gondar` | የጎንደር አማርኛ (Gondari) | `ስራ` | `ቢሆን` | `መልስ` |
| `amharic_wollo` | የወሎ አማርኛ (Wollo) | `ስራ` | `እንደሆነ` | `መልስ` |
| `harari` | ሐረሪ (Harari) | `አሸ` | `ከሆነ` | `አውጣ` |
| `silte` | ስልጢኛ (Silt'e) | `ባለ` | `ተኾነ` | `አውጣ` |
| `wolaytta` | ወላይትኛ (Wolaytta) | `ኦሳ` | `ጊዲኮ` | `ዛራ` |
| `gamo` | ጋሞኛ (Gamo) | `ኦሳ` | `ጊዲኮ` | `ዛራ` |
| `gofa` | ጎፋኛ (Gofa) | `ኦሳ` | `ጊዲኮ` | `ዛራ` |
| `hadiyya` | ሀዲይኛ (Hadiyya) | `ኢሲማ` | `ቢክኪና` | `ጋጊሳ` |
| `kembatta` | ከምባቲኛ (Kembatta) | `አሶ` | `አናዳ` | `ዛዚ` |
| `oromo` | አፋን ኦሮሞ (Afaan Oromoo) | `dalagi` | `yoo` | `deebisi` |

---

## 🛠️ Installation & CLI Usage

### Install from GitHub
```bash
pip install git+https://github.com/Bereke1t2/gezeLang.git
```

### Command Line Interface
```bash
# 1. Transpile and execute Ethiopic script file
gezeLang program.amh

# 2. Select dialect (e.g. Tigrinya or Classical Ge'ez)
gezeLang program.geez --lang geez

# 3. Emit standard Python with RFC V3 Source Map
gezeLang program.amh --emit --sourcemap

# 4. Bidirectional Reverse Transpiler (Python → GezeLang)
gezeLang script.py --reverse --lang amharic

# 5. Check that the AST survives a round trip
gezeLang script.py --round-trip

# 6. Run live 1MB batch throughput benchmark
gezeLang --bench

# 7. Start Language Server Protocol (LSP) daemon on stdio
gezeLang --lsp

# 8. Interactive REPL
gezeLang
```

---

## 💡 Developer Tooling Integration

### VS Code Extension
The extension is not on the Marketplace yet. Install it from the file in this repo:
```bash
code --install-extension vscode-extension/amharicscript-1.0.0.vsix
```

### Language Server Protocol (Neovim / Cursor / Zed)
Add `gezeLang --lsp` as an LSP executable in your editor configuration:
```lua
-- Neovim nvim-lspconfig example
vim.api.nvim_create_autocmd("FileType", {
  pattern = "gezelang",
  callback = function()
    vim.lsp.start({
      name = "gezelang-lsp",
      cmd = { "gezeLang", "--lsp" },
      root_dir = vim.fs.dirname(vim.fs.find({ ".git", "pyproject.toml" }, { upward = true })[1]),
    })
  end,
})
```

---

## 🧪 Automated Test Suite

GezeLang is covered by **67 automated tests**, run in CI on every push:

```bash
pytest -v
```

```
tests/test_batch_perf.py ........ (1MB sub-0.6s parse times & 15 registered dialects)
tests/test_reverse.py ........... (Bidirectional transpiler & AST round-trip idempotency)
tests/test_ipython.py ........... (IPython extension & Google Colab %%gezelang magic)
tests/test_sourcemap.py ......... (V3 Source Map generator, Base64 VLQ codec, Tracebacks)
tests/test_lsp.py ............... (JSON-RPC 2.0 diagnostics, completions, hover, symbols)
tests/test_codegen.py ........... (Python AST generation & equivalence)
tests/test_explainer.py ......... (Amharic compiler diagnostics)
tests/test_lexer.py ............. (Unicode identifiers & token translations)
tests/test_stats.py ............. (Dialect corpus statistics)
============================== 67 passed ==============================
```

---

## 🏛️ Built At

**Adama Science and Technology University (ASTU)**  
School of Electrical Engineering and Computing (SOEEC)  
Department of Computer Science and Engineering  
Adama, Ethiopia

## 📄 License

MIT License — free for academic, personal, and commercial software development.

---
*ለኢትዮጵያ ተማሪዎች እና ገንቢዎች ሁሉ — Empowering the next generation of African computer scientists.*
