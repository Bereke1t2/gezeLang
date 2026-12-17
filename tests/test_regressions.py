"""
test_regressions.py — Tests for bugs found in review:
runtime line numbers, %gezelang line magic, --emit --sourcemap output,
keyword data checks, and keyword table parity across Python / WASM / JS.
"""
import ast
import json
import os
import re
import subprocess
import sys
from pathlib import Path

import pytest

from gezeLang.adapter import AdapterRegistry

ROOT = Path(__file__).resolve().parent.parent
ADAPTERS = ROOT / 'gezeLang' / 'adapters'


def _run_cli(*args, cwd):
    return subprocess.run(
        [sys.executable, '-m', 'gezeLang.cli', *args],
        cwd=cwd, capture_output=True, text=True, encoding='utf-8',
        env={**os.environ, 'PYTHONPATH': str(ROOT), 'PYTHONIOENCODING': 'utf-8'},
    )


def test_runtime_error_reports_original_line(tmp_path):
    """Comments and blank lines before the error must not shift the reported line."""
    src = tmp_path / 'err.amh'
    src.write_text('# አስተያየት\n\nሀ = 1\n\nለ = ሀ / 0\n', encoding='utf-8')
    res = _run_cli(str(src), cwd=tmp_path)
    assert res.returncode == 1
    assert 'መስመር 5' in res.stderr
    assert 'ለ = ሀ / 0' in res.stderr


def test_emit_with_sourcemap_is_valid_python(tmp_path):
    """The emitted .py must parse, and the map must describe the emitted lines."""
    src = tmp_path / 'prog.amh'
    src.write_text('# ሙከራ\n\nስራ ደምር(ሀ, ለ):\n    መልስ ሀ + ለ\n\nአሳይ(ደምር(1, 2))\n', encoding='utf-8')
    res = _run_cli(str(src), '--emit', '--sourcemap', cwd=tmp_path)
    assert res.returncode == 0, res.stderr

    out = (tmp_path / 'prog.py').read_text(encoding='utf-8')
    ast.parse(out)
    assert '# sourceMappingURL=prog.py.map' in out

    from gezeLang.sourcemap import SourceMapConsumer
    consumer = SourceMapConsumer((tmp_path / 'prog.py.map').read_text(encoding='utf-8'))
    out_lines = out.splitlines()
    ret_line = next(i for i, l in enumerate(out_lines, 1) if 'return' in l)
    assert consumer.lookup(ret_line, 0)['line'] == 4


def test_line_magic_executes():
    pytest.importorskip("IPython", reason="IPython is optional and not installed")
    from IPython.terminal.interactiveshell import TerminalInteractiveShell
    shell = TerminalInteractiveShell.instance()
    shell.run_line_magic('load_ext', 'gezeLang')
    shell.run_line_magic('gezelang', 'ቁጥር_ለመስመር = 6 * 7')
    assert shell.user_ns.get('ቁጥር_ለመስመር') == 42


def _load_json_tables():
    tables = {}
    for d in sorted(ADAPTERS.iterdir()):
        data = json.loads((d / 'keywords.json').read_text(encoding='utf-8'))
        tables[d.name] = {k: v for k, v in data.items() if not k.startswith('$')}
    return tables


@pytest.mark.parametrize('lang', sorted(p.name for p in ADAPTERS.iterdir()))
def test_keywords_are_identifiers_and_reversible(lang):
    """Every keyword must be one identifier token, and the reverse map must be lossless."""
    table = _load_json_tables()[lang]
    bad = [k for k in table if not k.isidentifier()]
    assert not bad, f"{lang}: keywords that are not single identifiers: {bad}"
    targets = list(table.values())
    dups = sorted({v for v in targets if targets.count(v) > 1})
    assert not dups, f"{lang}: several keywords map to {dups}, reverse transpile loses one"


def test_wasm_and_js_tables_match_json():
    """The keyword tables are copied into C and JS by hand: keep them in sync."""
    json_tables = _load_json_tables()

    c_src = (ROOT / 'wasm' / 'gezelang_wasm.c').read_text(encoding='utf-8')
    c_tables = {
        m.group(1): dict(re.findall(r'\{"([^"]+)", "([^"]+)"\}', m.group(2)))
        for m in re.finditer(r'static const KwPair pairs_(\w+)\[\] = \{(.*?)\};', c_src, re.S)
    }

    js_src = (ROOT / 'website' / 'assets' / 'keywords.js').read_text(encoding='utf-8')
    js_obj = js_src[js_src.index('{'):js_src.index('\n};') + 2]
    js_tables = {k: v['keywords'] for k, v in json.loads(js_obj).items()}

    assert c_tables == json_tables
    assert js_tables == json_tables


def test_all_adapters_load():
    assert len(AdapterRegistry.list_langs()) == len(list(ADAPTERS.iterdir()))
