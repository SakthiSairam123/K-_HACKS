from ultralytics import YOLO
import cv2

# Load trained YOLO model (absolute path with FORWARD SLASHES)
model = YOLO("C:/Users/Sakth/runs/detect/train2/weights/best.pt")

# Load test image (PUT IMAGE INSIDE test_images FOLDER)
img = cv2.imread("images/img 6.jpg")

# Check if image is loaded
if img is None:
    print("Error: Image not found or path is wrong")
    exit()

# Run detection
results = model(img)

# Draw bounding boxes
annotated_img = results[0].plot()

# Show result
cv2.imshow("Billboard Detection", annotated_img)
cv2.waitKey(0)
cv2.destroyAllWindows()