import yaml, json, sys
try:
    with open('cases/dh-01/tests/opening_grants.yml', 'r', encoding='utf8') as f:
        d = yaml.safe_load(f)
    print('OK:', json.dumps(d, ensure_ascii=False)[:200])
except Exception as e:
    print('ERROR:', type(e).__name__, e)
    sys.exit(1)