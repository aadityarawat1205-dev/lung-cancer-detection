import os

# Must be set before importing keras/tensorflow
os.environ['TF_ENABLE_ONEDNN_OPTS'] = '0'

import io
import json
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
import tensorflow as tf
from keras.applications.efficientnet import preprocess_input
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'model', 'lung_cancer_model.h5')
CLASS_NAMES_PATH = os.path.join(os.path.dirname(__file__), '..', 'model', 'class_names.json')
IMG_SIZE = (224, 224)

model = None
class_names = []

def load_model():
    global model, class_names
    if not os.path.exists(MODEL_PATH):
        raise FileNotFoundError(f"Model not found at {MODEL_PATH}. Run 'python model/train.py' first.")
    model = tf.keras.models.load_model(MODEL_PATH)
    with open(CLASS_NAMES_PATH) as f:
        class_names = json.load(f)
    print(f"Model loaded. Classes: {class_names}")

def preprocess(image_bytes):
    img = Image.open(io.BytesIO(image_bytes)).convert('RGB').resize(IMG_SIZE)
    arr = np.array(img, dtype=np.float32)
    arr = preprocess_input(arr)  # EfficientNet's own preprocessing
    return np.expand_dims(arr, 0)

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'model_loaded': model is not None})

@app.route('/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({'error': 'No image uploaded'}), 400

    file = request.files['image']
    if file.filename == '':
        return jsonify({'error': 'Empty filename'}), 400

    allowed = {'jpg', 'jpeg', 'png'}
    ext = file.filename.rsplit('.', 1)[-1].lower()
    if ext not in allowed:
        return jsonify({'error': f'File type {ext} not allowed. Use: jpg, jpeg, png'}), 400

    try:
        img_bytes = file.read()
        inp = preprocess(img_bytes)
        preds = model.predict(inp)[0]
        idx = int(np.argmax(preds))
        label = class_names[idx]
        confidence = float(preds[idx])

        is_cancer = label.lower() != 'normal'
        all_scores = {cls: float(preds[i]) for i, cls in enumerate(class_names)}

        return jsonify({
            'prediction': label,
            'is_cancer': is_cancer,
            'confidence': round(confidence * 100, 2),
            'all_scores': {k: round(v * 100, 2) for k, v in all_scores.items()}
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    load_model()
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)
