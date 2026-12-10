<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>XML Sitemap｜VPNRank（vpnrank.blog）</title>
        <style>
          body { font-family: "PingFang SC","Microsoft YaHei",-apple-system,sans-serif; background:#fafbfc; color:#263449; margin:0; padding:32px 20px; }
          .wrap { max-width:1040px; margin:0 auto; background:#fff; border:1px solid #e7edf5; border-radius:20px; padding:28px; box-shadow:0 6px 22px rgba(38,52,73,0.05); }
          h1 { margin:0 0 8px; font-size:24px; color:#263449; }
          p { margin:0 0 20px; color:#718096; font-size:14px; }
          .pill { display:inline-block; background:#f0f7ff; color:#4e76d6; padding:4px 12px; border-radius:999px; font-size:12px; font-weight:700; margin-bottom:10px; }
          table { width:100%; border-collapse:collapse; font-size:13.5px; }
          th { background:#f0f7ff; color:#263449; text-align:left; padding:11px 12px; border-bottom:1px solid #dce8fa; }
          td { padding:10px 12px; border-bottom:1px solid #eef3f9; word-break:break-all; }
          tr:nth-child(even) { background:#fafcff; }
          a { color:#4e76d6; text-decoration:none; }
          a:hover { text-decoration:underline; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="pill">VPNRank · vpnrank.blog XML Sitemap</div>
          <h1>网站地图（共 <xsl:value-of select="count(s:urlset/s:url)"/> 个正式页面）</h1>
          <p>本文件为符合 Sitemaps 0.9 标准的 XML 网站地图，可直接提交至 Google Search Console 与 Bing Webmaster Tools。</p>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>页面 URL</th>
                <th>更新日期</th>
                <th>更新频率</th>
                <th>权重</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="s:urlset/s:url">
                <tr>
                  <td><xsl:value-of select="position()"/></td>
                  <td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
                  <td><xsl:value-of select="s:lastmod"/></td>
                  <td><xsl:value-of select="s:changefreq"/></td>
                  <td><xsl:value-of select="s:priority"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
