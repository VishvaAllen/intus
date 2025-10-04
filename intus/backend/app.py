from flask import Flask, request, jsonify
import cv2
import numpy as np
import base64
from flask_cors import CORS 

app = Flask(__name__)
CORS(app)  

def process_image(image, phase):
    """
    Process the uploaded image based on selected phase.
    Arterial → CLAHE contrast enhancement
    Venous → stronger Gaussian blur
    """
    if image is None:
        return None
    img = cv2.cvtColor(image, cv2.COLOR_RGB2BGR)

    if phase == "arterial":
        lab = cv2.cvtColor(img, cv2.COLOR_BGR2LAB)
        l, a, b = cv2.split(lab)
        clahe = cv2.createCLAHE(clipLimit=5.0, tileGridSize=(8,8))  
        cl = clahe.apply(l)
        limg = cv2.merge((cl, a, b))
        processed = cv2.cvtColor(limg, cv2.COLOR_LAB2RGB)

    else: 
        processed = cv2.GaussianBlur(img, (21,21), 0)

    return processed

def encode_image_to_base64(img):
    """
    Convert a NumPy image to a base64 string to send by JSON.
    """
    _, buffer = cv2.imencode('.png', cv2.cvtColor(img, cv2.COLOR_RGB2BGR))
    return base64.b64encode(buffer).decode('utf-8')

def decode_base64_to_image(base64_str):
    """
    Convert a base64 string from the client to a NumPy image.
    """
    img_data = base64.b64decode(base64_str)
    np_arr = np.frombuffer(img_data, np.uint8)
    img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)
    return cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

@app.route("/process", methods=["POST"])
def process():
    try:
        data = request.get_json()
        image_base64 = data["image"]
        phase = data.get("phase", "arterial")

        image = decode_base64_to_image(image_base64)
        if image is None:
            return jsonify({"error": "Failed to decode image"}), 400

        processed = process_image(image, phase)
        processed_base64 = encode_image_to_base64(processed)

        return jsonify({"processed_image": processed_base64})

    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == "__main__":
    app.run()

