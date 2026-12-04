# Gallery media storage

Public media is stored in Azure account `datagamiwebmedia`, resource group `datagami-website-storage-rg`, Central India. Containers: `gallery`, `blog-images`, `testimonials`, and `og-images`. Individual blobs are publicly readable; container listing is private. Blob soft delete retains deleted files for seven days.

The database stores permanent unsigned blob URLs. Admin uploads request a ten-minute, HTTPS-only create/write SAS for one randomly named blob from the authenticated `/api/upload` endpoint, then upload directly to Azure. Images are limited in the admin to 10 MB and videos to 100 MB; declared size is validated before signing, but Azure SAS does not enforce a maximum byte count. Videos receive a browser-generated JPEG poster. Only the server holds the storage connection string.

The gallery reads the database dynamically. Publishing an admin post needs no Git change or deployment. Existing `/images/gallery/` URLs redirect to Azure. Do not add new gallery media to `public/images/gallery/` or run the full seed to publish content.

Migration copied and SHA-256 verified all 43 former gallery files (48,495,342 bytes). A media archive, per-file verification manifest, and database backup are retained locally under `output/gallery-audit/azure-migration/`.

Storage CORS must allow GET, HEAD, PUT and OPTIONS, with Content-Type, x-ms-blob-type and x-ms-blob-cache-control request headers. Configure AZURE_STORAGE_CONNECTION_STRING and AZURE_STORAGE_ACCOUNT_NAME in the website environment. Account keys must never be committed.
