# saju-brand-ad.mp4의 38.7~41.1초(프레임 929~986)에 새겨진 자막 한 줄을 지운다.
# 사용: python scripts/remove-brand-ad-subtitle.py public/videos/saju-brand-ad.mp4 public/videos/saju-brand-ad-clean.mp4
# 필요: opencv-python-headless, numpy, ffmpeg
import cv2, numpy as np, subprocess, sys
src, dst = sys.argv[1], sys.argv[2]
FIRST, LAST = 929, 986
Y0, Y1, X0, X1 = 494, 532, 50, 356
cap = cv2.VideoCapture(src); fps = cap.get(cv2.CAP_PROP_FPS); frames = []
while True:
    ok, f = cap.read()
    if not ok: break
    frames.append(f)
h, w = frames[0].shape[:2]
acc = None
for f in frames[FIRST + 2:LAST - 1]:
    g = cv2.cvtColor(f[Y0:Y1, X0:X1], cv2.COLOR_BGR2GRAY)
    m = (g > 110).astype(np.uint8)
    acc = m if acc is None else acc & m
mask = np.zeros((h, w), np.uint8)
mask[Y0:Y1, X0:X1] = cv2.dilate(acc * 255, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{w}x{h}", "-r", str(fps), "-i", "-",
                       "-c:v", "libx264", "-crf", "12", "-preset", "slow", "-pix_fmt", "yuv420p", dst], stdin=subprocess.PIPE)
for i, f in enumerate(frames):
    if FIRST <= i <= LAST:
        f = cv2.inpaint(f, mask, 4, cv2.INPAINT_TELEA)
    ff.stdin.write(f.tobytes())
ff.stdin.close(); ff.wait(); print("frames", len(frames), fps)
