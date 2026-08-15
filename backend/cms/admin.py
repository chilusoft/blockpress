from django.contrib import admin
from django import forms
from django.core.exceptions import ValidationError
import json

from django.contrib import admin
from cms.models import CmsPage, CmsArticle, CmsPodcast, CmsInquiry, CmsMedia


class PrettyJSONWidget(forms.Textarea):
    def format_value(self, value):
        if value is None or value == '':
            value = '{}'
        if isinstance(value, (dict, list)):
            return json.dumps(value, indent=2, ensure_ascii=False)
        try:
            parsed = json.loads(value)
            return json.dumps(parsed, indent=2, ensure_ascii=False)
        except (json.JSONDecodeError, TypeError):
            return value


@admin.register(CmsPage)
class CmsPageAdmin(admin.ModelAdmin):
    list_display = ['slug', 'title', 'is_published', 'updated_at']
    list_editable = ['is_published']
    list_filter = ['is_published']
    search_fields = ['slug', 'title', 'meta_title']
    readonly_fields = ['updated_at']
    fieldsets = [
        ('Page', {'fields': ['slug', 'title', 'is_published']}),
        ('SEO', {'fields': ['meta_title', 'meta_description']}),
        ('Content', {
            'fields': ['data'],
            'description': (
                'Content structure. Each key represents a section on the page.'
                ' See CMS documentation for the schema for each page type.'
            ),
        }),
    ]

    def get_form(self, request, obj=None, **kwargs):
        kwargs['widgets'] = kwargs.get('widgets', {})
        kwargs['widgets']['data'] = PrettyJSONWidget(attrs={
            'rows': 28,
            'style': 'font-family: monospace; font-size: 13px; width: 100%;',
            'placeholder': '{}',
        })
        return super().get_form(request, obj, **kwargs)


@admin.register(CmsArticle)
class CmsArticleAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'is_published', 'published_at', 'updated_at']
    list_editable = ['is_published']
    list_filter = ['is_published', 'category']
    search_fields = ['title', 'excerpt', 'slug']
    prepopulated_fields = {'slug': ('title',)}
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = [
        (None, {'fields': ['title', 'slug', 'category', 'is_published']}),
        ('Meta', {'fields': ['author', 'read_time', 'published_at', 'accent']}),
        ('Content', {'fields': ['excerpt', 'body', 'image_url']}),
        ('Tags', {'fields': ['tags']}),
        ('Timestamps', {'fields': ['created_at', 'updated_at']}),
    ]

    def get_form(self, request, obj=None, **kwargs):
        kwargs['widgets'] = kwargs.get('widgets', {})
        kwargs['widgets']['body'] = PrettyJSONWidget(attrs={
            'rows': 16,
            'style': 'font-family: monospace; font-size: 13px; width: 100%;',
            'placeholder': '[]',
        })
        kwargs['widgets']['excerpt'] = forms.Textarea(attrs={'rows': 3, 'style': 'width: 100%;'})
        return super().get_form(request, obj, **kwargs)


@admin.register(CmsPodcast)
class CmsPodcastAdmin(admin.ModelAdmin):
    list_display = ['episode', 'title', 'guest', 'duration', 'is_published', 'published_at']
    list_editable = ['is_published']
    list_filter = ['is_published']
    search_fields = ['title', 'excerpt', 'guest', 'episode']
    readonly_fields = ['created_at']
    fieldsets = [
        (None, {'fields': ['episode', 'title', 'is_published']}),
        ('Details', {'fields': ['excerpt', 'guest', 'duration', 'published_at']}),
        ('Media', {'fields': ['audio_url']}),
    ]


@admin.register(CmsInquiry)
class CmsInquiryAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'company', 'is_read', 'created_at']
    list_editable = ['is_read']
    list_filter = ['is_read']
    search_fields = ['name', 'email', 'company', 'message']
    readonly_fields = ['created_at']
    fieldsets = [
        (None, {'fields': ['name', 'email', 'company', 'role']}),
        ('Message', {'fields': ['message']}),
        ('Status', {'fields': ['is_read', 'created_at']}),
    ]


@admin.register(CmsMedia)
class CmsMediaAdmin(admin.ModelAdmin):
    list_display = ['title', 'file', 'uploaded_by', 'created_at']
    search_fields = ['title', 'alt_text', 'file']
    readonly_fields = ['created_at']
