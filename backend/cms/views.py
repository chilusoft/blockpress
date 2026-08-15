from rest_framework import status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from django.contrib.auth.models import User

from .models import CmsPage, CmsArticle, CmsPodcast, CmsInquiry
from .serializers import (
    LoginSerializer,
    CmsPageListSerializer,
    CmsPageDetailSerializer,
    CmsArticleListSerializer,
    CmsArticleDetailSerializer,
    CmsPodcastSerializer,
    CmsInquirySerializer,
)


def user_payload(user):
    return {
        'email': user.email or user.username,
        'name': user.get_full_name() or user.username,
        'is_staff': user.is_staff,
        'is_superuser': user.is_superuser,
    }


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def login_view(request):
    serializer = LoginSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    email = serializer.validated_data['email']
    password = serializer.validated_data['password']
    user = authenticate(request, username=email, password=password)
    if user is None:
        user = User.objects.filter(email__iexact=email).first()
        if user and user.check_password(password):
            pass
        else:
            user = None
    if user is None:
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
    if not (user.is_staff or user.is_superuser):
        return Response({'error': 'CMS editor access required'}, status=status.HTTP_403_FORBIDDEN)
    refresh = RefreshToken.for_user(user)
    return Response({
        'access': str(refresh.access_token),
        'refresh': str(refresh),
        **user_payload(user),
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def me_view(request):
    return Response(user_payload(request.user))


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def cms_page_list(request):
    pages = CmsPage.objects.filter(is_published=True)
    return Response(CmsPageListSerializer(pages, many=True).data)


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def cms_page_detail(request, slug):
    try:
        page = CmsPage.objects.get(slug=slug, is_published=True)
    except CmsPage.DoesNotExist:
        return Response({'error': 'Page not found'}, status=status.HTTP_404_NOT_FOUND)
    return Response(CmsPageDetailSerializer(page).data)


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def cms_article_list(request):
    articles = CmsArticle.objects.filter(is_published=True)
    return Response(CmsArticleListSerializer(articles, many=True).data)


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def cms_article_detail(request, slug):
    try:
        article = CmsArticle.objects.get(slug=slug, is_published=True)
    except CmsArticle.DoesNotExist:
        return Response({'error': 'Article not found'}, status=status.HTTP_404_NOT_FOUND)
    return Response(CmsArticleDetailSerializer(article).data)


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def cms_podcast_list(request):
    podcasts = CmsPodcast.objects.filter(is_published=True)
    return Response(CmsPodcastSerializer(podcasts, many=True).data)


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def cms_inquiry_create(request):
    serializer = CmsInquirySerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    serializer.save()
    return Response({'message': 'Inquiry received'}, status=status.HTTP_201_CREATED)
