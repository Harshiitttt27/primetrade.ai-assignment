from django.contrib import admin
from django.urls import path, include

from rest_framework.permissions import AllowAny

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from drf_yasg.views import get_schema_view
from drf_yasg import openapi


schema_view = get_schema_view(

    openapi.Info(
        title="Task API",
        default_version='v1',
    ),

    public=True,
    permission_classes=[AllowAny],
)

urlpatterns = [

    path('admin/', admin.site.urls),

    path(
        'api/v1/auth/',
        include('accounts.urls')
    ),

    path(
        'api/v1/login/',
        TokenObtainPairView.as_view(),
        name='login'
    ),

    path(
        'api/v1/token/refresh/',
        TokenRefreshView.as_view(),
        name='token_refresh'
    ),

    path(
        'api/v1/tasks/',
        include('tasks.urls')
    ),

    path(
        'swagger/',
        schema_view.with_ui(
            'swagger',
            cache_timeout=0
        ),
        name='swagger'
    ),
]