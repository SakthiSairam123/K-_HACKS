import streamlit as st
import cv2
import numpy as np
from ultralytics import YOLO
from PIL import Image
import math
import datetime
from fpdf import FPDF
import io
import os

# --------------------------------------------------
# Load YOLO Model
# --------------------------------------------------
model = YOLO(r"C:\Users\Sakth\runs\detect\train2\weights\best.pt")

# --------------------------------------------------
# Camera Geometry Estimation (Fallback)
# --------------------------------------------------
def estimate_width_pinhole(distance_m, focal_length_mm, sensor_width_mm,
                           image_width_px, billboard_px_width):
    focal_length_m = focal_length_mm / 1000.0
    return (
        (billboard_px_width * sensor_width_mm / image_width_px)
        * (distance_m / focal_length_m)
    ) / 1000.0

# --------------------------------------------------
# Tilt Angle Estimation (MODULE 4)
# --------------------------------------------------
def estimate_tilt_angle(billboard_crop):
    gray = cv2.cvtColor(billboard_crop, cv2.COLOR_BGR2GRAY)
    edges = cv2.Canny(gray, 50, 150)
    lines = cv2.HoughLines(edges, 1, np.pi / 180, 150)
    angles = []
    if lines is not None:
        for line in lines:
            rho, theta = line[0]
            angle_deg = abs((theta - np.pi / 2) * 180 / np.pi)
            angles.append(angle_deg)
    return min(angles) if angles else 0.0

def classify_risk(angle):
    if angle < 3:
        return "Safe", "green"
    elif angle < 7:
        return "Warning", "orange"
    else:
        return "Critical", "red"

# --------------------------------------------------
# Zone Compliance Logic (MODULE 5)
# --------------------------------------------------
def check_zone_compliance(zone):
    if zone == "Residential":
        return "Billboard Not Allowed", "red"
    elif zone == "Commercial":
        return "Billboard Allowed", "green"
    elif zone == "Highway":
        return "Limited Permission Zone", "orange"
    else:
        return "Prohibited (No-Ad Zone)", "red"

# --------------------------------------------------
# Compliance Decision Engine (MODULE 6)
# --------------------------------------------------
def final_compliance(size_status, risk_level, zone_status):
    reasons = []
    violation = False

    if "Oversized" in size_status:
        violation = True
        reasons.append("Oversized Billboard")
    
    if risk_level == "Critical":
        violation = True
        reasons.append("Critical Tilt Risk")

    if "Not Allowed" in zone_status or "Prohibited" in zone_status:
        violation = True
        reasons.append("Illegal Zone Placement")

    if violation:
        return "Violation", reasons
    else:
        return "Compliant", ["All parameters within limits"]

# --------------------------------------------------
# Generate PDF Report (with Image)
# --------------------------------------------------
def generate_pdf_report(report_data, img_path=None):
    pdf = FPDF()
    pdf.add_page()
    
    # Title
    pdf.set_font("Arial", 'B', 16)
    pdf.cell(0, 10, "Billboard Compliance Report", ln=True, align="C")
    pdf.ln(5)
    
    # Add annotated image if available
    if img_path and os.path.exists(img_path):
        pdf.image(img_path, x=15, y=None, w=180)
        pdf.ln(85)  # Space after image

    # Report details
    pdf.set_font("Arial", '', 12)
    for key, value in report_data.items():
        if isinstance(value, list):
            pdf.multi_cell(0, 8, f"{key}: {', '.join(value)}")
        else:
            pdf.cell(0, 8, f"{key}: {value}", ln=True)
    
    # Save PDF to BytesIO
    pdf_output = io.BytesIO()
    pdf.output(pdf_output)
    pdf_output.seek(0)
    return pdf_output

# --------------------------------------------------
# Streamlit UI
# --------------------------------------------------
st.set_page_config(page_title="Accurate Billboard Compliance System")
st.title("Automated Billboard Compliance & Safety Monitoring")

st.write("AI-powered billboard detection, size verification, structural safety analysis, zone-based compliance, and report generation.")

# Sidebar – Estimation & Zone Inputs
st.sidebar.header("Estimation Parameters")
method = st.sidebar.radio(
    "Choose estimation method",
    ["Reference Object (High Accuracy)", "Camera Geometry (Fallback)"]
)
distance_m = st.sidebar.slider("Distance to Billboard (meters)", 5, 100, 30)
focal_length_mm = st.sidebar.slider("Camera Focal Length (mm)", 18, 70, 35)
sensor_width_mm = st.sidebar.selectbox("Sensor Width (mm)", [36.0, 23.6, 17.3])

