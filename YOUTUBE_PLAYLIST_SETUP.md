# YouTube Playlist Setup Guide

## Current Playlist Assignments

### Phase 1: MERN Stack Development (Web Development)
- **Source**: Chai Aur Code
- **Playlist ID**: `PLu71SKxNbfoDqgPchmvIsL4hTJIyUHuAW`
- **Assignments**: All "Phase 1: MERN Stack Development" courses

### Phase 2: DSA Mastery (Data Structures & Algorithms)
- **Source**: Striver's DSA Series
- **Playlist ID**: `PLgUwDviBIf0rPG3Ictpu74YWBQ1CaBkm2`
- **Assignments**: All "Phase 2: DSA Mastery" courses

## How to Find Correct Playlist IDs

1. **Go to YouTube** and search for the playlist
2. **Open the playlist** you want to use
3. **Look at the URL**: `https://www.youtube.com/playlist?list=PLAYLIST_ID_HERE`
4. **Copy the ID** after `list=`

### Example:
- URL: `https://www.youtube.com/playlist?list=PLu71SKxNbfoDqgPchmvIsL4hTJIyUHuAW`
- Playlist ID: `PLu71SKxNbfoDqgPchmvIsL4hTJIyUHuAW`

## Testing Playlist IDs

To test if a playlist ID is correct:

1. **Direct YouTube URL Test**:
   ```
   https://www.youtube.com/playlist?list=PLAYLIST_ID
   ```
   If this works, the playlist exists and is public.

2. **Embed Test**:
   ```html
   <iframe src="https://www.youtube.com/embed/videoseries?list=PLAYLIST_ID"></iframe>
   ```
   If this displays the playlist, the embed works.

## Common Issues

### "Video Unavailable" Error
- **Cause**: Playlist might be private, deleted, or ID is wrong
- **Solution**: 
  1. Verify playlist is public
  2. Test playlist URL directly
  3. Update playlist ID in `coursesDashboard.data.js`

### Playlist Not Loading
- **Cause**: Incorrect embed URL format or playlist restrictions
- **Solution**: Use this format:
  ```
  https://www.youtube.com/embed/videoseries?list=PLAYLIST_ID&rel=0
  ```

## Updating Playlist IDs

Edit `project-01/frontend/src/redux/coursesDashboard.data.js`:

For MERN/Web Dev courses:
```javascript
youtubePlaylistId: "YOUR_CHAI_AUR_CODE_PLAYLIST_ID",
```

For DSA courses:
```javascript
youtubePlaylistId: "YOUR_STRIVERS_PLAYLIST_ID",
```

