import requests
import os
from dotenv import load_dotenv

load_dotenv()

PINATA_API_KEY = os.getenv("PINATA_API_KEY")
PINATA_SECRET_API_KEY = os.getenv("PINATA_SECRET_KEY")

def upload_to_ipfs(file_bytes):
    url = "https://api.pinata.cloud/pinning/pinFileToIPFS"

    files = {
        'file': ('certificate.pdf', file_bytes)
    }

    headers = {
        "pinata_api_key": PINATA_API_KEY,
        "pinata_secret_api_key": PINATA_SECRET_API_KEY
    }

    if not PINATA_API_KEY or not PINATA_SECRET_API_KEY:
        raise RuntimeError("Legacy publication storage is unavailable")

    response = requests.post(url, files=files, headers=headers, timeout=30)

    response.raise_for_status()

    return response.json()["IpfsHash"]