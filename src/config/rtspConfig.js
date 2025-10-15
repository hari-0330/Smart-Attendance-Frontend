// RTSP Camera Configuration
export const RTSP_CONFIG = {
  // Default Tapo C320WS settings
  default: {
    url: 'rtsp://harikrishnan:harikrishnan@10.120.242.108/stream1',
    streamId: 'tapo_camera',
    name: 'Tapo C320WS Camera'
  },
  
  // Processing settings
  processing: {
    autoInterval: 5000,        // Auto processing interval in ms (5 seconds)
    maxRetries: 3,             // Max connection retries
    timeout: 10000,            // Connection timeout in ms
    frameRate: 10              // Target frame rate for processing
  },
  
  // Stream quality settings
  quality: {
    width: 640,
    height: 480,
    jpegQuality: 85,
    resizeThreshold: 800        // Resize if width > this value
  },
  
  // Face detection settings for RTSP
  detection: {
    tolerance: 0.25,           // Face matching tolerance
    confidenceThreshold: 75,    // Minimum confidence percentage
    maxFaces: 10               // Maximum faces to process per frame
  }
};

// Camera presets for different scenarios
export const CAMERA_PRESETS = {
  classroom: {
    name: 'Classroom Setup',
    description: 'Standard classroom with good lighting',
    settings: {
      autoInterval: 3000,
      confidenceThreshold: 80
    }
  },
  hallway: {
    name: 'Hallway/Corridor',
    description: 'Wide area with multiple people',
    settings: {
      autoInterval: 2000,
      confidenceThreshold: 70
    }
  },
  outdoor: {
    name: 'Outdoor Area',
    description: 'Outdoor environment with variable lighting',
    settings: {
      autoInterval: 4000,
      confidenceThreshold: 75
    }
  }
};

// Connection status messages
export const CONNECTION_STATUS = {
  connecting: 'Connecting to camera...',
  connected: 'Connected to camera',
  disconnected: 'Disconnected from camera',
  error: 'Connection error - check camera settings',
  noFrame: 'No video frame received',
  processing: 'Processing video stream...'
};

// Tips for better RTSP performance
export const RTSP_TIPS = [
  'Ensure stable WiFi connection to the camera',
  'Use wired connection if possible for better stability',
  'Check camera power and network connectivity',
  'Position camera at appropriate height and angle',
  'Ensure good lighting for better face detection',
  'Close unnecessary network applications',
  'Use 5GHz WiFi if available for better bandwidth'
];

