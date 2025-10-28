import json

from flask import Flask, request, jsonify, send_file
import os
from pdf_blacker_service import PdfBlackerService
from flask import Flask
from flask_cors import CORS


app = Flask(__name__)

CORS(app)  # erlaubt alle Origins standardmäßig

pdf_service = PdfBlackerService()

app.config["MAX_CONTENT_LENGTH"] = 16 * 1024 * 1024  # 16 MB
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

SETTINGS_PATH = os.path.join("client", "src", "user_settings.txt")

@app.route("/saveUserSettings", methods=["POST"])
def save_user_settings():
    try:
        # JSON-Daten vom Frontend empfangen
        settings = request.get_json()
        if not settings:
            return jsonify({"error": "Keine Settings empfangen"}), 400

        # JSON in Datei speichern
        with open(SETTINGS_PATH, "w", encoding="utf-8") as f:
            json.dump(settings, f, ensure_ascii=False, indent=2)

        return jsonify({"message": "Settings erfolgreich gespeichert"}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/getUserSettings", methods=["POST"])
def get_user_settings():

    if not os.path.exists(SETTINGS_PATH):
        return jsonify({"error": "Settings file not found"}), 404
    try:
        with open(SETTINGS_PATH, "r", encoding="utf-8") as f:
            settings = json.load(f)
        return jsonify(settings)
    except json.JSONDecodeError:
        return jsonify({"error": "Settings file is not valid JSON"}), 400
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/upload", methods=["POST"])
def upload_file():
    if "file" not in request.files:
        return jsonify({"error": "Keine Datei gesendet"}), 400

    pdf_file = request.files["file"]
    pdf_file_name = pdf_file.filename

    if pdf_file.filename == "":
        return jsonify({"error": "Keine Datei ausgewählt"}), 400

    # Schwärzen über Service
    output_stream = pdf_service.redact_prices(pdf_file.stream.read())

    output_path = "uploads/" + pdf_file_name + "_blckd.pdf"
    with open(output_path, "wb") as f:
        f.write(output_stream.getbuffer())

    output_stream.seek(0)
    return send_file(
        output_stream,
        as_attachment=True,
        download_name=pdf_file_name.replace(".pdf", "_blckd.pdf"),
        mimetype="application/pdf"
    )

if __name__ == '__main__':
    app.run(debug=True)


