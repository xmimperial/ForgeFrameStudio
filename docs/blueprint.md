# **App Name**: ForgeFrame Studio

## Core Features:

- Media Library & Upload: Users can upload video, audio, and image assets from their device, which are then stored securely (e.g., AWS S3 or Cloudinary) and organized in a persistent media library. Media assets can be previewed.
- Timeline Editor (MVP): A multi-track timeline allows drag-and-drop placement of media clips. Users can trim clip start/end points and split clips directly on the timeline. Zoom and time ruler functionalities are included for precision editing.
- Real-time Preview Player: Synchronized real-time playback of the current timeline segment, enabling users to instantly see their edits. Includes basic play/pause/seek controls.
- Basic Editing Tools: Core functionalities for manipulating clips on the timeline including cut, split, and the ability to apply simple cross-fade transitions between clips.
- Project Management: Ability to save editing projects to MongoDB and load previously saved projects, preserving timeline arrangement and asset references.
- Video Export & Rendering: Initiate the export process to render the final video (e.g., MP4, WebM) with selectable resolutions. Rendering happens via FFmpeg on the backend as a background job, with progress tracking.
- Smart Subtitle Generation: An AI-powered tool to automatically generate basic text subtitles for a selected audio track within a video clip using speech-to-text, providing a starting point for further editing.

## Style Guidelines:

- Color Scheme: Dark. Inspired by the sophisticated and focused environment of professional creative suites.
- Primary interactive elements: A rich, deep indigo-blue (#3333CC) for action buttons and selections, signifying professionalism and precision, and creating good contrast on a dark background.
- Backgrounds: A subtly desaturated, deep cool-grey (#181825) providing a high-contrast canvas that allows content and edited media to stand out, maintaining visual focus.
- Accent: A vibrant yet calming cyan-blue (#67A6E4) used sparingly for key highlights, notifications, or critical statuses, adding a modern touch and creating excellent visual distinction from the primary color.
- Font Family: 'Inter' (sans-serif) for all text elements. Its modern, highly legible design ensures clarity even with dense UI elements, perfect for both headlines and body content in a technical application.
- Icon Style: Minimalistic and professional line icons. Icons should be clear, intuitive, and consistent across all tools and functions, aiding quick recognition in a complex interface without adding visual clutter.
- Modular Workspace Layout: A clear, organized, multi-panel interface reminiscent of industry-standard video editors. Key panels for media library, preview, and timeline should be distinct, easily navigable, and support an efficient editing workflow.
- Subtle & Functional Transitions: Animations should be fluid and brief, primarily used to provide immediate visual feedback for user actions such as dragging clips, snapping elements, or panel interactions, ensuring a responsive user experience without being distracting.