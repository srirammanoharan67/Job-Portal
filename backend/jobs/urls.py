from django.urls import path
from .views import (
    JobListAPIView,
    JobDetailAPIView,
    ApplyJobAPIView,
    MyApplicationsAPIView
)

urlpatterns = [
    path('jobs/', JobListAPIView.as_view(), name='job-list'),
    path('jobs/<int:pk>/', JobDetailAPIView.as_view(), name='job-detail'),

    path('applications/', ApplyJobAPIView.as_view(), name='apply-job'),
    path('applications/my/', MyApplicationsAPIView.as_view(), name='my-applications'),
]
