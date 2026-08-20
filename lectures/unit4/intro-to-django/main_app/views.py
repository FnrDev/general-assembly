from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Pet
from .serializers import PetSerializer


# Create your views here.
@api_view(['GET', 'POST']) # restrict my views function to only some HTTP methods
def first_route(request):
    if request.method == 'POST':
        new_pet = Pet.objects.create(name='My Cat', breed='Egyptian', age=4)
        print(new_pet)
        return Response({'name': 'new ahmed'})
    
    if request.method == 'GET':
        all_pets = Pet.objects.all()
        serializers = PetSerializer(all_pets, many=True)
        print(all_pets)
        return Response(serializers.data)


@api_view(['GET', 'POST']) # restrict my views function to only some HTTP methods
def israa_route(request):
    return Response({'name': 'israa'})

@api_view(['GET', 'PUT', 'DELETE'])
def pet_details(request, id):
    pet = Pet.objects.get(id=id)

    if request.method == 'GET':
        serializer = PetSerializer(pet)
        return Response(serializer.data)
    
    if request.method == 'PUT':
        serializer = PetSerializer(pet, data=request.data)
        serializer.is_valid(raise_exception=True)

        serializer.save()

        return Response(serializer.data)

    