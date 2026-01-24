from ultralytics import YOLO

model = YOLO("yolov8n.pt")   # lightweight model

model.train(
    data="model/data.yaml",
    epochs=20,
    imgsz=640
)
