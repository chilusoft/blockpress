from rest_framework import status, permissions
from rest_framework.decorators import api_view, permission_classes, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from rest_framework.response import Response

from cms.models import CmsPage, CmsArticle, CmsPodcast, CmsInquiry, CmsMedia
from cms.permissions import IsCmsEditor
from cms.serializers import (
    CmsAdminPageSerializer,
    CmsAdminArticleSerializer,
    CmsAdminPodcastSerializer,
    CmsAdminInquirySerializer,
    CmsMediaSerializer,
)


CMS_EDITOR = [permissions.IsAuthenticated, IsCmsEditor]


@api_view(['GET'])
@permission_classes(CMS_EDITOR)
def cms_admin_overview(request):
    return Response({
        'pages': CmsPage.objects.count(),
        'articles': CmsArticle.objects.count(),
        'podcasts': CmsPodcast.objects.count(),
        'inquiries': CmsInquiry.objects.filter(is_read=False).count(),
        'media': CmsMedia.objects.count(),
    })


@api_view(['GET', 'POST'])
@permission_classes(CMS_EDITOR)
def cms_admin_page_list(request):
    if request.method == 'GET':
        pages = CmsPage.objects.all()
        serializer = CmsAdminPageSerializer(pages, many=True)
        return Response(serializer.data)

    serializer = CmsAdminPageSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    page = serializer.save()
    return Response(CmsAdminPageSerializer(page).data, status=status.HTTP_201_CREATED)


@api_view(['GET', 'PUT', 'PATCH'])
@permission_classes(CMS_EDITOR)
def cms_admin_page_detail(request, slug):
    try:
        page = CmsPage.objects.get(slug=slug)
    except CmsPage.DoesNotExist:
        return Response({'error': 'Page not found'}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        return Response(CmsAdminPageSerializer(page).data)

    serializer = CmsAdminPageSerializer(page, data=request.data, partial=request.method == 'PATCH')
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data)


@api_view(['GET', 'POST'])
@permission_classes(CMS_EDITOR)
def cms_admin_article_list(request):
    if request.method == 'GET':
        articles = CmsArticle.objects.all()
        return Response(CmsAdminArticleSerializer(articles, many=True).data)

    serializer = CmsAdminArticleSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    article = serializer.save()
    return Response(CmsAdminArticleSerializer(article).data, status=status.HTTP_201_CREATED)


@api_view(['GET', 'PUT', 'PATCH', 'DELETE'])
@permission_classes(CMS_EDITOR)
def cms_admin_article_detail(request, slug):
    try:
        article = CmsArticle.objects.get(slug=slug)
    except CmsArticle.DoesNotExist:
        return Response({'error': 'Article not found'}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        return Response(CmsAdminArticleSerializer(article).data)
    if request.method == 'DELETE':
        article.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    serializer = CmsAdminArticleSerializer(
        article,
        data=request.data,
        partial=request.method == 'PATCH',
    )
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data)


@api_view(['GET', 'POST'])
@permission_classes(CMS_EDITOR)
def cms_admin_podcast_list(request):
    if request.method == 'GET':
        podcasts = CmsPodcast.objects.all()
        return Response(CmsAdminPodcastSerializer(podcasts, many=True).data)

    serializer = CmsAdminPodcastSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    podcast = serializer.save()
    return Response(CmsAdminPodcastSerializer(podcast).data, status=status.HTTP_201_CREATED)


@api_view(['GET', 'PUT', 'PATCH', 'DELETE'])
@permission_classes(CMS_EDITOR)
def cms_admin_podcast_detail(request, pk):
    try:
        podcast = CmsPodcast.objects.get(pk=pk)
    except CmsPodcast.DoesNotExist:
        return Response({'error': 'Podcast not found'}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        return Response(CmsAdminPodcastSerializer(podcast).data)
    if request.method == 'DELETE':
        podcast.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    serializer = CmsAdminPodcastSerializer(
        podcast,
        data=request.data,
        partial=request.method == 'PATCH',
    )
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes(CMS_EDITOR)
def cms_admin_inquiry_list(request):
    inquiries = CmsInquiry.objects.all()
    return Response(CmsAdminInquirySerializer(inquiries, many=True).data)


@api_view(['PATCH', 'DELETE'])
@permission_classes(CMS_EDITOR)
def cms_admin_inquiry_detail(request, pk):
    try:
        inquiry = CmsInquiry.objects.get(pk=pk)
    except CmsInquiry.DoesNotExist:
        return Response({'error': 'Inquiry not found'}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'DELETE':
        inquiry.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    serializer = CmsAdminInquirySerializer(inquiry, data=request.data, partial=True)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data)


@api_view(['GET', 'POST'])
@permission_classes(CMS_EDITOR)
@parser_classes([MultiPartParser, FormParser, JSONParser])
def cms_admin_media_list(request):
    if request.method == 'GET':
        media = CmsMedia.objects.select_related('uploaded_by').all()
        serializer = CmsMediaSerializer(media, many=True, context={'request': request})
        return Response(serializer.data)

    upload = request.FILES.get('file')
    if not upload:
        return Response({'error': 'No file provided'}, status=status.HTTP_400_BAD_REQUEST)

    title = request.data.get('title') or upload.name
    alt_text = request.data.get('alt_text', '')
    media = CmsMedia.objects.create(
        title=title,
        file=upload,
        alt_text=alt_text,
        uploaded_by=request.user,
    )
    return Response(
        CmsMediaSerializer(media, context={'request': request}).data,
        status=status.HTTP_201_CREATED,
    )


@api_view(['DELETE'])
@permission_classes(CMS_EDITOR)
def cms_admin_media_detail(request, pk):
    try:
        media = CmsMedia.objects.get(pk=pk)
    except CmsMedia.DoesNotExist:
        return Response({'error': 'Media not found'}, status=status.HTTP_404_NOT_FOUND)

    media.file.delete(save=False)
    media.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)
