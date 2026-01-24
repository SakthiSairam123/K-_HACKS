import streamlit as st
from PIL import Image
import cv2
import numpy as np
import tempfile

from detection import detect_billboard

st.set_page_config(page_title="Billboard Detection", layout="wide")

st.title("📸 Billboard Detection System")
st.write("Upload an image to detect billboards using a trained YOLOv8 model")

uploaded_file = st.file_uploader(
    "Upload Billboard Image",
    type=["jpg", "jpeg", "png"]
)

if uploaded_file is not None:
    image = Image.open(uploaded_file)
    st.subheader("Uploaded Image")
    st.image(image, use_column_width=True)

    if st.button("🚀 Detect Billboard"):
        with tempfile.NamedTemporaryFile(delete=False, suffix=".jpg") as tmp:
            image.save(tmp.name)
            detected_image = detect_billboard(tmp.name)

        detected_image = cv2.cvtColor(detected_image, cv2.COLOR_BGR2RGB)

        st.subheader("Detection Result")
        st.image(detected_image, use_column_width=True)

        st.success("✅ Billboard detection completed")



