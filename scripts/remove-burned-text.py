# 영상 끝부분 하단에 새겨진 흰 글자를 지운다 (saju-main-v2.mp4 전용으로 맞춘 값).
# 사용: python scripts/remove-burned-text.py public/videos/saju-main-v2.mp4 public/videos/saju-main-v2-clean.mp4 /tmp/debug
# 필요: opencv-python-headless, numpy, ffmpeg
import cv2, numpy as np, subprocess, sys
src, dst, dbg = sys.argv[1], sys.argv[2], sys.argv[3]
cap = cv2.VideoCapture(src); fps = cap.get(cv2.CAP_PROP_FPS); n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
frames = []
while True:
    ok, f = cap.read()
    if not ok: break
    frames.append(f)
n = len(frames); print("frames", n, fps)
Y0, Y1, X0, X1 = 860, 1040, 300, 1620          # 글자가 있는 띠
# 글자가 완전히 나타난 마지막 1.5초에서 '항상 흰색'인 픽셀 = 글자
acc = None
for f in frames[-38:]:
    roi = f[Y0:Y1, X0:X1]; hsv = cv2.cvtColor(roi, cv2.COLOR_BGR2HSV)
    m = ((hsv[..., 2] > 205) & (hsv[..., 1] < 40)).astype(np.uint8)
    acc = m if acc is None else acc & m
mask_roi = cv2.dilate(acc * 255, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (27, 27)))
mask = np.zeros(frames[0].shape[:2], np.uint8); mask[Y0:Y1, X0:X1] = mask_roi
ys, xs = np.where(mask > 0); print("text bbox", xs.min(), ys.min(), xs.max(), ys.max())
# 글자가 처음 나타나는 프레임 찾기: 글자 픽셀의 밝기가 주변보다 올라가기 시작하는 지점
core = np.zeros_like(mask); core[Y0:Y1, X0:X1] = acc * 255
ring = cv2.subtract(mask, cv2.dilate(core, np.ones((5, 5), np.uint8)))
diff = []
for f in frames:
    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY).astype(float)
    diff.append(g[core > 0].mean() - g[ring > 0].mean())
diff = np.array(diff); base = np.median(diff[380:420])
start = next(i for i in range(420, n) if diff[i] - base > 4) - 2
print("text starts at frame", start, "fully visible", next(i for i in range(start, n) if diff[i] > 0.9 * diff[-10:].mean()))
ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", "1920x1080", "-r", str(fps), "-i", "-",
                       "-c:v", "libx264", "-crf", "14", "-preset", "medium", "-pix_fmt", "yuv420p", dst], stdin=subprocess.PIPE)
for i, f in enumerate(frames):
    if i >= start:
        g = cv2.inpaint(f, mask, 9, cv2.INPAINT_NS)
        # 채운 자리의 얼룩을 부드럽게: 채운 영역 안에서만 흐림 처리 후 가장자리를 섞는다
        soft = cv2.GaussianBlur(g, (0, 0), 9)
        w = cv2.GaussianBlur(mask.astype(np.float32) / 255, (0, 0), 6)[..., None]
        f = (g * (1 - w) + soft * w).astype(np.uint8)
        if i in (start + 30, n - 5): cv2.imwrite(f"{dbg}_{i}.png", f[760:1080])
    ff.stdin.write(f.tobytes())
ff.stdin.close(); ff.wait()
