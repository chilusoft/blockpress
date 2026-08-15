from rest_framework import serializers

from .models import CmsPage, CmsArticle, CmsPodcast, CmsInquiry, CmsMedia


class CmsPageListSerializer(serializers.ModelSerializer):
    class Meta:
        model = CmsPage
        fields = ['slug', 'title', 'updated_at']


class CmsPageDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = CmsPage
        fields = ['slug', 'title', 'meta_title', 'meta_description', 'data', 'updated_at']


class CmsArticleListSerializer(serializers.ModelSerializer):
    class Meta:
        model = CmsArticle
        fields = [
            'slug', 'category', 'title', 'excerpt', 'author',
            'read_time', 'accent', 'published_at',
        ]


class CmsArticleDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = CmsArticle
        fields = [
            'slug', 'category', 'title', 'excerpt', 'author',
            'read_time', 'accent', 'image_url', 'body', 'tags',
            'published_at',
        ]


class CmsPodcastSerializer(serializers.ModelSerializer):
    class Meta:
        model = CmsPodcast
        fields = [
            'id', 'episode', 'title', 'excerpt', 'guest',
            'duration', 'audio_url', 'published_at',
        ]


class CmsInquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = CmsInquiry
        fields = ['name', 'email', 'company', 'role', 'message']


class CmsAdminPageSerializer(serializers.ModelSerializer):
    class Meta:
        model = CmsPage
        fields = [
            'slug', 'title', 'meta_title', 'meta_description',
            'data', 'is_published', 'updated_at',
        ]
        read_only_fields = ['updated_at']


class CmsAdminArticleSerializer(serializers.ModelSerializer):
    class Meta:
        model = CmsArticle
        fields = [
            'slug', 'category', 'title', 'excerpt', 'author',
            'read_time', 'accent', 'image_url', 'body', 'tags',
            'published_at', 'is_published', 'created_at', 'updated_at',
        ]
        read_only_fields = ['created_at', 'updated_at']


class CmsAdminPodcastSerializer(serializers.ModelSerializer):
    class Meta:
        model = CmsPodcast
        fields = [
            'id', 'episode', 'title', 'excerpt', 'guest',
            'duration', 'audio_url', 'published_at', 'is_published', 'created_at',
        ]
        read_only_fields = ['id', 'created_at']


class CmsAdminInquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = CmsInquiry
        fields = [
            'id', 'name', 'email', 'company', 'role',
            'message', 'is_read', 'created_at',
        ]
        read_only_fields = ['id', 'name', 'email', 'company', 'role', 'message', 'created_at']


class CmsMediaSerializer(serializers.ModelSerializer):
    url = serializers.SerializerMethodField()
    mime_type = serializers.SerializerMethodField()
    file_size = serializers.SerializerMethodField()
    uploaded_by_name = serializers.SerializerMethodField()

    class Meta:
        model = CmsMedia
        fields = [
            'id', 'title', 'url', 'alt_text', 'mime_type',
            'file_size', 'uploaded_by_name', 'created_at',
        ]
        read_only_fields = fields

    def get_url(self, obj):
        request = self.context.get('request')
        if not obj.file:
            return ''
        if request:
            return request.build_absolute_uri(obj.file.url)
        return obj.file.url

    def get_mime_type(self, obj):
        if not obj.file:
            return ''
        return getattr(obj.file.file, 'content_type', '') or ''

    def get_file_size(self, obj):
        try:
            return obj.file.size
        except (OSError, ValueError):
            return 0

    def get_uploaded_by_name(self, obj):
        if not obj.uploaded_by:
            return ''
        return obj.uploaded_by.get_full_name() or obj.uploaded_by.username


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
