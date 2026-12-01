document.addEventListener("DOMContentLoaded", () => {
  const videos = document.querySelectorAll("#projects video");

  videos.forEach((video) => {
    video.controls = true;
    video.playsInline = true;
    video.style.pointerEvents = "auto";
    video.style.zIndex = "2";

    if (video.src.includes("res.cloudinary.com")) {
      video.src = normalizeCloudinaryMp4(video.src);
      video.load();
    }

    video.addEventListener("error", () => {
      const error = video.error;
      console.error("Project video playback failed", {
        src: video.currentSrc || video.src,
        mediaErrorCode: error?.code,
        mediaErrorMessage: error?.message,
        networkState: video.networkState,
        readyState: video.readyState
      });
    });

    video.addEventListener("stalled", () => {
      console.warn("Project video stalled", video.currentSrc || video.src);
    });
  });

  function normalizeCloudinaryMp4(url) {
    if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
      return url;
    }

    const parts = url.split("/upload/");
    const afterUpload = parts[1];

    if (!afterUpload) {
      return url;
    }

    if (afterUpload.startsWith("f_mp4") || afterUpload.includes("f_mp4,vc_h264")) {
      return url;
    }

    return `${parts[0]}/upload/f_mp4,vc_h264/${afterUpload}`;
  }
});
