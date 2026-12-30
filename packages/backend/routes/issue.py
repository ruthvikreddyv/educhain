from fastapi import APIRouter, Depends, File, HTTPException, UploadFile

from services.hash_service import generate_hash
from services.ipfs_service import upload_to_ipfs
from services.legacy_access import require_legacy_admin
from services.pdf_service import extract_text_from_pdf

router = APIRouter()


@router.post("/issue-certificate", dependencies=[Depends(require_legacy_admin)])
def issue_certificate(file: UploadFile = File(...)):
    limit = 4 * 1024 * 1024
    contents = file.file.read(limit + 1)
    if len(contents) > limit:
        raise HTTPException(413, "PDF must be at most 4 MB")
    if file.content_type != "application/pdf" or not contents.startswith(b"%PDF-"):
        raise HTTPException(422, "Expected a PDF")

    try:
        text = extract_text_from_pdf(contents)
        if not text:
            raise HTTPException(400, "Text extraction failed")
        cert_hash = generate_hash(text)
        cid = upload_to_ipfs(contents)
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(502, "Legacy publication failed") from exc

    return {"status": "success", "certificate_hash": cert_hash, "ipfs_cid": cid}
