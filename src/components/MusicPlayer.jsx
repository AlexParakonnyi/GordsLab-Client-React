import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Music,
  List,
  Radio
} from 'lucide-react';
import { mockSensorData } from '../utils/mock';
import { useToast } from '../hooks/use-toast';

const MusicPlayer = () => {
  const [musicState, setMusicState] = useState(mockSensorData.music);
  const { toast } = useToast();

  const togglePlayPause = () => {
    // In real implementation: GET ${process.env.REACT_APP_IOT_MUSIC_URL}/play?action=toggle
    setMusicState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
    toast({
      title: musicState.isPlaying ? "Music Paused" : "Music Playing",
      description: `Track: ${musicState.currentTrack}`,
    });
  };

  const changeTrack = (direction) => {
    // In real implementation: GET ${process.env.REACT_APP_IOT_MUSIC_URL}/track?action=${direction}
    const currentIndex = musicState.playlist.findIndex(track => track === musicState.currentTrack);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % musicState.playlist.length;
    } else {
      newIndex = currentIndex === 0 ? musicState.playlist.length - 1 : currentIndex - 1;
    }
    
    const newTrack = musicState.playlist[newIndex];
    setMusicState(prev => ({ ...prev, currentTrack: newTrack }));
    
    toast({
      title: direction === 'next' ? "Next Track" : "Previous Track",
      description: newTrack,
    });
  };

  const changeVolume = (newVolume) => {
    // In real implementation: GET ${process.env.REACT_APP_IOT_MUSIC_URL}/volume?level=${newVolume[0]}
    setMusicState(prev => ({ ...prev, volume: newVolume[0] }));
  };

  const selectTrack = (track) => {
    // In real implementation: GET ${process.env.REACT_APP_IOT_MUSIC_URL}/track?name=${track}
    setMusicState(prev => ({ ...prev, currentTrack: track }));
    toast({
      title: "Track Selected",
      description: track,
    });
  };

  const formatTrackName = (filename) => {
    return filename.replace('.mp3', '').replace(/_/g, ' ');
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-foreground mb-2">Music Player</h3>
        <p className="text-muted-foreground">Ambient music control for greenhouse atmosphere</p>
      </div>

      {/* Main Player */}
      <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20 backdrop-blur">
        <CardHeader className="text-center">
          <div className="mx-auto w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center mb-4 animate-glow">
            <Music className="h-10 w-10 text-purple-400" />
          </div>
          <CardTitle className="text-foreground">
            {formatTrackName(musicState.currentTrack)}
          </CardTitle>
          <CardDescription>
            Track {musicState.playlist.findIndex(track => track === musicState.currentTrack) + 1} of {musicState.playlist.length}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Play Controls */}
          <div className="flex items-center justify-center space-x-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => changeTrack('prev')}
              className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
            >
              <SkipBack className="h-4 w-4" />
            </Button>
            
            <Button
              size="lg"
              onClick={togglePlayPause}
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-full w-14 h-14 animate-glow"
            >
              {musicState.isPlaying ? (
                <Pause className="h-6 w-6" />
              ) : (
                <Play className="h-6 w-6 ml-1" />
              )}
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              onClick={() => changeTrack('next')}
              className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
            >
              <SkipForward className="h-4 w-4" />
            </Button>
          </div>

          {/* Status */}
          <div className="text-center">
            <Badge 
              variant={musicState.isPlaying ? "default" : "secondary"}
              className={musicState.isPlaying ? "bg-green-500 text-white animate-pulse-green" : ""}
            >
              {musicState.isPlaying ? (
                <>
                  <Radio className="h-3 w-3 mr-1" />
                  Playing
                </>
              ) : (
                'Paused'
              )}
            </Badge>
          </div>

          {/* Volume Control */}
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Volume2 className="h-5 w-5 text-purple-400" />
              <span className="text-sm font-medium text-foreground">Volume</span>
              <span className="text-sm text-muted-foreground">{musicState.volume}%</span>
            </div>
            <Slider
              value={[musicState.volume]}
              onValueChange={changeVolume}
              max={100}
              step={5}
              className="w-full"
            />
          </div>
        </CardContent>
      </Card>

      {/* Playlist */}
      <Card className="border-border bg-card/50 backdrop-blur">
        <CardHeader>
          <div className="flex items-center space-x-2">
            <List className="h-5 w-5 text-muted-foreground" />
            <CardTitle>Playlist</CardTitle>
          </div>
          <CardDescription>
            Tracks stored on SD card device
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {musicState.playlist.map((track, index) => (
              <div
                key={track}
                className={`p-3 rounded-lg border transition-all duration-300 cursor-pointer hover:shadow-sm ${
                  track === musicState.currentTrack
                    ? 'bg-purple-500/10 border-purple-500/30 shadow-lg'
                    : 'bg-muted/30 border-border hover:bg-muted/50'
                }`}
                onClick={() => selectTrack(track)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                      track === musicState.currentTrack
                        ? 'bg-purple-500/20 text-purple-400'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {index + 1}
                    </div>
                    <span className={`font-medium ${
                      track === musicState.currentTrack
                        ? 'text-purple-400'
                        : 'text-foreground'
                    }`}>
                      {formatTrackName(track)}
                    </span>
                  </div>
                  
                  {track === musicState.currentTrack && (
                    <div className="flex items-center space-x-2">
                      <Music className="h-4 w-4 text-purple-400" />
                      {musicState.isPlaying && (
                        <div className="flex space-x-1">
                          <div className="w-1 h-4 bg-purple-400 animate-pulse"></div>
                          <div className="w-1 h-4 bg-purple-400 animate-pulse delay-100"></div>
                          <div className="w-1 h-4 bg-purple-400 animate-pulse delay-200"></div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MusicPlayer;