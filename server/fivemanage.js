on('alura_lib:fm-proxy:uploadFromUrl', async (imageUrl, uploadId, apiKey) => {
    try {
        const response = await fetch(imageUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
                'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
            }
        });
        if (!response.ok) {
            throw new Error(`Failed to download image (HTTP ${response.status} ${response.statusText})`);
        }

        const blob = await response.blob();
        const form = new FormData();
        form.append('file', blob, 'upload.png');

        const upload = await fetch('https://api.fivemanage.com/api/v3/file', {
            method: 'POST',
            headers: {
                'Authorization': apiKey,
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
                'Accept': 'application/json'
            },
            body: form
        });

        if (!upload.ok) {
            const errorText = await upload.text();
            throw new Error(`Upload failed (HTTP ${upload.status}): ${errorText}`);
        }

        const data = await upload.json();
        const finalUrl = data.url || (data.data && data.data.url);
        emit(`alura_lib:fm-proxy:result:${uploadId}`, finalUrl);
    } catch (err) {
        console.error(`^1[alura_lib Fivemanage Error] ID ${uploadId}:^7`, err.message);
        emit(`alura_lib:fm-proxy:result:${uploadId}`, null);
    }
});
