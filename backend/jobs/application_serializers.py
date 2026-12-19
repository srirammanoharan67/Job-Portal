from rest_framework import serializers
from .models import Application, Job
from .serializers import JobSerializer


class ApplicationSerializer(serializers.ModelSerializer):
    job_details = JobSerializer(source='job', read_only=True)

    class Meta:
        model = Application
        fields = ['id','job','job_details','applied_on','status']
        read_only_fields = ['id','job_details','applied_on','status']

    def validate_job(self, value):
        request = self.context.get('request')

        if Application.objects.filter(job=value, applicant=request.user).exists():
            raise serializers.ValidationError(
                "You have already applied for this job."
            )

        return value
