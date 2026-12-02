import os
from flask import Flask, render_template, request, jsonify
from google.cloud import storage

app = Flask(__name__)

@app.route('/')
def home():
    # Serves the HTML5 file
    return render_template('index.html')

@app.route('/create-bucket', methods=['POST'])
def create_bucket():
    data = request.get_json()
    bucket_name = data.get('bucket_name')

    try:
        storage_client = storage.Client()
        bucket = storage_client.bucket(bucket_name)
        bucket.storage_class = "STANDARD"
        new_bucket = storage_client.create_bucket(bucket, location="us-central1")
        
        return jsonify({"message": f"Success: Bucket '{new_bucket.name}' created!"})
    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == "__main__":
    # Cloud Run sets the PORT environment variable automatically
    port = int(os.environ.get("PORT", 8080))
    app.run(host="0.0.0.0", port=port)
