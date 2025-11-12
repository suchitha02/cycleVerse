import os
import cv2
import json

# ============================================================
# CONFIG
# ============================================================
ROOT = r"../public/images/parts"
OUTPUT_JSON = r"../data/parts.json"

# ============================================================
# GLOBAL STATE
# ============================================================
selected_points = []   # stores (x, y) coordinates for current image
current_image = None   # reference to current OpenCV image
window_name = "Anchor Selection"
parts_data = {}        # final output dictionary

# ============================================================
# FUNCTIONS
# ============================================================

def click_event(event, x, y, flags, param):
    """Handles mouse clicks on the image."""
    global selected_points, current_image
    if event == cv2.EVENT_LBUTTONDOWN:
        selected_points.append((x, y))
        print(f"Selected point: ({x}, {y})")
        redraw()

def redraw():
    """Redraw image with anchor dots."""
    global current_image
    temp = current_image.copy()
    for (x, y) in selected_points:
        cv2.circle(temp, (x, y), 5, (0, 0, 255), -1)
    cv2.imshow(window_name, temp)

def process_category(category_path, category_name):
    """Process each category folder (e.g., frames, wheels)."""
    global selected_points, current_image

    for fname in sorted(os.listdir(category_path)):
        if not (fname.endswith(".png") or fname.endswith(".jpg") or fname.endswith(".jpeg")):
            continue

        part_name = os.path.splitext(fname)[0]
        image_path = os.path.join(category_path, fname)
        print(f"\n Category: {category_name} | Part: {part_name}")
        print(" Click anchor points on the image.")
        print("   Press ENTER when done, or ESC to skip.")

        # Load image
        img = cv2.imread(image_path, cv2.IMREAD_UNCHANGED)
        if img is None:
            print(f" Could not open image: {image_path}")
            continue

        current_image = img
        selected_points = []

        cv2.imshow(window_name, img)
        cv2.setMouseCallback(window_name, click_event)

        # Wait for user to press ENTER (done) or ESC (skip)
        while True:
            key = cv2.waitKey(1) & 0xFF
            if key == 13:  # ENTER key
                if selected_points:
                    anchors = {f"anchor_{i+1}": {"x": x, "y": y} for i, (x, y) in enumerate(selected_points)}
                    parts_data[part_name] = {
                        "category": category_name,
                        "image_path": image_path.replace("\\", "/"),
                        "attachment_points": anchors
                    }
                    print(f" Saved {len(selected_points)} anchor(s) for {part_name}")
                else:
                    print(" No points selected — skipped.")
                break
            elif key == 27:  # ESC key
                print("⏭ Skipped this part.")
                break

        cv2.destroyAllWindows()

def process_all(root):
    """Scan all categories under the root parts folder."""
    print(f" Scanning parts from: {root}")
    for category_name in sorted(os.listdir(root)):
        category_path = os.path.join(root, category_name)
        if os.path.isdir(category_path):
            print(f"\n Processing category: {category_name}")
            process_category(category_path, category_name)

def save_json(data, output_path):
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w") as f:
        json.dump(data, f, indent=2)
    print(f"\n Saved all anchors → {output_path}")

# ============================================================
# MAIN
# ============================================================
if __name__ == "__main__":
    print(" Starting Anchor Detection GUI...\n")
    if not os.path.exists(ROOT):
        print(f" ERROR: Parts directory not found → {ROOT}")
        exit(1)

    process_all(ROOT)
    save_json(parts_data, OUTPUT_JSON)
    print("\n Done! All parts processed.")
