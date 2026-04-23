"""
Lung Cancer Detection - CNN Training Script
Dataset: https://www.kaggle.com/datasets/shuvokumarbasakbd/lung-cancer-medical-imaging-colorized-dataset
Place the dataset so that: data/train/, data/test/, data/valid/ exist
Each folder has subfolders per class (e.g. Bengin cases, Malignant cases, Normal cases)
"""

import os
import json
import numpy as np
import tensorflow as tf
from tensorflow.keras import layers, models, optimizers, callbacks
from tensorflow.keras.preprocessing.image import ImageDataGenerator

# --- Config ---
DATA_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'The IQ_OTH_NCCD lung cancer dataset', 'dataset'))
MODEL_OUT = os.path.join(os.path.dirname(__file__), 'lung_cancer_model.h5')
CLASS_NAMES_OUT = os.path.join(os.path.dirname(__file__), 'class_names.json')
IMG_SIZE = (224, 224)
BATCH = 16
EPOCHS = 30
FINE_TUNE_EPOCHS = 20

# EfficientNet preprocessing: expects pixel values in [0, 255], applies its own normalization
preprocess_fn = tf.keras.applications.efficientnet.preprocess_input

def build_model(num_classes):
    base = tf.keras.applications.EfficientNetB0(
        include_top=False, weights='imagenet', input_shape=(*IMG_SIZE, 3)
    )
    base.trainable = False

    inputs = layers.Input(shape=(*IMG_SIZE, 3))
    x = base(inputs, training=False)
    x = layers.GlobalAveragePooling2D()(x)
    x = layers.BatchNormalization()(x)
    x = layers.Dense(256, activation='relu')(x)
    x = layers.Dropout(0.4)(x)
    x = layers.Dense(128, activation='relu')(x)
    x = layers.Dropout(0.3)(x)
    outputs = layers.Dense(num_classes, activation='softmax')(x)

    model = models.Model(inputs, outputs)
    return model

def main():
    train_dir = os.path.join(DATA_DIR, 'train')
    valid_dir = os.path.join(DATA_DIR, 'validation')
    test_dir  = os.path.join(DATA_DIR, 'test')

    # Use EfficientNet's own preprocessing instead of rescale=1./255
    # This is CRITICAL - EfficientNet expects a specific input distribution
    train_gen = ImageDataGenerator(
        preprocessing_function=preprocess_fn,
        rotation_range=20,
        width_shift_range=0.15,
        height_shift_range=0.15,
        shear_range=0.15,
        zoom_range=0.2,
        horizontal_flip=True,
        vertical_flip=True,
        brightness_range=[0.8, 1.2],
        fill_mode='nearest'
    )
    val_gen = ImageDataGenerator(preprocessing_function=preprocess_fn)

    train_ds = train_gen.flow_from_directory(
        train_dir, target_size=IMG_SIZE, batch_size=BATCH, class_mode='categorical'
    )
    valid_ds = val_gen.flow_from_directory(
        valid_dir, target_size=IMG_SIZE, batch_size=BATCH, class_mode='categorical'
    )
    test_ds = val_gen.flow_from_directory(
        test_dir, target_size=IMG_SIZE, batch_size=BATCH, class_mode='categorical', shuffle=False
    )

    class_names = list(train_ds.class_indices.keys())
    with open(CLASS_NAMES_OUT, 'w') as f:
        json.dump(class_names, f)
    print("Classes:", class_names)

    model = build_model(len(class_names))
    model.compile(
        optimizer=optimizers.Adam(1e-3),
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )
    model.summary()

    # ---- Phase 1: Train head only ----
    print("\n=== Phase 1: Training classification head ===")
    cb_phase1 = [
        callbacks.EarlyStopping(patience=5, restore_best_weights=True, monitor='val_accuracy'),
        callbacks.ReduceLROnPlateau(patience=3, factor=0.5, min_lr=1e-6, monitor='val_loss'),
        callbacks.ModelCheckpoint(MODEL_OUT, save_best_only=True, monitor='val_accuracy')
    ]

    model.fit(train_ds, validation_data=valid_ds, epochs=EPOCHS, callbacks=cb_phase1)

    # ---- Phase 2: Fine-tune top layers of EfficientNet ----
    print("\n=== Phase 2: Fine-tuning EfficientNet top layers ===")
    base_model = model.layers[1]  # EfficientNet is the second layer (after Input)
    base_model.trainable = True

    # Freeze all but the last 40 layers
    for layer in base_model.layers[:-40]:
        layer.trainable = False

    # Use a much lower learning rate for fine-tuning
    model.compile(
        optimizer=optimizers.Adam(1e-5),
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )

    cb_phase2 = [
        callbacks.EarlyStopping(patience=7, restore_best_weights=True, monitor='val_accuracy'),
        callbacks.ReduceLROnPlateau(patience=3, factor=0.5, min_lr=1e-7, monitor='val_loss'),
        callbacks.ModelCheckpoint(MODEL_OUT, save_best_only=True, monitor='val_accuracy')
    ]

    model.fit(train_ds, validation_data=valid_ds, epochs=FINE_TUNE_EPOCHS, callbacks=cb_phase2)

    # ---- Evaluate ----
    loss, acc = model.evaluate(test_ds)
    print(f"\nTest Accuracy: {acc*100:.2f}%")
    model.save(MODEL_OUT)
    print(f"Model saved to {MODEL_OUT}")

if __name__ == '__main__':
    main()
