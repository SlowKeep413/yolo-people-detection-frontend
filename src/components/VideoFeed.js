import React from "react";

function VideoFeed() {
  return (
    <div className="video-section">
      <h2>Live Detection Feed</h2>
      <img
        src="http://127.0.0.1:5000/video_feed"
        alt="Video Stream"
        className="video-stream"
      />
    </div>
  );
}

export default VideoFeed;
