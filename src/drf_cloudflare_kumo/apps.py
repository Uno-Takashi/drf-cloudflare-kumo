from django.apps import AppConfig


class DRFCloudflareKumoConfig(AppConfig):
    name = "drf_cloudflare_kumo"
    verbose_name = "REST framework in Kumo"

    def ready(self) -> None:
        from . import checks  # noqa: F401
