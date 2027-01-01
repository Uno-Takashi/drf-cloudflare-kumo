# Contract: what projects can rely on

A change of these needs a new major version.

| | |
|---|---|
| App | `"drf_cloudflare_kumo"` in `INSTALLED_APPS`, before `"rest_framework"` |
| Setting | `DRF_CLOUDFLARE_KUMO` with the options of [options.md](../../../docs/options.md) |
| Checks | `drf_cloudflare_kumo.E001` order, `E002` wrong value, `E003` a string for a list, `W001` unknown option |
| Templates | `rest_framework/base.html`, `admin.html` and `login_base.html` with all blocks of REST framework |
| Stylesheets | Everything is in cascade layers, so that a stylesheet of a project wins |

Not part of it: the templates in `drf_cloudflare_kumo/`, the variables with `--dr-`, the names of the built files and the names of
the layers.
