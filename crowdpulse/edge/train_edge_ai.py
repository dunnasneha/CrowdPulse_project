from ultralytics import YOLO
import torch

# 1. Initialize YOLOv8-tiny model
# Tiny version is chosen for Edge deployment (Jetson/Coral)
model = YOLO('yolov8n.pt') 

# 2. Train on Stadium Crowd Dataset
# Assumptions: 
# - data.yaml defines 'person' and 'head' classes
# - images are 640x640 optimized for speed
def train_model():
    model.train(
        data='stadium_crowd_data.yaml',
        epochs=100,
        imgsz=640,
        device=0 if torch.cuda.is_available() else 'cpu',
        project='crowdpulse_edge',
        name='yolov8_tiny_stadium'
    )

# 3. Export to Edge Formats
def export_to_edge():
    # Export to TensorRT for NVIDIA Jetson
    model.export(format='engine', device=0)
    
    # Export to TFLite for Google Coral
    model.export(format='tflite', int8=True) # Quantization for edge TPU

if __name__ == "__main__":
    print("Initializing CrowdPulse Edge AI Training...")
    # train_model() # Uncomment to run
    # export_to_edge() # Uncomment to run
    print("Training configuration complete. Model ready for edge conversion.")
