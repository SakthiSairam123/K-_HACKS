from ultralytics import YOLO
import cv2

# Load model ONCE
model = YOLO("best.pt")

def detect_billboard(image_path):
    """
    Detect billboards in an image and return image with bounding boxes
    """

    results = model(image_path)

    image = cv2.imread(image_path)

    for r in results:
        boxes = r.boxes
        for box in boxes:
            x1, y1, x2, y2 = map(int, box.xyxy[0])
            conf = float(box.conf[0])

            # Draw RED bounding box
            cv2.rectangle(image, (x1, y1), (x2, y2), (0, 0, 255), 3)

            label = f"Billboard {conf:.2f}"
            cv2.putText(
                image,
                label,
                (x1, y1 - 10),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.6,
                (0, 0, 255),
                2
            )

    return image



