from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404

from drf_yasg.utils import swagger_auto_schema

from .models import Task
from .serializers import TaskSerializer
from .permissions import IsAdminOrOwner


class TaskListCreateView(APIView):

    permission_classes = [IsAuthenticated]

    # GET ALL TASKS
    @swagger_auto_schema(
        operation_description="Get all tasks",

        responses={
            200: """
            [
                {
                    "id": 1,
                    "title": "Assignment",
                    "description": "Complete backend assignment",
                    "completed": false,
                    "created_by": 1,
                    "created_at": "2026-05-08T10:00:00Z"
                }
            ]
            """
        }
    )

    def get(self, request):

        if request.user.is_staff:
            tasks = Task.objects.all()
        else:
            tasks = Task.objects.filter(
                created_by=request.user
            )

        serializer = TaskSerializer(
            tasks,
            many=True
        )

        return Response(serializer.data)

    # CREATE TASK
    @swagger_auto_schema(
        operation_description="Create a new task",

        request_body=TaskSerializer,

        responses={
            201: """
            {
                "id": 1,
                "title": "Assignment",
                "description": "Complete backend assignment",
                "completed": false,
                "created_by": 1,
                "created_at": "2026-05-08T10:00:00Z"
            }
            """
        }
    )

    def post(self, request):

        serializer = TaskSerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save(
                created_by=request.user
            )

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class TaskDetailView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsAdminOrOwner
    ]

    def get_object(self, pk):

        return get_object_or_404(
            Task,
            id=pk
        )

    # GET SINGLE TASK
    @swagger_auto_schema(
        operation_description="Get single task",

        responses={
            200: """
            {
                "id": 1,
                "title": "Assignment",
                "description": "Complete backend assignment",
                "completed": false,
                "created_by": 1,
                "created_at": "2026-05-08T10:00:00Z"
            }
            """
        }
    )

    def get(self, request, pk):

        task = self.get_object(pk)

        self.check_object_permissions(
            request,
            task
        )

        serializer = TaskSerializer(task)

        return Response(serializer.data)

    # FULL UPDATE
    @swagger_auto_schema(
        operation_description="Update full task",

        request_body=TaskSerializer,

        responses={
            200: """
            {
                "id": 1,
                "title": "Updated Task",
                "description": "Updated description",
                "completed": true,
                "created_by": 1,
                "created_at": "2026-05-08T10:00:00Z"
            }
            """
        }
    )

    def put(self, request, pk):

        task = self.get_object(pk)

        self.check_object_permissions(
            request,
            task
        )

        serializer = TaskSerializer(
            task,
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    # PARTIAL UPDATE
    @swagger_auto_schema(
        operation_description="Partially update task",

        request_body=TaskSerializer,

        responses={
            200: """
            {
                "id": 1,
                "title": "Partially Updated Task",
                "description": "Backend assignment",
                "completed": true
            }
            """
        }
    )

    def patch(self, request, pk):

        task = self.get_object(pk)

        self.check_object_permissions(
            request,
            task
        )

        serializer = TaskSerializer(
            task,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    # DELETE TASK
    @swagger_auto_schema(
        operation_description="Delete task",

        responses={
            204: """
            {
                "message": "Task deleted successfully"
            }
            """
        }
    )

    def delete(self, request, pk):

        task = self.get_object(pk)

        self.check_object_permissions(
            request,
            task
        )

        task.delete()

        return Response(
            {
                "message": "Task deleted successfully"
            },
            status=status.HTTP_204_NO_CONTENT
        )