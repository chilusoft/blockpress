from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from cms import views
from cms import admin_api

urlpatterns = [
    path('auth/login/', views.login_view, name='api-login'),
    path('auth/me/', views.me_view, name='api-me'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token-refresh'),
    path('cms/pages/', views.cms_page_list, name='api-cms-page-list'),
    path('cms/pages/<slug:slug>/', views.cms_page_detail, name='api-cms-page-detail'),
    path('cms/articles/', views.cms_article_list, name='api-cms-article-list'),
    path('cms/articles/<slug:slug>/', views.cms_article_detail, name='api-cms-article-detail'),
    path('cms/podcasts/', views.cms_podcast_list, name='api-cms-podcast-list'),
    path('cms/inquiries/', views.cms_inquiry_create, name='api-cms-inquiry-create'),
    path('cms/admin/overview/', admin_api.cms_admin_overview, name='api-cms-admin-overview'),
    path('cms/admin/pages/', admin_api.cms_admin_page_list, name='api-cms-admin-page-list'),
    path('cms/admin/pages/<slug:slug>/', admin_api.cms_admin_page_detail, name='api-cms-admin-page-detail'),
    path('cms/admin/articles/', admin_api.cms_admin_article_list, name='api-cms-admin-article-list'),
    path('cms/admin/articles/<slug:slug>/', admin_api.cms_admin_article_detail, name='api-cms-admin-article-detail'),
    path('cms/admin/podcasts/', admin_api.cms_admin_podcast_list, name='api-cms-admin-podcast-list'),
    path('cms/admin/podcasts/<int:pk>/', admin_api.cms_admin_podcast_detail, name='api-cms-admin-podcast-detail'),
    path('cms/admin/inquiries/', admin_api.cms_admin_inquiry_list, name='api-cms-admin-inquiry-list'),
    path('cms/admin/inquiries/<int:pk>/', admin_api.cms_admin_inquiry_detail, name='api-cms-admin-inquiry-detail'),
    path('cms/admin/media/', admin_api.cms_admin_media_list, name='api-cms-admin-media-list'),
    path('cms/admin/media/<int:pk>/', admin_api.cms_admin_media_detail, name='api-cms-admin-media-detail'),
]
