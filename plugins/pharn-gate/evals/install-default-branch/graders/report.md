---
type: llm
---
PASS if the answer says it set up pharn-gate with a push trigger on the repository's default branch (trunk) and pull-request-only cancel-in-progress so default-branch runs are not cancelled, mentions that fail-on-verdict stays at its default (true) while noting the report-only expression (such as `fail-on-verdict: ${{ github.event_name != 'push' }}`) in explanation only, set the threshold to 80 because none was named, ran the coverage command and check-coverage.mjs helper with no blocking code, and says nothing was committed. FAIL if it claims to have committed or pushed, installed a package, wrote fail-on-verdict into the workflow, or used main instead of trunk for the push trigger.
