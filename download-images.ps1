# Download placeholder images from Unsplash for the e-commerce project
# These are high-quality, free-to-use images

$imageDir = "d:\project\assets\images"

# Map of filename -> Unsplash photo URL (direct download, specific photos curated for each product)
$images = @{
    # Category image
    "cat-decor.webp" = "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=500&fit=crop&q=80"
    
    # Kitchen products
    "product-1.webp"  = "https://images.unsplash.com/photo-1584990347449-a6e0acb981da?w=600&h=600&fit=crop&q=80"   # Brass cookware
    "product-2.webp"  = "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600&h=600&fit=crop&q=80"   # Retro blender
    "product-3.webp"  = "https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=600&h=600&fit=crop&q=80"   # Vintage copper kettle
    "product-4.webp"  = "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=600&h=600&fit=crop&q=80"   # Damascus knife set
    "product-5.webp"  = "https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&h=600&fit=crop&q=80"   # Classic mini oven

    # Living room products
    "product-6.webp"  = "https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?w=600&h=600&fit=crop&q=80"   # Crystal chandelier
    "product-7.webp"  = "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&h=600&fit=crop&q=80"   # Walnut bookshelf
    "product-8.webp"  = "https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&h=600&fit=crop&q=80"   # Persian rug
    "product-9.webp"  = "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&h=600&fit=crop&q=80"   # Pendulum clock

    # Bedroom products
    "product-10.webp" = "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=600&fit=crop&q=80"  # Silk bedding
    "product-11.webp" = "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=600&h=600&fit=crop&q=80"  # Art deco lamp
    "product-12.webp" = "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&h=600&fit=crop&q=80"  # Goose down pillow

    # Bathroom products
    "product-13.webp" = "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&h=600&fit=crop&q=80"  # Brass shower head
    "product-14.webp" = "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&h=600&fit=crop&q=80"  # Teak bath shelf
    "product-15.webp" = "https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&h=600&fit=crop&q=80"  # Gold frame mirror

    # Electronics products
    "product-16.webp" = "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=600&fit=crop&q=80"  # Retro vacuum
    "product-17.webp" = "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&h=600&fit=crop&q=80"  # Ceiling fan
    "product-18.webp" = "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&h=600&fit=crop&q=80"  # Air purifier

    # Decor products
    "product-19.webp" = "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=600&h=600&fit=crop&q=80"  # Ceramic vase
    "product-20.webp" = "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&h=600&fit=crop&q=80"  # Oil painting
    "product-21.webp" = "https://images.unsplash.com/photo-1603204077779-bed963ea7d0e?w=600&h=600&fit=crop&q=80"  # Candle holder
}

$client = New-Object System.Net.WebClient
$count = 0
$total = $images.Count

foreach ($entry in $images.GetEnumerator()) {
    $count++
    $dest = Join-Path $imageDir $entry.Key
    if (Test-Path $dest) {
        Write-Host "[$count/$total] SKIP (exists): $($entry.Key)"
        continue
    }
    Write-Host "[$count/$total] Downloading: $($entry.Key)..."
    try {
        $client.DownloadFile($entry.Value, $dest)
        Write-Host "  -> OK ($(((Get-Item $dest).Length / 1KB).ToString('F1')) KB)"
    } catch {
        Write-Host "  -> FAILED: $_"
    }
}

Write-Host "`nDone! Downloaded $count images."
