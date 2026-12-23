
"""
URL configuration for config project.
"""

from django.contrib import admin
from django.urls import path, include
from django.views.generic import RedirectView

urlpatterns = [
    path(
        '',
        RedirectView.as_view(
            url='https://job-portal-frontend-t6fj.onrender.com',
            permanent=False
        ),
        name='home'
    ),
    path('admin/', admin.site.urls),
    path('api/', include('jobs.urls')),
    path('api/auth/', include('accounts.urls')),
]
