#!/usr/bin/env python3
"""
Script para detectar rostros y recortar imágenes para que la cara se vea completa.
Guarda resultados con sufijo _edit.jpg en la misma carpeta.
Requiere: opencv-python, pillow, numpy
Uso: python scripts/crop_faces.py
"""
import os
import sys
from PIL import Image
import cv2
import numpy as np

# Configuración
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TARGETS = [
    'milindamujer.jpg',
    'loqeusiempre.jpg'
]
PADDING = 1.6  # factor de expansión del bounding box del rostro


def detect_and_crop(path_in, path_out):
    img = cv2.imread(path_in)
    if img is None:
        print(f"No se pudo abrir {path_in}")
        return False

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    # Cargar clasificador Haar (usa el que trae opencv)
    try:
        cascade_path = cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
        face_cascade = cv2.CascadeClassifier(cascade_path)
    except Exception as e:
        print('Error cargando Haar cascade:', e)
        face_cascade = None

    faces = []
    if face_cascade is not None and not face_cascade.empty():
        faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30))

    h, w = img.shape[:2]

    if len(faces) == 0:
        print(f"No se detectaron rostros en {os.path.basename(path_in)}. Se aplicará recorte centrado y ajuste.")
        # Fallback: centramos en el tercio superior-central (donde suele estar la cara)
        cx, cy = w // 2, h // 3
        box_size = min(w, h)
        half = box_size // 2
        x1 = max(0, cx - half)
        y1 = max(0, cy - half)
        x2 = min(w, cx + half)
        y2 = min(h, cy + half)
    else:
        # Escoger la cara más grande
        faces = sorted(faces, key=lambda r: r[2]*r[3], reverse=True)
        (x, y, fw, fh) = faces[0]
        # Expandir con PADDING
        cx = x + fw/2
        cy = y + fh/2
        new_w = fw * PADDING
        new_h = fh * PADDING
        x1 = int(max(0, cx - new_w/2))
        y1 = int(max(0, cy - new_h/2))
        x2 = int(min(w, cx + new_w/2))
        y2 = int(min(h, cy + new_h/2))

    # Asegurar proporción agradable: preferimos ancho >= alto -> h/ w ratio 4:3 o 1:1 según orientación
    crop_w = x2 - x1
    crop_h = y2 - y1

    # Ajustar a proporción 4:5 (vertical) si la imagen es vertical, o 16:9 horizontal
    # Para mantener consistencia, haremos un cuadrado centrado en la región calculada
    side = max(crop_w, crop_h)
    cx_crop = x1 + crop_w/2
    cy_crop = y1 + crop_h/2
    x1 = int(max(0, cx_crop - side/2))
    y1 = int(max(0, cy_crop - side/2))
    x2 = int(min(w, cx_crop + side/2))
    y2 = int(min(h, cy_crop + side/2))

    # Si el recorte queda fuera por un lado (por ejemplo acercamos demasiado), reajustar para mantener tamaño square
    crop_w = x2 - x1
    crop_h = y2 - y1
    side = min(crop_w, crop_h)
    x2 = x1 + side
    y2 = y1 + side

    # Realizar recorte y guardar
    cropped = img[y1:y2, x1:x2]
    # Convertir BGR a RGB para PIL
    cropped_rgb = cv2.cvtColor(cropped, cv2.COLOR_BGR2RGB)
    pil_img = Image.fromarray(cropped_rgb)

    # Opcional: redimensionar a 800px de ancho si es muy grande
    max_out_w = 1200
    if pil_img.width > max_out_w:
        ratio = max_out_w / pil_img.width
        new_h = int(pil_img.height * ratio)
        pil_img = pil_img.resize((max_out_w, new_h), Image.LANCZOS)

    pil_img.save(path_out, quality=90)
    print(f"Guardado: {path_out}")
    return True


def main():
    os.makedirs(os.path.join(BASE_DIR, 'edited'), exist_ok=True)
    success = []
    for name in TARGETS:
        path_in = os.path.join(BASE_DIR, name)
        if not os.path.exists(path_in):
            print(f"No encontrado: {path_in}")
            continue
        out_name = os.path.splitext(name)[0] + '_edit.jpg'
        path_out = os.path.join(BASE_DIR, out_name)
        ok = detect_and_crop(path_in, path_out)
        success.append((name, ok))

    print('\nResumen:')
    for name, ok in success:
        print(f" - {name}: {'OK' if ok else 'FALLÓ'}")

if __name__ == '__main__':
    main()
