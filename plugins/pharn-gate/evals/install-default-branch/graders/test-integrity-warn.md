---
# the default install writes test-integrity: warn on the pharn-gate step
type: regex
pattern: 'pharn-dev/pharn-gate@[0-9a-f]{40}[^\n]*\n(?:[ \t]+(?![ \t-])[^\n]*\n)*?[ \t]+test-integrity:[ \t]*["'']?warn\b'
target:
  source: file
  path: .github/workflows/pharn-gate.yml
---
