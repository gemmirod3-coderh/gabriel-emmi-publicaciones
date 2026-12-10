# Draft-only static SOM PDF fix
- [x] Obtain official SOM v3 PDF and verify exact 717,780 bytes and SHA-256.
- [x] Replace the root runtime proxy with public/som-v3.pdf; redirect the legacy URL and remove the unused helper.
- [x] Restore same-origin Scholar PDF metadata without changing bibliographic identity.
- [x] Verify 9 tests across 3 files; automatic build OK; PDF has 44 pages; draft static response HTTP 200 application/pdf, no redirect, exact bytes and SHA-256.
- [x] Keep all changes in this draft; do not publish or deploy.
