from rest_framework.viewsets import ModelViewSet
from .models import Employee
from .serializers import EmployeeSerializer


class EmployeeViewSet(ModelViewSet):

    queryset = Employee.objects.all().order_by('-id')
    serializer_class = EmployeeSerializer