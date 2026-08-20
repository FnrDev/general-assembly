from django.urls import path
from . import views


urlpatterns = [
    path('ahmed/', views.first_route),
    path('israa/', views.israa_route),
    path('pets/<int:id>/', views.pet_details)
]
