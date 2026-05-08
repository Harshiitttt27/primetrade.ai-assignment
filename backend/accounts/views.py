from rest_framework import generics

from drf_yasg.utils import swagger_auto_schema

from .serializers import RegisterSerializer


class RegisterView(generics.CreateAPIView):

    serializer_class = RegisterSerializer

    @swagger_auto_schema(
        operation_description="Register user",
        request_body=RegisterSerializer
    )

    def post(self, request, *args, **kwargs):
        return self.create(request, *args, **kwargs)