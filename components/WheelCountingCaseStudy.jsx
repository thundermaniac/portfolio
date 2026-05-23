"use client";

import { CaseStudyShell, Section, Code, Steps, Callout } from "@/components/case-study-ui";

export default function WheelCountingCaseStudy() {
  return (
    <CaseStudyShell
      category="Case Study · Computer Vision"
      title="Vehicle Detection & Wheel Counting with YOLOv8"
      subtitle="A dual-model pipeline that tracks vehicles in real time and counts the wheels on each one inside a defined Region of Interest, exporting a fully annotated video."
      stack={["Python 3.9+", "Ultralytics YOLOv8", "OpenCV", "Shapely", "Pillow", "NumPy"]}
    >
      <Section label="Overview" title="What it does">
        <p>
          The system runs two YOLO models together. A primary model handles
          general object detection and tracking — vehicles, persons, and so on —
          while a custom-trained secondary model performs fine-grained detection
          to count wheels on each vehicle. Only vehicles that enter a defined
          polygon Region of Interest are cropped and analysed, which keeps
          processing focused and efficient.
        </p>
      </Section>

      <Section label="Features" title="Key capabilities">
        <ul className="space-y-2.5">
          {[
            "Real-time object tracking using YOLOv8's track() method",
            "Detects vehicles and crops each one entering a polygon ROI",
            "Secondary YOLO model detects and counts wheels per vehicle",
            "Combines original and annotated frames into one output video",
            "Automatically saves cropped vehicle images for inspection",
          ].map((f) => (
            <li key={f} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan shrink-0" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="How it works" title="Pipeline workflow">
        <Steps
          items={[
            "Load two YOLO models — model for general detection, model2 for fine-grained wheel detection.",
            "Open the video file and process it frame by frame.",
            "Track vehicles across frames using YOLO's track() method.",
            "Define a polygon Region of Interest and detect when vehicles intersect it.",
            "Crop the vehicle images that fall within the ROI.",
            "Run the secondary model on each crop to detect and count wheels.",
            "Annotate and merge the frames, then display and export the result as a new video.",
          ]}
        />
      </Section>

      <Section label="Setup" title="Requirements & install">
        <p>Python 3.9 or newer. Install the dependencies:</p>
        <Code lang="bash">{`pip install ultralytics opencv-python numpy shapely pillow`}</Code>
      </Section>

      <Section title="Project structure">
        <Code lang="text">{`project/
├── best.pt              # Custom YOLO model for wheel detection
├── yolov8n.pt           # YOLOv8 base model
├── input_video.mp4      # Input video file
├── results/
│   ├── annotated_video.avi   # Output video
│   └── roi_crop/             # Cropped vehicle images
└── main.py              # Script entry point`}</Code>
        <p>Paths can be adjusted in code to match the environment:</p>
        <Code lang="python">{`model2 = YOLO('/path/to/best.pt')
model  = YOLO('/path/to/yolov8n.pt')
video_path = '/path/to/video.mp4'
save_dir   = '/path/to/results/roi_crop'`}</Code>
      </Section>

      <Section label="ROI" title="Defining the Region of Interest">
        <p>
          The ROI is a polygon, given as a list of coordinates, that bounds where
          detection is focused. Adjust these to match the area of interest in the
          frame:
        </p>
        <Code lang="python">{`roi_coordinates = [(1645, 253), (1633, 253),
                   (1633, 1569), (1645, 1569)]`}</Code>
      </Section>

      <Section label="Run" title="Running & output">
        <Code lang="bash">{`python main.py`}</Code>
        <p>The script processes the video, tracks vehicles entering the ROI, counts wheels with the secondary model, and writes the annotated result:</p>
        <Code lang="text">{`results/annotated_video.avi`}</Code>
        <p>Each annotated frame displays the vehicle type and a live wheel count, and cropped vehicle images are saved to <code className="font-mono text-cyan text-[0.9em]">roi_crop/</code> when saving is enabled.</p>
      </Section>

      <Section label="Tuning" title="Optional adjustments">
        <p>Change the output FPS or codec:</p>
        <Code lang="python">{`output_video_fps = 25.0
fourcc = cv2.VideoWriter_fourcc(*"MJPG")`}</Code>
        <p>Enable a live preview window during processing:</p>
        <Code lang="python">{`cv2.imshow("YOLOv8 Tracking", frame_with_annotations)`}</Code>
      </Section>

      <Section label="Notes" title="Troubleshooting">
        <Callout>
          <ul className="space-y-2">
            <li><strong className="text-chalk">Model not found:</strong> verify the paths to the <code className="font-mono text-cyan text-[0.9em]">.pt</code> model files.</li>
            <li><strong className="text-chalk">Empty output:</strong> confirm the video path is valid and openable by OpenCV.</li>
            <li><strong className="text-chalk">ROI off-target:</strong> adjust the polygon coordinates to match the frame.</li>
          </ul>
        </Callout>
      </Section>
    </CaseStudyShell>
  );
}
