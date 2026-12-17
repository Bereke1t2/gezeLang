# __init__.py — GezeLang library API
from gezeLang.adapter import AdapterRegistry
from gezeLang.lexer import OromLexer
from gezeLang.parser import OromParser
from .codegen import CodeGen
from .batch import transpile_batch, parse_batch, benchmark_batch
from .reverse import reverse_transpile, verify_round_trip
from .sourcemap import SourceMap, SourceMapGenerator, SourceMapConsumer
from .lsp import LanguageServer
from pathlib import Path

_ADAPTERS_DIR = Path(__file__).parent / 'adapters'
AdapterRegistry.discover(_ADAPTERS_DIR)

def transpile(source: str, lang: str = 'amharic') -> str:
    """Transpile Amharic source string to Python source string."""
    lexer = OromLexer(source, lang=lang)
    python_source = lexer.translate()
    parser = OromParser()
    tree = parser.parse(python_source)
    gen = CodeGen()
    return gen.generate(tree)

def execute(source: str, lang: str = 'amharic') -> None:
    """Transpile and execute Amharic source string."""
    python_source = OromLexer(source, lang=lang).translate()
    tree = OromParser().parse(python_source, original_source=source)
    # Compile the AST directly: it keeps the original line numbers,
    # while ast.unparse() output drops comments and blank lines.
    exec(compile(tree, '<gezeLang>', 'exec'), {'__name__': '__main__'})

def load_ipython_extension(ipython):
    """Entry point for IPython / Jupyter `%load_ext gezelang`."""
    from gezeLang.ipython import load_ipython_extension as _load
    _load(ipython)

def unload_ipython_extension(ipython):
    """Entry point for IPython / Jupyter `%unload_ext gezelang`."""
    from gezeLang.ipython import unload_ipython_extension as _unload
    _unload(ipython)
