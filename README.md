# drf-cloudflare-kumo

[![CI](https://github.com/Uno-Takashi/drf-cloudflare-kumo/actions/workflows/ci.yml/badge.svg)](https://github.com/Uno-Takashi/drf-cloudflare-kumo/actions/workflows/ci.yml)
[![Coverage](https://img.shields.io/endpoint?url=https%3A%2F%2Fdrf-cloudflare-kumo.u-not.app%2Fcoverage%2Fbadge.json)](https://drf-cloudflare-kumo.u-not.app/coverage/)
[![PyPI](https://img.shields.io/pypi/v/drf-cloudflare-kumo)](https://pypi.org/project/drf-cloudflare-kumo/)

The [browsable API](https://www.django-rest-framework.org/topics/browsable-api/) of Django REST framework in the design
of [Kumo](https://kumo-ui.com): lists, details, forms, filters, pages, the sign-in page and the pages of `AdminRenderer`.

![A detail page, and a list in dark mode](docs/images/overview.png)

- **One line to install.** The theme only replaces stylesheets. The HTML and the scripts are those of REST framework,
  and your own `rest_framework/api.html` keeps working.
- **Light and dark**, following the system of the visitor or fixed. The code in the answers has colours for both.
- **For phones, too**: buttons, forms, boxes and tables fit into a narrow window.
- **Tested** in Chromium, Firefox and WebKit: the contrast on all pages, the menus, tabs and boxes, and the look of the
  parts against Kumo itself.

[Look at all pages in the preview](https://drf-cloudflare-kumo.u-not.app/).

## Installation

Python 3.10 or later, Django 5.2 or later, Django REST framework 3.15 or later.

```bash
pip install drf-cloudflare-kumo
```

Put the theme **before** `rest_framework`:

```python
INSTALLED_APPS = [
    "drf_cloudflare_kumo",
    # ...
    "rest_framework",
]
```

That is all. A few things are options:

```python
DRF_CLOUDFLARE_KUMO = {
    "SITE_NAME": "Bookshop",
    "COLOR_SCHEME": "dark",
}
```

## Documentation

- [Installation](docs/installation.md): requirements, own templates
- [Options](docs/options.md): name, logo, colours
- [How it works](docs/how-it-works.md): how the stylesheets are made
- [Limits](docs/limits.md): what the theme does not do
- [Development](docs/development.md): tests, architecture, releases
- [Changelog](CHANGELOG.md)

## Licence

MIT. Parts of Kumo, Tailwind CSS and Phosphor Icons are included; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

This project is not affiliated with, endorsed by or supported by Cloudflare or the Django REST framework project. "Cloudflare" and
"Kumo" name the design that it follows and the library that it takes it from. It contains no logo of Cloudflare.
