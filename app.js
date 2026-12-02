document.getElementById('createBtn').addEventListener('click', async () => {
    const bucketName = document.getElementById('bucketInput').value;
    const statusText = document.getElementById('statusMessage');

    if (!bucketName) {
        statusText.textContent = "Please enter a bucket name.";
        return;
    }

    statusText.textContent = "Creating bucket in Google Cloud...";

    try {
        const response = await fetch('/create-bucket', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ bucket_name: bucketName })
        });

        const data = await response.json();
        statusText.textContent = data.message || data.error;
    } catch (error) {
        statusText.textContent = "Network error occurred.";
    }
});
