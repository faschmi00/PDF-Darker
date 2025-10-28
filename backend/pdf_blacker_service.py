import re
import fitz  # PyMuPDF
import io


class PdfBlackerService:
    """
    Service zum Schwärzen von Preisen in PDFs
    """

    def __init__(self):
        # Regex für Preise wie: 147,06 €, 100.00€, 174€, 180,06€
        self.price_regex = re.compile(r"\d{1,3}(?:[.,]\d{2})?\s?€")

    def redact_prices(self, file_stream: bytes) -> io.BytesIO:
        """
        Nimmt PDF als Bytes, schwärzt Preise und gibt BytesIO zurück
        """
        doc = fitz.open(stream=file_stream, filetype="pdf")

        for page in doc:
            text = page.get_text("text")
            for match in self.price_regex.finditer(text):
                price_str = match.group()
                rects = page.search_for(price_str)
                for r in rects:
                    page.add_redact_annot(r, fill=(0, 0, 0))
            page.apply_redactions()

        output_stream = io.BytesIO()
        doc.save(output_stream)
        doc.close()
        output_stream.seek(0)
        return output_stream
