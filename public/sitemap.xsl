<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:html="http://www.w3.org/TR/REC-html40"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml" lang="zh-CN">
      <head>
        <title>XML Sitemap | Clash梯子 (clashtizi.mom)</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style type="text/css">
          body {
            font-family: 'PingFang SC', 'Microsoft YaHei', system-ui, -apple-system, sans-serif;
            background-color: #F8F6EF;
            color: #303942;
            margin: 0;
            padding: 32px 16px;
            line-height: 1.6;
          }
          .wrap {
            max-width: 1020px;
            margin: 0 auto;
          }
          .header {
            background: #FFFFFF;
            border: 1px solid #E5E3DA;
            border-radius: 14px;
            padding: 24px 28px;
            margin-bottom: 20px;
            box-shadow: 0 3px 12px rgba(48, 57, 66, 0.05);
          }
          .badge {
            display: inline-block;
            background: #EAF6EF;
            color: #276749;
            border: 1px solid #BFE3D0;
            padding: 3px 10px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 700;
            margin-bottom: 8px;
          }
          h1 {
            margin: 0 0 8px;
            font-size: 24px;
            color: #303942;
          }
          p {
            margin: 0;
            color: #4F5B66;
            font-size: 14px;
          }
          .card {
            background: #FFFFFF;
            border: 1px solid #E5E3DA;
            border-radius: 14px;
            overflow: hidden;
            box-shadow: 0 3px 12px rgba(48, 57, 66, 0.05);
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 14px;
          }
          th {
            background: #F8F6EF;
            color: #303942;
            text-align: left;
            padding: 12px 16px;
            border-bottom: 1px solid #E5E3DA;
            font-weight: 700;
          }
          td {
            padding: 11px 16px;
            border-bottom: 1px solid #E5E3DA;
            word-break: break-all;
          }
          tr:last-child td {
            border-bottom: none;
          }
          tr:hover td {
            background: #EAF6EF;
          }
          a {
            color: #276749;
            text-decoration: none;
            font-weight: 600;
          }
          a:hover {
            text-decoration: underline;
          }
          .muted {
            color: #6E7B87;
            font-size: 13px;
            white-space: nowrap;
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="header">
            <span class="badge">CLASH TIZI · XML SITEMAP</span>
            <h1>Clash梯子（clashtizi.mom）XML 网站地图</h1>
            <xsl:choose>
              <xsl:when test="sitemap:sitemapindex">
                <p>本索引包含 <xsl:value-of select="count(sitemap:sitemapindex/sitemap:sitemap)"/> 个子网站地图，供 Google 与 Bing 搜索引擎抓取使用。</p>
              </xsl:when>
              <xsl:otherwise>
                <p>本网站地图共收录 <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong> 个规范页面 URL（已排除 404 页面），可直接提交至 Google Search Console 与 Bing Webmaster Tools。</p>
              </xsl:otherwise>
            </xsl:choose>
          </div>

          <div class="card">
            <xsl:choose>
              <xsl:when test="sitemap:sitemapindex">
                <table>
                  <thead>
                    <tr>
                      <th>子网站地图 URL</th>
                      <th>最近更新</th>
                    </tr>
                  </thead>
                  <tbody>
                    <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                      <tr>
                        <td>
                          <a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a>
                        </td>
                        <td class="muted"><xsl:value-of select="sitemap:lastmod"/></td>
                      </tr>
                    </xsl:for-each>
                  </tbody>
                </table>
              </xsl:when>
              <xsl:otherwise>
                <table>
                  <thead>
                    <tr>
                      <th>页面 URL</th>
                      <th>优先级</th>
                      <th>更新频率</th>
                      <th>最近更新</th>
                    </tr>
                  </thead>
                  <tbody>
                    <xsl:for-each select="sitemap:urlset/sitemap:url">
                      <tr>
                        <td>
                          <a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a>
                        </td>
                        <td class="muted"><xsl:value-of select="sitemap:priority"/></td>
                        <td class="muted"><xsl:value-of select="sitemap:changefreq"/></td>
                        <td class="muted"><xsl:value-of select="sitemap:lastmod"/></td>
                      </tr>
                    </xsl:for-each>
                  </tbody>
                </table>
              </xsl:otherwise>
            </xsl:choose>
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
