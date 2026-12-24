---
layout: none
---
/* 由 Jekyll 自動產生相容用的文章中繼資料；首頁不再載入本檔。 */
/* 網站資訊／Donate：_config.yml；分類：_data/categories.yml。 */
const BLOG_CONFIG = {
  siteName: {{ site.blog.site_name | jsonify }},
  tagline: {{ site.blog.tagline | jsonify }},
  description: {{ site.blog.description | jsonify }},
  donationUrl: {{ site.blog.donation_url | jsonify }},
  categories: {{ site.data.categories | jsonify }}
};
const BLOG_POSTS = [
{% for post in site.posts %}
  {
    slug: {{ post.slug | jsonify }},
    sourceUrl: {{ post.path | prepend: 'https://github.com/hanguangabi-blog/han-guang-gabi-blog/blob/main/' | jsonify }},
    canonicalUrl: {{ post.url | absolute_url | jsonify }},
    title: {{ post.title | jsonify }},
    category: {{ post.categories | first | jsonify }},
    date: {{ post.date | date: "%Y-%m-%d" | jsonify }},
    excerpt: {{ post.summary | jsonify }},
    tags: {{ post.tags | jsonify }},
    cover: {{ post.cover | jsonify }}
  }{% unless forloop.last %},{% endunless %}
{% endfor %}
];
