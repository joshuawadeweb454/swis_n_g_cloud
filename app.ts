interface BucketResponse {
    message?: string;
    error?: string;
}

document.addEventListener('DOMContentLoaded', () => {
    const createBtn = document.getElementById('createBtn') as HTMLButtonElement | null;
    const bucketInput = document.getElementById('bucketInput') as HTMLInputElement | null;
    const statusText = document.getElementById('statusMessage') as HTMLParagraphElement | null;

    if (!createBtn || !bucketInput || !statusText) return;

    createBtn.addEventListener('click', async (): Promise<void> => {
        const bucketName: string = bucketInput.value.trim();

        if (!bucketName) {
            statusText.textContent = "Please enter a bucket name.";
            return;
        }

        statusText.textContent = "Creating bucket in Google Cloud...";

        try {
            const response: Response = await fetch('/create-bucket', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ bucket_name: bucketName })
            });

            const data: BucketResponse = await response.json();
            statusText.textContent = data.message || data.error || "Unknown response.";
        } catch (error) {
            statusText.textContent = "Network error occurred.";
            console.error(error);
        }
    });
});
