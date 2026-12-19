from django.contrib import admin
from .models import Job, Application


@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ('title', 'company_name', 'location', 'job_type', 'is_active')
    list_filter = ('job_type', 'is_active')
    search_fields = ('title', 'company_name', 'location')


@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = ('applicant', 'job', 'applied_on', 'status')
    list_filter = ('status', 'applied_on')
    search_fields = ('applicant__username', 'job__title')
    list_editable = ('status',)