st.sidebar.header("Zone Classification")
zone = st.sidebar.selectbox("Select Billboard Zone", ["Residential", "Commercial", "Highway", "No-Ad Zone"])

# Upload Image
uploaded_file = st.file_uploader("Upload Street Image", type=["jpg", "png", "jpeg"])

if uploaded_file is not None:

    image = Image.open(uploaded_file)
    img = cv2.cvtColor(np.array(image), cv2.COLOR_RGB2BGR)
    image_width_px = img.shape[1]

    results = model(img)

    if len(results[0].boxes) > 0:

        annotated_img = results[0].plot()
        box = results[0].boxes[0].xyxy[0]
        x_min, y_min, x_max, y_max = map(int, box)
        billboard_px_width = x_max - x_min

        # Crop billboard region
        billboard_crop = img[y_min:y_max, x_min:x_max]

        # SIZE ESTIMATION
        if method == "Reference Object (High Accuracy)":
            st.subheader("Reference Object Scaling")
            reference_px = st.number_input("Reference object pixel width (lamp post / sign)", min_value=1, value=200)
            reference_real_m = st.selectbox("Reference object real size", [6.0, 2.0], format_func=lambda x: f"{x} meters")
            scale = reference_real_m / reference_px
            estimated_width = billboard_px_width * scale
            confidence = "HIGH"
        else:
            estimated_width = estimate_width_pinhole(distance_m, focal_length_mm, sensor_width_mm, image_width_px, billboard_px_width)
            confidence = "MEDIUM"

        # SIZE COMPLIANCE CHECK
        MAX_WIDTH = 10.0
        if estimated_width > MAX_WIDTH:
            size_status = "Oversized Billboard (Violation)"
            size_color = "red"
        else:
            size_status = "Legal Size"
            size_color = "green"

        # TILT & STRUCTURAL RISK
        tilt_angle = estimate_tilt_angle(billboard_crop)
        risk_level, risk_color = classify_risk(tilt_angle)

        # ZONE COMPLIANCE
        zone_status, zone_color = check_zone_compliance(zone)

        # FINAL COMPLIANCE DECISION
        final_status, violation_reasons = final_compliance(size_status, risk_level, zone_status)
        timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

        # Save annotated image temporarily
        temp_img_path = "temp_annotated.jpg"
        cv2.imwrite(temp_img_path, annotated_img)

        # Display Results
        st.image(annotated_img, caption="Detected Billboard", use_column_width=True)
        st.subheader("Estimated Dimensions")
        st.write(f"Estimated Width: {estimated_width:.2f} meters")
        st.subheader("Size Compliance")
        st.markdown(f"<h3 style='color:{size_color}'>{size_status}</h3>", unsafe_allow_html=True)
        st.subheader("Structural Safety")
        st.write(f"Tilt Angle: {tilt_angle:.2f}°")
        st.markdown(f"<h3 style='color:{risk_color}'>{risk_level} Risk</h3>", unsafe_allow_html=True)
        st.subheader("Zone-Based Compliance")
        st.write(f"Zone: {zone}")
        st.markdown(f"<h3 style='color:{zone_color}'>{zone_status}</h3>", unsafe_allow_html=True)
        st.subheader("Final Compliance Decision")
        st.markdown(f"<h2 style='color:{'red' if 'Violation' in final_status else 'green'}'>{final_status}</h2>", unsafe_allow_html=True)
        st.subheader("Violation Reasons")
        st.write(", ".join(violation_reasons))
        st.write(f"Timestamp: {timestamp}")

        # PDF Report Generation (with image)
        report_data = {
            "Timestamp": timestamp,
            "Zone": zone,
            "Estimated Width (m)": f"{estimated_width:.2f}",
            "Tilt Angle (°)": f"{tilt_angle:.2f}",
            "Size Compliance": size_status,
            "Tilt Risk": risk_level,
            "Zone Status": zone_status,
            "Final Compliance": final_status,
            "Violation Reasons": violation_reasons
        }

        pdf_file = generate_pdf_report(report_data, img_path=temp_img_path)

        st.download_button(
            label="Download PDF Compliance Report",
            data=pdf_file,
            file_name="billboard_compliance_report.pdf",
            mime="application/pdf"
        )

        st.info(f"Confidence Level: {confidence}\nThis system combines size, tilt, and zone compliance to give a final automated decision. PDF reports include the annotated billboard image.")

        # Remove temporary image after use
        if os.path.exists(temp_img_path):
            os.remove(temp_img_path)

    else:
        st.warning("No billboard detected.")









