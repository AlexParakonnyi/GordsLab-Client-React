import React, { useState, useEffect, useCallback } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";
import { Badge } from "./ui/badge";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Music,
  List,
  Radio,
  StopCircle,
} from "lucide-react";
import { useToast } from "../hooks/use-toast";

const MusicPlayer = () => {
  // Получаем базовый URL из переменных окружения
  const BASE_URL = process.env.REACT_APP_IOT_BASE_URL
    ? `http://${process.env.REACT_APP_IOT_BASE_URL}`
    : "http://192.168.1.100";
  // console.log("Music Player BASE_URL:", BASE_URL);

  const [playerState, setPlayerState] = useState({
    isPlaying: false,
    isPaused: false,
    isStopped: true,
    volume: 15,
    currentTrack: 1,
    totalTracks: 99,
  });

  const [playlist, setPlaylist] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [connectionError, setConnectionError] = useState(false);
  const { toast } = useToast();

  // Generate playlist based on total tracks
  useEffect(() => {
    const generatedPlaylist = Array.from(
      { length: playerState.totalTracks },
      (_, i) => `${(i + 1).toString().padStart(4, "0")}.mp3`
    );
    setPlaylist(generatedPlaylist);
  }, [playerState.totalTracks]);

  // Fetch player status periodically
  const fetchPlayerStatus = useCallback(async () => {
    try {
      const response = await fetch(`${BASE_URL}/player/status`, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text();
        console.error("Expected JSON but got:", text.substring(0, 100));
        throw new Error("Server returned non-JSON response");
      }

      const status = await response.json();
      setPlayerState((prev) => ({
        ...prev,
        isPlaying: status.playing || false,
        isPaused: status.paused || false,
        isStopped: status.stopped || true,
      }));
      setConnectionError(false);
    } catch (error) {
      console.error("Failed to fetch player status:", error);
      setConnectionError(true);
    }
  }, [BASE_URL]);

  // Set up interval for status updates
  useEffect(() => {
    fetchPlayerStatus();
    const interval = setInterval(fetchPlayerStatus, 5000); // Increased to 5 seconds
    return () => clearInterval(interval);
  }, [fetchPlayerStatus]);

  const handleApiCall = async (endpoint, successMessage, errorMessage) => {
    setIsLoading(true);
    setConnectionError(false);

    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        // Check if response is JSON
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          const data = await response.json();
          toast({
            title: "Success",
            description: successMessage,
          });
        } else {
          // If not JSON but still successful
          toast({
            title: "Success",
            description: successMessage,
          });
        }

        // Refresh status after action with delay
        setTimeout(fetchPlayerStatus, 1000);
      } else {
        throw new Error(`HTTP ${response.status}`);
      }
    } catch (error) {
      console.error(`API call failed for ${endpoint}:`, error);
      setConnectionError(true);
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const togglePlayPause = () => {
    if (playerState.isPlaying) {
      handleApiCall(
        "/player/pause",
        "Playback paused",
        "Failed to pause playback"
      );
    } else if (playerState.isPaused) {
      handleApiCall(
        "/player/resume",
        "Playback resumed",
        "Failed to resume playback"
      );
    } else {
      // If stopped, play current track
      handleApiCall(
        `/player/play?track=${playerState.currentTrack}`,
        `Playing track ${playerState.currentTrack}`,
        "Failed to play track"
      );
    }
  };

  const stopPlayback = () => {
    handleApiCall(
      "/player/stop",
      "Playback stopped",
      "Failed to stop playback"
    );
  };

  const changeTrack = (direction) => {
    if (direction === "next") {
      handleApiCall(
        "/player/next",
        "Playing next track",
        "Failed to play next track"
      );
    } else {
      handleApiCall(
        "/player/previous",
        "Playing previous track",
        "Failed to play previous track"
      );
    }
  };

  const changeVolume = (newVolume) => {
    const volumeValue = newVolume[0];
    handleApiCall(
      `/player/volume?level=${volumeValue}`,
      `Volume set to ${volumeValue}`,
      "Failed to change volume"
    );

    // Optimistically update volume
    setPlayerState((prev) => ({ ...prev, volume: volumeValue }));
  };

  const selectTrack = (trackIndex) => {
    const trackNumber = trackIndex + 1;
    handleApiCall(
      `/player/play?track=${trackNumber}`,
      `Playing track ${trackNumber}`,
      "Failed to select track"
    );

    // Optimistically update current track for better UX
    setPlayerState((prev) => ({ ...prev, currentTrack: trackNumber }));
  };

  const initializePlayer = () => {
    handleApiCall(
      "/player/init",
      "Player initialized",
      "Failed to initialize player"
    );
  };

  const formatTrackName = (filename) => {
    const trackNumber = filename.replace(".mp3", "");
    return `Track ${parseInt(trackNumber)}`;
  };

  const getPlayerStatus = () => {
    if (connectionError) return "disconnected";
    if (playerState.isPlaying) return "playing";
    if (playerState.isPaused) return "paused";
    if (playerState.isStopped) return "stopped";
    return "unknown";
  };

  const getStatusBadgeVariant = () => {
    switch (getPlayerStatus()) {
      case "playing":
        return {
          variant: "default",
          className: "bg-green-500 text-white",
        };
      case "paused":
        return { variant: "secondary", className: "bg-yellow-500 text-white" };
      case "stopped":
        return { variant: "secondary", className: "bg-gray-500 text-white" };
      case "disconnected":
        return { variant: "destructive", className: "bg-red-500 text-white" };
      default:
        return { variant: "secondary", className: "" };
    }
  };

  const getStatusText = () => {
    switch (getPlayerStatus()) {
      case "playing":
        return (
          <>
            <Radio className="h-3 w-3 mr-1" /> Playing
          </>
        );
      case "paused":
        return "Paused";
      case "stopped":
        return "Stopped";
      case "disconnected":
        return "Disconnected";
      default:
        return "Unknown";
    }
  };

  const statusBadge = getStatusBadgeVariant();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-2">
            Music Player
          </h3>
          <p className="text-muted-foreground">
            Ambient music control for greenhouse atmosphere
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="text-xs">
            {BASE_URL}
          </Badge>
          <Button
            onClick={initializePlayer}
            variant="outline"
            size="sm"
            disabled={isLoading}
          >
            {isLoading ? "Initializing..." : "Reinitialize Player"}
          </Button>
        </div>
      </div>

      {/* Connection Error Alert */}
      {connectionError && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <strong>Connection Error:</strong> Cannot connect to music player at{" "}
          {BASE_URL}. Please check if the device is online and the URL is
          correct.
        </div>
      )}

      {/* Main Player */}
      <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20 backdrop-blur">
        <CardHeader className="text-center">
          <div className="mx-auto w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center mb-4">
            <Music className="h-10 w-10 text-purple-400" />
          </div>
          <CardTitle className="text-foreground">
            {formatTrackName(
              playlist[playerState.currentTrack - 1] ||
                `Track ${playerState.currentTrack}`
            )}
          </CardTitle>
          <CardDescription>
            Track {playerState.currentTrack} of {playerState.totalTracks}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Play Controls */}
          <div className="flex items-center justify-center space-x-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => changeTrack("prev")}
              disabled={isLoading || connectionError}
              className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
            >
              <SkipBack className="h-4 w-4" />
            </Button>

            <Button
              size="lg"
              onClick={togglePlayPause}
              disabled={isLoading || connectionError}
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-full w-14 h-14"
            >
              {playerState.isPlaying ? (
                <Pause className="h-6 w-6" />
              ) : (
                <Play className="h-6 w-6 ml-1" />
              )}
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={stopPlayback}
              disabled={isLoading || playerState.isStopped || connectionError}
              className="border-red-500/50 text-red-400 hover:bg-red-500/10"
            >
              <StopCircle className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={() => changeTrack("next")}
              disabled={isLoading || connectionError}
              className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
            >
              <SkipForward className="h-4 w-4" />
            </Button>
          </div>

          {/* Status */}
          <div className="text-center">
            <Badge
              variant={statusBadge.variant}
              className={statusBadge.className}
            >
              {getStatusText()}
            </Badge>
          </div>

          {/* Volume Control */}
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Volume2 className="h-5 w-5 text-purple-400" />
              <span className="text-sm font-medium text-foreground">
                Volume
              </span>
              <span className="text-sm text-muted-foreground">
                {playerState.volume}/30
              </span>
            </div>
            <Slider
              value={[playerState.volume]}
              onValueChange={changeVolume}
              max={30}
              step={1}
              disabled={isLoading || connectionError}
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
          <CardDescription>Tracks stored on SD card device</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {playlist.map((track, index) => (
              <div
                key={track}
                className={`p-3 rounded-lg border transition-all duration-300 cursor-pointer hover:shadow-sm ${
                  index + 1 === playerState.currentTrack
                    ? "bg-purple-500/10 border-purple-500/30 shadow-lg"
                    : "bg-muted/30 border-border hover:bg-muted/50"
                } ${connectionError ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={() => !connectionError && selectTrack(index)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                        index + 1 === playerState.currentTrack
                          ? "bg-purple-500/20 text-purple-400"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <span
                      className={`font-medium ${
                        index + 1 === playerState.currentTrack
                          ? "text-purple-400"
                          : "text-foreground"
                      }`}
                    >
                      {formatTrackName(track)}
                    </span>
                  </div>

                  {index + 1 === playerState.currentTrack && (
                    <div className="flex items-center space-x-2">
                      <Music className="h-4 w-4 text-purple-400" />
                      {playerState.isPlaying && (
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
