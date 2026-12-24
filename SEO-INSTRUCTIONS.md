# SEO для imonmyway
Исходники сайта сохранены. Добавлены страницы стихотворений в poems/, robots.txt, sitemap.xml, canonical, Open Graph и JSON-LD. Архивные копии index (1).html и index (2).html оставлены с noindex.

После изменения стихов в index.html запустите:
    python3 scripts/build-poem-seo.py

Результат уже сгенерирован и готов к публикации. Vercel продолжает использовать существующий vercel.json.

После публикации проверьте:
- https://imonmyway.vercel.app/robots.txt
- https://imonmyway.vercel.app/sitemap.xml
- https://imonmyway.vercel.app/poems/aegean
- https://imonmyway.vercel.app/itaka
- https://imonmyway.vercel.app/articles/creator

Добавьте ресурс с префиксом URL в Google Search Console, подтвердите владение и отправьте sitemap.xml.
