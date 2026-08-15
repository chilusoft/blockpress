from django.conf import settings
from django.db import models


class CmsPage(models.Model):
    slug = models.SlugField(max_length=100, unique=True, db_index=True)
    title = models.CharField(max_length=300)
    meta_title = models.CharField(max_length=120, blank=True, default='')
    meta_description = models.CharField(max_length=320, blank=True, default='')
    data = models.JSONField(default=dict, blank=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_published = models.BooleanField(default=True)

    class Meta:
        db_table = 'cms_pages'
        ordering = ['slug']

    def __str__(self):
        return f'{self.title} ({self.slug})'


class CmsArticle(models.Model):
    slug = models.SlugField(max_length=200, unique=True, db_index=True)
    category = models.CharField(max_length=100, blank=True, default='General')
    title = models.CharField(max_length=300)
    excerpt = models.TextField(blank=True, default='')
    author = models.CharField(max_length=150, blank=True, default='Editor')
    read_time = models.CharField(max_length=30, blank=True, default='5 min read')
    accent = models.CharField(max_length=120, blank=True, default='from-slate-900 via-slate-700 to-blue-700')
    image_url = models.URLField(blank=True, default='')
    body = models.JSONField(default=list, blank=True)
    tags = models.JSONField(default=list, blank=True)
    published_at = models.DateField(null=True, blank=True)
    is_published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'cms_articles'
        ordering = ['-published_at', '-created_at']

    def __str__(self):
        return self.title


class CmsPodcast(models.Model):
    episode = models.CharField(max_length=20, blank=True, default='')
    title = models.CharField(max_length=300)
    excerpt = models.TextField(blank=True, default='')
    guest = models.CharField(max_length=200, blank=True, default='')
    duration = models.CharField(max_length=20, blank=True, default='')
    audio_url = models.URLField(blank=True, default='')
    is_published = models.BooleanField(default=False)
    published_at = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'cms_podcasts'
        ordering = ['-published_at', '-created_at']

    def __str__(self):
        return f'{self.episode} — {self.title}'


class CmsInquiry(models.Model):
    name = models.CharField(max_length=200)
    email = models.EmailField()
    company = models.CharField(max_length=200, blank=True, default='')
    role = models.CharField(max_length=150, blank=True, default='')
    message = models.TextField(blank=True, default='')
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'cms_inquiries'
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} ({self.email})'


class CmsMedia(models.Model):
    title = models.CharField(max_length=255, blank=True, default='')
    file = models.FileField(upload_to='cms/%Y/%m/')
    alt_text = models.CharField(max_length=255, blank=True, default='')
    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='cms_media',
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'cms_media'
        ordering = ['-created_at']

    def __str__(self):
        return self.title or self.file.name
