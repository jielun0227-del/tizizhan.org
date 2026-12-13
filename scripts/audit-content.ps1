# scripts/audit-content.ps1 - 梯子指南第三阶段真实有效汉字与质量审核脚本
# 排除 HTML 标签、脚本、样式、公共 Header/Footer/Aside/SearchModal/Code，统计纯有效正文汉字数
param(
    [switch]$ExportStage3
)

$root = Split-Path $PSScriptRoot -Parent
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$targetsPath = Join-Path $PSScriptRoot "content-targets.json"
$targets = @{}
if (Test-Path $targetsPath) {
    $tJson = Get-Content $targetsPath -Raw -Encoding UTF8 | ConvertFrom-Json
    foreach ($p in $tJson.PSObject.Properties) { $targets[$p.Name] = $p.Value }
}

function Get-EffectiveChineseCount([string]$html) {
    $s = [regex]::Replace($html, '<header[\s\S]*?</header>', '')
    $s = [regex]::Replace($s, '<footer[\s\S]*?</footer>', '')
    $s = [regex]::Replace($s, '<aside[\s\S]*?</aside>', '')
    $s = [regex]::Replace($s, '<div class="tz-search-modal"[\s\S]*?</div>\s*</div>\s*</div>', '')
    $s = [regex]::Replace($s, '<script[\s\S]*?</script>', '')
    $s = [regex]::Replace($s, '<style[\s\S]*?</style>', '')
    $s = [regex]::Replace($s, '<pre[\s\S]*?</pre>', '')
    $s = [regex]::Replace($s, '<code[\s\S]*?</code>', '')
    $s = [regex]::Replace($s, '<[^>]+>', '')
    return ([regex]::Matches($s, '[\u4e00-\u9fa5]')).Count
}

$htmls = Get-ChildItem -Path $root -Recurse -Filter *.html | Where-Object {
    $_.FullName -notmatch '\\\.git\\' -and $_.FullName -notmatch '\\reports\\'
}

$reviews = @()
$articles = @()

foreach ($h in $htmls) {
    $rel = $h.FullName.Substring($root.Length + 1).Replace('\', '/')
    $c = Get-Content $h.FullName -Raw -Encoding UTF8
    $zh = Get-EffectiveChineseCount $c
    $title = if ($c -match '<title>(.*?)</title>') { $matches[1].Trim() } else { $rel }
    $url = if ($rel -eq "index.html") { "https://tizizhan.org/" }
           elseif ($rel.EndsWith("/index.html")) { "https://tizizhan.org/" + $rel.Substring(0, $rel.Length - 10) }
           else { "https://tizizhan.org/$rel" }

    $targetMin = 2500
    $type = "other"
    if ($rel -eq "reviews/kuaili-review.html") { $targetMin = 6000; $type = "review" }
    elseif ($rel -in @("reviews/guangnian-review.html","reviews/jilian-review.html")) { $targetMin = 4000; $type = "review" }
    elseif ($rel.StartsWith("reviews/") -and $rel -ne "reviews/index.html") { $targetMin = 3000; $type = "review" }
    elseif ($rel -eq "posts/2027-airport-buying-guide.html") { $targetMin = 5000; $type = "article" }
    elseif ($rel -in @("kb/first-time-airport-guide.html","posts/monthly-yearly-onetime-comparison.html")) { $targetMin = 4000; $type = "article" }
    elseif ($rel.StartsWith("posts/") -or $rel.StartsWith("kb/") -or $rel.StartsWith("docs/")) {
        if (-not $rel.EndsWith("index.html")) { $targetMin = 2500; $type = "article" }
    }

    if ($targets.ContainsKey($rel)) { $targetMin = [int]$targets[$rel].targetMin }

    $modalClosed = $true
    if ($c -match 'id="tzSearchModal"' -and $c -notmatch '<div class="tz-search-results" id="tzSearchResults"></div>\s*</div>\s*</div>') {
        $modalClosed = $false
    }

    $status = if (-not $modalClosed) { "REVIEW" }
              elseif ($zh -ge $targetMin) { "PASS" }
              else { "PENDING" }

    $row = [PSCustomObject]@{
        RelPath = $rel
        URL = $url
        Title = $title
        EffectiveChars = $zh
        TargetMin = $targetMin
        Gap = [Math]::Max(0, $targetMin - $zh)
        ModalOK = $modalClosed
        Status = $status
    }

    if ($type -eq "review") { $reviews += $row }
    elseif ($type -eq "article") { $articles += $row }
}

Write-Host "=== REVIEWS AUDIT ($($reviews.Count) brands) ===" -ForegroundColor Cyan
$reviews | Sort-Object EffectiveChars | Format-Table RelPath, EffectiveChars, TargetMin, Status -AutoSize

Write-Host "=== ARTICLES SUMMARY ($($articles.Count) articles) ===" -ForegroundColor Cyan
$passArt = @($articles | Where-Object { $_.Status -eq "PASS" }).Count
$pendArt = @($articles | Where-Object { $_.Status -eq "PENDING" }).Count
$passRev = @($reviews | Where-Object { $_.Status -eq "PASS" }).Count
Write-Host "PASS: $passArt | PENDING: $pendArt | Total Reviews PASS: $passRev/$($reviews.Count)"

if ($ExportStage3) {
    $reviews | Export-Csv -Path (Join-Path $root "reports\stage3-review-audit.csv") -NoTypeInformation -Encoding UTF8
    $articles | Export-Csv -Path (Join-Path $root "reports\stage3-article-audit.csv") -NoTypeInformation -Encoding UTF8
    Write-Host "[OK] Exported stage3-review-audit.csv and stage3-article-audit.csv" -ForegroundColor Green
}
