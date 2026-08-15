from django.core.management.base import BaseCommand
from django.contrib.auth.models import User

from cms.models import CmsPage, CmsArticle


DEFAULT_BLOCKS = [
    {
        'id': 'block-hero',
        'type': 'section',
        'eyebrow': 'Welcome',
        'title': 'Build your site with blocks',
        'description': 'Blockpress is a standalone content management system with a WordPress-style admin and block-based page editor.',
        'rows': [
            {
                'id': 'row-1',
                'columns': [
                    {
                        'id': 'col-1',
                        'span': 6,
                        'contents': [
                            {
                                'id': 'cell-1',
                                'type': 'richText',
                                'html': '<p>Drag blocks, edit rich text inline, and publish pages without touching code.</p>',
                            },
                        ],
                    },
                    {
                        'id': 'col-2',
                        'span': 6,
                        'contents': [
                            {
                                'id': 'cell-2',
                                'type': 'button',
                                'label': 'Contact us',
                                'href': '/contact',
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        'id': 'block-cta',
        'type': 'cta',
        'cta': {
            'title': 'Ready to publish?',
            'description': 'Sign in to the admin dashboard to edit pages, articles, and media.',
            'primary_label': 'Go to admin',
            'primary_to': '/admin',
            'secondary_label': 'Read articles',
            'secondary_to': '/articles',
        },
    },
]


class Command(BaseCommand):
    help = 'Seed demo site content and admin user for Blockpress'

    def add_arguments(self, parser):
        parser.add_argument('--email', default='admin@blockpress.local')
        parser.add_argument('--password', default='admin1234')
        parser.add_argument('--flush', action='store_true')

    def handle(self, *args, **options):
        if options['flush']:
            CmsPage.objects.all().delete()
            CmsArticle.objects.all().delete()

        user, created = User.objects.get_or_create(
            username=options['email'],
            defaults={
                'email': options['email'],
                'is_staff': True,
                'is_superuser': True,
            },
        )
        if created or options['flush']:
            user.set_password(options['password'])
            user.save()
            self.stdout.write(self.style.SUCCESS(f'Admin user: {options["email"]} / {options["password"]}'))

        pages = [
            ('home', 'Home', DEFAULT_BLOCKS),
            ('about', 'About', [
                {
                    'id': 'block-about',
                    'type': 'richText',
                    'html': '<h2>About Blockpress</h2><p>A standalone CMS extracted from a production block editor — pages, articles, podcasts, media library, and contact inquiries.</p>',
                },
            ]),
            ('contact', 'Contact', []),
        ]

        for slug, title, blocks in pages:
            page, was_created = CmsPage.objects.get_or_create(
                slug=slug,
                defaults={
                    'title': title,
                    'meta_title': title,
                    'meta_description': f'{title} — Blockpress demo site',
                    'data': {
                        'hero': {
                            'title': title,
                            'description': f'Welcome to the {title.lower()} page.',
                        },
                        'blocks': blocks,
                    },
                    'is_published': True,
                },
            )
            if was_created:
                self.stdout.write(f'Created page: {slug}')

        article, was_created = CmsArticle.objects.get_or_create(
            slug='hello-blockpress',
            defaults={
                'title': 'Hello, Blockpress',
                'category': 'News',
                'excerpt': 'Introducing a standalone block-based CMS.',
                'author': 'Blockpress Team',
                'body': [
                    {
                        'heading': 'Block-based editing',
                        'paragraphs': [
                            'Pages are built from sections, grid rows, and rich text cells.',
                            'The admin dashboard provides live preview while you edit.',
                        ],
                    },
                ],
                'is_published': True,
                'published_at': '2026-08-15',
            },
        )
        if was_created:
            self.stdout.write('Created demo article: hello-blockpress')

        self.stdout.write(self.style.SUCCESS('Seed complete.'))
