from pathlib import Path
import yaml, jsonschema

SCHEMA_PATH = Path(__file__).resolve().parents[2] / "nfork.schema.yaml"

def load_recipe(path):
    with open(path, "r", encoding="utf-8") as f:
        return yaml.safe_load(f)

def validate_recipe(obj):
    import yaml as _yaml
    import jsonschema as _js
    with open(SCHEMA_PATH, "r", encoding="utf-8") as f:
        schema = yaml.safe_load(f)
    _js.validate(instance=obj, schema=schema)
    return True
